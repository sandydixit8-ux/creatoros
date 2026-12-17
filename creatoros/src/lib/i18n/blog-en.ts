// English blog source. Re-exported from the canonical data file so that
// getPost(slug, "en") and the translation catalogs use one source of truth.

export { BLOG_POSTS as BLOG_POSTS_EN } from "../blog";
export { getPost as getSourcePost, sortedPosts as sortedSourcePosts } from "../blog";
export type { BlogPost, BlogSection, BlogLink, BlogCta } from "../blog";
