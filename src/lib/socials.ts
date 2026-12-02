// Relative imports only: next.config.ts loads this file.
import { profile } from "../config/portfolio";

/** Short versions of the paths, keyed by the name used in `profile.contact`. */
const ALIASES: Record<string, string[]> = {
  github: ["gh"],
  linkedin: ["in"],
  leetcode: ["lc"],
  instagram: ["ig", "insta"],
};

/**
 * /linkedin, /github and so on, each sent to the matching profile. Any https
 * link added to `profile.contact` gets its path automatically. Temporary
 * redirects, because browsers keep permanent ones even after a handle changes.
 */
export function socialRedirects() {
  return Object.entries(profile.contact)
    .filter(([, url]) => url?.startsWith("https://"))
    .flatMap(([name, destination]) => [name, ...(ALIASES[name] ?? [])].map((path) => ({ source: `/${path}`, destination, permanent: false })));
}
