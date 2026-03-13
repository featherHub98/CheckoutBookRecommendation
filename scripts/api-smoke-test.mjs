#!/usr/bin/env node

const BASE_URL = process.env.SMOKE_BASE_URL || "http://localhost:8080";
const RUN_ID = Date.now();

const results = [];

function isJsonContentType(contentType) {
  return typeof contentType === "string" && contentType.toLowerCase().includes("application/json");
}

async function apiCall({
  name,
  method,
  path,
  body,
  expectedStatuses,
  allowAnyNon5xx = false,
  requireJson = false,
}) {
  const url = `${BASE_URL}${path}`;
  const requestInit = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (body !== undefined) {
    requestInit.body = JSON.stringify(body);
  }

  let status = 0;
  let data;
  let ok = false;
  let message = "";

  try {
    const response = await fetch(url, requestInit);
    status = response.status;

    const contentType = response.headers.get("content-type") || "";
    if (isJsonContentType(contentType)) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (allowAnyNon5xx) {
      ok = status < 500;
    } else {
      ok = expectedStatuses.includes(status);
    }

    if (ok && requireJson && !isJsonContentType(contentType)) {
      ok = false;
      message = `Expected JSON response but got content-type: ${contentType || "unknown"}`;
    }

    if (!ok && !message) {
      const expected = allowAnyNon5xx ? "<500" : expectedStatuses.join(", ");
      message = `Unexpected status ${status}. Expected ${expected}`;
    }
  } catch (error) {
    message = error instanceof Error ? error.message : String(error);
    ok = false;
  }

  const record = { name, method, path, status, ok, message };
  results.push(record);

  if (!ok) {
    const failMsg = message || "Request failed";
    console.error(`[FAIL] ${name} -> ${method} ${path}: ${failMsg}`);
  } else {
    console.log(`[PASS] ${name} -> ${method} ${path}: ${status}`);
  }

  return { ok, status, data };
}

