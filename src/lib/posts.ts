import { BlogPost } from '../types/cms';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/** A post is live when it is published and not scheduled for a future date. */
export function isPostLive(post: BlogPost): boolean {
  if (post.status === 'draft') return false;
  if (post.scheduledDate && post.scheduledDate > todayIso()) return false;
  return true;
}

export function livePosts(posts: BlogPost[]): BlogPost[] {
  return posts.filter(isPostLive);
}