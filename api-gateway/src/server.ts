import express, { Express, Request, Response } from "express";
import { createProxyMiddleware } from "http-proxy-middleware";
import consul from "consul";
import cors from "cors";

const PORT = 8080;
const SERVICE_NAME = "gateway";

const app: Express = express();
app.use(cors());

const SERVICE_URLS: Record<string, string> = {
  "auth-service": process.env.AUTH_SERVICE_URL || "http://localhost:3001",
  "book-service": process.env.BOOK_SERVICE_URL || "http://localhost:3002",
  "config-server": process.env.CONFIG_SERVER_URL || "http://localhost:8888",
};

const discoveryMode = (process.env.GATEWAY_DISCOVERY_MODE || "fallback-first").toLowerCase();
const debugProxy = process.env.GATEWAY_DEBUG_PROXY === "true";

const consulClient = new consul({
  host: "localhost",
  port: 8500,
});

interface ConsulService {
  Service: string;
  Address: string;
  Port: number;
  ID: string;
  Tags?: string[];
}

interface ProxyRouteConfig {
  gatewayPath: string;
  serviceName: string;
  targetPath: string;
  unavailableLabel: string;
}

const registerService = async () => {
  try {
    await consulClient.agent.service.register({
      name: SERVICE_NAME,
      id: `${SERVICE_NAME}-${PORT}`,
      address: "localhost",
      port: PORT,
      check: {
        name: `${SERVICE_NAME}-health`,
        http: `http://localhost:${PORT}/health`,
        interval: "10s",
        timeout: "5s",
      },
    });
    console.log("Gateway registered in Consul");
  } catch (err) {
    console.warn("Failed to register gateway in Consul, using fallback URLs");
  }
};

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

const getServiceUrlFromConsul = async (serviceName: string): Promise<string | null> => {
  try {
    const healthy = (await consulClient.health.service({
      service: serviceName,
      passing: true,
    })) as Array<{ Service?: ConsulService }>;

    const serviceEntry = healthy
      .map((entry) => entry.Service)
      .find((svc): svc is ConsulService => !!svc && typeof svc.Port === "number" && svc.Port > 0);

    if (serviceEntry) {
      const host = serviceEntry.Address || "localhost";
      return `http://${host}:${serviceEntry.Port}`;
    }
  } catch (err) {
    console.warn(`Consul health lookup failed for ${serviceName}: ${(err as Error).message}`);
  }

  return null;
};

const getServiceUrl = async (serviceName: string): Promise<string> => {
  const fallbackUrl = SERVICE_URLS[serviceName];

  if (discoveryMode === "fallback-first") {
    if (fallbackUrl) {
      return fallbackUrl;
    }

    const consulUrl = await getServiceUrlFromConsul(serviceName);
    if (consulUrl) {
      return consulUrl;
    }
  }

  if (discoveryMode === "consul-first" || discoveryMode === "consul-only") {
    const consulUrl = await getServiceUrlFromConsul(serviceName);
    if (consulUrl) {
      return consulUrl;
    }

    if (discoveryMode === "consul-first" && fallbackUrl) {
      return fallbackUrl;
    }
  }

  if (fallbackUrl) {
    return fallbackUrl;
  }

  throw new Error(`Service ${serviceName} not found and no fallback URL available`);
};

const registerProxyRoute = ({
  gatewayPath,
  serviceName,
  targetPath,
  unavailableLabel,
}: ProxyRouteConfig) => {
  app.use(
    gatewayPath,
    createProxyMiddleware({
      changeOrigin: true,
      timeout: 30000,
      proxyTimeout: 30000,
      logLevel: "warn",
      router: async () => {
        const target = await getServiceUrl(serviceName);
        console.log(`Gateway routing ${gatewayPath} -> ${target}${targetPath}`);
        return target;
      },
      pathRewrite: (path, req) => {
        const incomingPath = path || "/";
        const normalizedTargetPath = targetPath.endsWith("/")
          ? targetPath.slice(0, -1)
          : targetPath;
        const strippedPath = incomingPath.startsWith(gatewayPath)
          ? incomingPath.slice(gatewayPath.length) || "/"
          : incomingPath;
        const normalizedReqPath = strippedPath.startsWith("/") ? strippedPath : `/${strippedPath}`;

        const rewrittenPath = `${normalizedTargetPath}${normalizedReqPath}` || "/";

        if (debugProxy) {
          console.log(
            `[proxy] ${req.method} ${req.originalUrl} | incoming=${incomingPath} | rewritten=${rewrittenPath} | gatewayPath=${gatewayPath}`
          );
        }

        return rewrittenPath;
      },
      onError: (err, req, res) => {
        const response = res as Response;
        console.error(`${unavailableLabel} proxy error:`, err.message);
        response
          .status(503)
          .json({ error: `${unavailableLabel} unavailable`, details: err.message });
      },
    })
  );
};

const proxyRoutes: ProxyRouteConfig[] = [
  { gatewayPath: "/api/auth", serviceName: "auth-service", targetPath: "", unavailableLabel: "Auth service" },
  { gatewayPath: "/api/users", serviceName: "auth-service", targetPath: "/user", unavailableLabel: "User profile service" },
  { gatewayPath: "/api/books", serviceName: "book-service", targetPath: "/books", unavailableLabel: "Book service" },
  { gatewayPath: "/api/authors", serviceName: "book-service", targetPath: "/authors", unavailableLabel: "Author service" },
  { gatewayPath: "/api/reviews", serviceName: "book-service", targetPath: "/reviews", unavailableLabel: "Review service" },
  { gatewayPath: "/api/wishlist", serviceName: "book-service", targetPath: "/user/wishlist", unavailableLabel: "Wishlist service" },
  { gatewayPath: "/api/borrow", serviceName: "book-service", targetPath: "/borrowing", unavailableLabel: "Borrow service" },
  { gatewayPath: "/api/reservations", serviceName: "book-service", targetPath: "/reservations", unavailableLabel: "Reservation service" },
  { gatewayPath: "/api/recommendations", serviceName: "book-service", targetPath: "/recommendations", unavailableLabel: "Recommendation service" },
  { gatewayPath: "/api/notifications", serviceName: "book-service", targetPath: "/notifications", unavailableLabel: "Notifications service" },
  { gatewayPath: "/api/search", serviceName: "book-service", targetPath: "/search", unavailableLabel: "Search service" },
  { gatewayPath: "/api/analytics", serviceName: "book-service", targetPath: "/analytics", unavailableLabel: "Analytics service" },
  { gatewayPath: "/api/bulk", serviceName: "book-service", targetPath: "/admin/bulk", unavailableLabel: "Bulk operation service" },
];

proxyRoutes.forEach(registerProxyRoute);

const server = app.listen(PORT, async () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`Service URLs (fallback):`);
  Object.entries(SERVICE_URLS).forEach(([name, url]) => {
    console.log(`   ${name}: ${url}`);
  });
  await registerService();
});

server.setMaxListeners(50);

process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
  });
});