async function main() {
  console.log(`Running API smoke test against ${BASE_URL}`);

  // 1) Gateway + auth smoke
  await apiCall({
    name: "Gateway health",
    method: "GET",
    path: "/health",
    expectedStatuses: [200],
    requireJson: true,
  });

  await apiCall({
    name: "Auth health through gateway",
    method: "GET",
    path: "/api/auth/health",
    expectedStatuses: [200],
    requireJson: true,
  });

  const username = `smoke_user_${RUN_ID}`;
  const email = `smoke_${RUN_ID}@example.com`;
  const password = "smokePass123";

  const registerRes = await apiCall({
    name: "Register user",
    method: "POST",
    path: "/api/auth/register",
    body: {
      username,
      email,
      password,
      role: "public",
    },
    expectedStatuses: [201],
    requireJson: true,
  });

  const loginRes = await apiCall({
    name: "Login user",
    method: "POST",
    path: "/api/auth/login",
    body: {
      username,
      password,
    },
    expectedStatuses: [200],
    requireJson: true,
  });

  await apiCall({
    name: "Forgot password",
    method: "POST",
    path: "/api/auth/forgot",
    body: { email },
    expectedStatuses: [200],
    requireJson: true,
  });

  await apiCall({
    name: "Reset password invalid code",
    method: "POST",
    path: "/api/auth/reset",
    body: {
      email,
      code: "000000",
      newPassword: "newSmokePass123",
    },
    expectedStatuses: [400],
    requireJson: true,
  });

  const userId =
    registerRes.data?.user?.id ||
    loginRes.data?.user?.id ||
    "000000000000000000000000";

  await apiCall({
    name: "Get user profile",
    method: "GET",
    path: `/api/users/${userId}`,
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Get user profile statistics",
    method: "GET",
    path: `/api/users/${userId}/statistics`,
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  // 2) Book + author CRUD smoke
  const authorRes = await apiCall({
    name: "Create author",
    method: "POST",
    path: "/api/authors",
    body: {
      name: `Smoke Author ${RUN_ID}`,
      bio: "Author created by smoke test",
      email: `author_${RUN_ID}@example.com`,
      nationality: "Testland",
      website: "https://example.com",
    },
    expectedStatuses: [201],
    requireJson: true,
  });

  const bookRes = await apiCall({
    name: "Create book",
    method: "POST",
    path: "/api/books",
    body: {
      title: `Smoke Book ${RUN_ID}`,
      author: `Smoke Author ${RUN_ID}`,
      basePrice: 25,
      format: "physical",
      stock: 10,
      description: "Book created during smoke run",
      isbn: `${RUN_ID}`,
    },
    expectedStatuses: [201],
    requireJson: true,
  });

  const authorId = authorRes.data?.data?._id;
  const bookId = bookRes.data?.data?._id;

  await apiCall({
    name: "List books",
    method: "GET",
    path: "/api/books?limit=5&page=1",
    expectedStatuses: [200],
    requireJson: true,
  });

  await apiCall({
    name: "Get books by author",
    method: "GET",
    path: `/api/books/author/${encodeURIComponent(`Smoke Author ${RUN_ID}`)}`,
    expectedStatuses: [200],
    requireJson: true,
  });

  await apiCall({
    name: "Get books by price range",
    method: "GET",
    path: "/api/books/price/range?min=1&max=100",
    expectedStatuses: [200],
    requireJson: true,
  });

  if (bookId) {
    await apiCall({
      name: "Get book by id",
      method: "GET",
      path: `/api/books/${bookId}`,
      expectedStatuses: [200],
      requireJson: true,
    });

    await apiCall({
      name: "Update book",
      method: "PUT",
      path: `/api/books/${bookId}`,
      body: { description: "Updated by smoke test" },
      expectedStatuses: [200],
      requireJson: true,
    });

    await apiCall({
      name: "Create booking",
      method: "POST",
      path: `/api/books/${bookId}/bookings`,
      body: {
        userId,
        startDate: "2026-03-11",
        endDate: "2026-03-20",
      },
      allowAnyNon5xx: true,
      expectedStatuses: [],
      requireJson: true,
    });

    await apiCall({
      name: "List bookings",
      method: "GET",
      path: `/api/books/${bookId}/bookings`,
      allowAnyNon5xx: true,
      expectedStatuses: [],
      requireJson: true,
    });
  }

  // 3) Reachability smoke for all remaining gateway namespaces
  await apiCall({
    name: "List authors",
    method: "GET",
    path: "/api/authors?limit=5&page=1",
    expectedStatuses: [200],
    requireJson: true,
  });

  if (authorId) {
    await apiCall({
      name: "Get author by id",
      method: "GET",
      path: `/api/authors/${authorId}`,
      expectedStatuses: [200],
      requireJson: true,
    });
  }

  await apiCall({
    name: "Wishlist get",
    method: "GET",
    path: `/api/wishlist/${userId}`,
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Borrow overdue",
    method: "GET",
    path: "/api/borrow/overdue",
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Reservations by user",
    method: "GET",
    path: `/api/reservations/user/${userId}`,
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Reviews by user",
    method: "GET",
    path: `/api/reviews/user/${userId}`,
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Recommendations trending",
    method: "GET",
    path: "/api/recommendations/trending",
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Notifications list",
    method: "GET",
    path: `/api/notifications/${userId}`,
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Search filters",
    method: "GET",
    path: "/api/search/filters",
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Analytics dashboard",
    method: "GET",
    path: "/api/analytics/dashboard-overview",
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  await apiCall({
    name: "Bulk categories",
    method: "GET",
    path: "/api/bulk/categories",
    allowAnyNon5xx: true,
    expectedStatuses: [],
    requireJson: true,
  });

  // 4) Cleanup test data
  if (bookId) {
    await apiCall({
      name: "Delete smoke book",
      method: "DELETE",
      path: `/api/books/${bookId}`,
      expectedStatuses: [200],
      requireJson: true,
    });
  }

  if (authorId) {
    await apiCall({
      name: "Delete smoke author",
      method: "DELETE",
      path: `/api/authors/${authorId}`,
      expectedStatuses: [200],
      requireJson: true,
    });
  }

  const failed = results.filter((item) => !item.ok);

  console.log("\nSmoke Test Summary:");
  console.table(
    results.map((r) => ({
      ok: r.ok ? "yes" : "no",
      status: r.status,
      method: r.method,
      path: r.path,
      name: r.name,
    }))
  );

  if (failed.length > 0) {
    console.error(`Smoke test failed: ${failed.length} request(s) failed`);
    process.exit(1);
  }

  console.log(`Smoke test passed: ${results.length} checks completed`);
}

main().catch((error) => {
  console.error("Smoke test crashed:", error);
  process.exit(1);
});
