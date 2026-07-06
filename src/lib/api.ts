const BASE_URL = 'https://ict.unimma.ac.id/wp-json';

export async function getSiteInfo() {
  const res = await fetch(`${BASE_URL}/`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error('Failed to fetch site info');
  return res.json();
}

export async function getPosts(perPage = 10) {
  const res = await fetch(`${BASE_URL}/wp/v2/posts?per_page=${perPage}&_embed`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}

export async function getPages(perPage = 10) {
  const res = await fetch(`${BASE_URL}/wp/v2/pages?per_page=${perPage}&_embed`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error('Failed to fetch pages');
  return res.json();
}

export async function getPostBySlug(slug: string) {
  const res = await fetch(`${BASE_URL}/wp/v2/posts?slug=${slug}&_embed`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error('Failed to fetch post');
  const posts = await res.json();
  return posts[0];
}

export async function getPageBySlug(slug: string) {
  const res = await fetch(`${BASE_URL}/wp/v2/pages?slug=${slug}&_embed`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error('Failed to fetch page');
  const pages = await res.json();
  return pages[0];
}

export async function getMedia(perPage = 10) {
  const res = await fetch(`${BASE_URL}/wp/v2/media?per_page=${perPage}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error('Failed to fetch media');
  return res.json();
}

export async function getMediaById(id: number) {
  const res = await fetch(`${BASE_URL}/wp/v2/media/${id}`, { next: { revalidate: 3600 } });
  if (!res.ok) return null;
  return res.json();
}
