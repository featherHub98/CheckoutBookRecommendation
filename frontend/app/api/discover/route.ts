import { NextRequest, NextResponse } from 'next/server';

const OL_SEARCH = 'https://openlibrary.org/search.json';

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const q = url.searchParams.get('q') || '';
    const searchBy = url.searchParams.get('searchBy') || 'title';
    const page = url.searchParams.get('page') || '1';
    const limit = url.searchParams.get('limit') || '20';

    if (!q.trim()) {
      return NextResponse.json({ docs: [], numFound: 0 });
    }

    const params = new URLSearchParams();
    if (searchBy === 'author') {
      params.set('author', q);
    } else if (searchBy === 'subject') {
      params.set('subject', q);
    } else {
      params.set('title', q);
    }
    params.set('page', page);
    params.set('limit', limit);
    params.set('fields', 'key,title,author_name,first_publish_year,cover_i,subject,number_of_pages_median,ratings_average,ratings_count,isbn,publisher,language');

    const response = await fetch(`${OL_SEARCH}?${params.toString()}`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Open Library responded with ${response.status}`);
    }

    const data = await response.json();

    const docs = (data.docs || []).map((doc: Record<string, unknown>) => ({
      key: doc.key,
      title: doc.title || 'Untitled',
      authors: doc.author_name || [],
      firstPublishYear: doc.first_publish_year,
      coverId: doc.cover_i,
      coverUrl: doc.cover_i
        ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
        : null,
      subjects: ((doc.subject as string[]) || []).slice(0, 5),
      pages: doc.number_of_pages_median,
      ratingsAverage: doc.ratings_average,
      ratingsCount: doc.ratings_count,
      isbn: ((doc.isbn as string[]) || [])[0] || null,
      publishers: ((doc.publisher as string[]) || []).slice(0, 2),
      languages: ((doc.language as string[]) || []).slice(0, 3),
    }));

    return NextResponse.json({
      docs,
      numFound: data.numFound || 0,
      page: parseInt(page),
      limit: parseInt(limit),
    });
  } catch (error) {
    console.error('Discover API error:', error);
    return NextResponse.json(
      { error: 'Failed to search external books' },
      { status: 500 }
    );
  }
}
