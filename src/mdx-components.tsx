import type { MDXComponents } from "mdx/types";
import { Figure, Gallery, Specs, Team } from "@/components/work/blocks";

const components: MDXComponents = { Figure, Gallery, Specs, Team };

export function useMDXComponents(): MDXComponents {
  return components;
}
