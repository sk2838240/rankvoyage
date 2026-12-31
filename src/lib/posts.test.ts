import { describe, expect, it } from 'vitest';
import { isPostLive, livePosts } from './posts';
import type { BlogPost } from '../types/cms';

const post = (o: Partial<BlogPost>) => ({ ...o }) as BlogPost;
const TODAY = new Date().toISOString().slice(0, 10);

describe('isPostLive', () => {
  it('treats posts without an explicit status as published', () => {
    expect(isPostLive(post({ id: 'a' }))).toBe(true);
  });

  it('treats explicitly published posts as live', () => {
    expect(isPostLive(post({ status: 'published' }))).toBe(true);
  });

  it('hides drafts', () => {
    expect(isPostLive(post({ status: 'draft' }))).toBe(false);
  });

  it('hides posts scheduled in the future', () => {
    expect(isPostLive(post({ scheduledDate: '2999-12-31' }))).toBe(false);
  });

  it('shows posts scheduled in the past', () => {
    expect(isPostLive(post({ scheduledDate: '2000-01-01' }))).toBe(true);
  });

  it('shows posts scheduled for today', () => {
    expect(isPostLive(post({ scheduledDate: TODAY }))).toBe(true);
  });
});

describe('livePosts', () => {
  it('keeps only visible posts and preserves order', () => {
    const posts = [
      post({ id: '1', status: 'published' }),
      post({ id: '2', status: 'draft' }),
      post({ id: '3' }),
      post({ id: '4', scheduledDate: '2999-01-01' }),
    ];
    expect(livePosts(posts).map((p) => p.id)).toEqual(['1', '3']);
  });

  it('returns an empty list when everything is hidden', () => {
    expect(livePosts([post({ status: 'draft' }), post({ scheduledDate: '2999-01-01' })])).toEqual([]);
  });
});