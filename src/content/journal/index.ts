import FirstTimeLostThenFound from "./first-time-lost-then-found.mdx";

/** Journal post bodies, keyed by slug (see journal.posts in ../site.ts). */
export const posts: Record<string, React.ComponentType> = {
  "first-time-lost-then-found": FirstTimeLostThenFound,
};
