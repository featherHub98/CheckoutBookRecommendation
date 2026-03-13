'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import {
  Container, Typography, Box, TextField, Button, Rating, Paper,
  Alert, CircularProgress, Snackbar, Chip
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import en from '@/dictionaries/en.json';
import fr from '@/dictionaries/fr.json';
import ar from '@/dictionaries/ar.json';
import styles from './recommend.module.css';

const dictionaries = { en, fr, ar };

export default function RecommendPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const lang = (params?.lang as string) || 'en';
  const t = dictionaries[lang as keyof typeof dictionaries] || dictionaries.en;
  const text = (key: string, fallback: string) => {
    const value = (t as Record<string, unknown>)[key];
    return typeof value === 'string' ? value : fallback;
  };

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [description, setDescription] = useState('');
  const [rating, setRating] = useState<number | null>(0);
  const [isbn, setIsbn] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  // Pre-fill from URL params (when coming from Discover page)
  useEffect(() => {
    const prefillTitle = searchParams.get('title');
    const prefillAuthor = searchParams.get('author');
    const prefillDesc = searchParams.get('description');
    const prefillIsbn = searchParams.get('isbn');
    if (prefillTitle) setTitle(prefillTitle);
    if (prefillAuthor) setAuthor(prefillAuthor);
    if (prefillDesc) setDescription(prefillDesc);
    if (prefillIsbn) setIsbn(prefillIsbn);
  }, [searchParams]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        setIsAuthenticated(data.isAuthenticated);
      } catch {
        setIsAuthenticated(false);
      } finally {
        setAuthChecked(true);
      }
    };
    checkAuth();
  }, []);

  const handleSubmit = async () => {
    if (!title.trim() || !author.trim()) {
      setError(text('fillRequired', 'Please fill in the required fields'));
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Submit as a review/recommendation to the book service
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: 'recommendation',
          rating: rating ?? 5,
          title: `Recommendation: ${title.trim()} by ${author.trim()}`,
          text: [
            description.trim(),
            isbn ? `ISBN: ${isbn}` : '',
          ].filter(Boolean).join('\n'),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to submit');
      }

      setSuccess(true);
      setTitle('');
      setAuthor('');
      setDescription('');
      setRating(0);
      setIsbn('');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box className={styles.pageWrapper}>
      <Box className={styles.heroBar}>
        <Container maxWidth="md">
          <Typography variant="h3" className={styles.heroTitle}>
            <AutoStoriesIcon sx={{ fontSize: 40, mr: 1, verticalAlign: 'middle' }} />
            {text('recommendTitle', 'Recommend a Book')}
          </Typography>
          <Typography variant="subtitle1" className={styles.heroSubtitle}>
            {text('recommendSubtitle', 'Share your favorite books with the community')}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" className={styles.formContainer}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => router.back()}
          sx={{ mb: 2 }}
        >
          {text('back', 'Back')}
        </Button>

        {!authChecked ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : !isAuthenticated ? (
          <Alert severity="warning" sx={{ mb: 2 }}>
            {text('loginRequired', 'You must be logged in to submit a recommendation.')}
            <Button size="small" href={`/${lang}/login`} sx={{ ml: 1 }}>
              {text('login', 'Login')}
            </Button>
          </Alert>
        ) : null}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {text('recommendSuccess', 'Thank you! Your recommendation has been submitted.')}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

        {searchParams.get('title') && (
          <Chip
            label={text('prefilled', 'Pre-filled from Discover')}
            color="info"
            size="small"
            sx={{ mb: 2 }}
          />
        )}

        <Paper elevation={0} className={styles.formCard}>
          <TextField
            fullWidth
            label={`${text('title', 'Title')} *`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={!isAuthenticated}
            sx={{ mb: 2.5 }}
          />
          <TextField
            fullWidth
            label={`${text('bookAuthor', 'Author')} *`}
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            disabled={!isAuthenticated}
            sx={{ mb: 2.5 }}
          />
          <TextField
            fullWidth
            label={text('description', 'Description')}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            multiline
            rows={4}
            placeholder={text('recommendDescPlaceholder', 'Why do you recommend this book? What makes it special?')}
            disabled={!isAuthenticated}
            sx={{ mb: 2.5 }}
          />
          <TextField
            fullWidth
            label={text('bookIsbn', 'ISBN (optional)')}
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            disabled={!isAuthenticated}
            sx={{ mb: 2.5 }}
          />

          <Box className={styles.ratingSection}>
            <Typography variant="subtitle1" gutterBottom>
              {text('yourRating', 'Your Rating')}
            </Typography>
            <Rating
              value={rating}
              onChange={(_, value) => setRating(value)}
              size="large"
              disabled={!isAuthenticated}
              sx={{ fontSize: '2.5rem' }}
            />
            {rating ? (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {rating} / 5
              </Typography>
            ) : null}
          </Box>

          <Button
            variant="contained"
            size="large"
            fullWidth
            endIcon={submitting ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
            onClick={handleSubmit}
            disabled={submitting || !isAuthenticated || !title.trim() || !author.trim()}
            className={styles.submitButton}
          >
            {text('submitRecommendation', 'Submit Recommendation')}
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
