import { db } from "~/db";
import { getLandingPage, type Db } from "./lib/landing";

export type {
  FeaturedCourse,
  LandingPage,
  LandingStats,
} from "./lib/landing";

/**
 * The data behind the public landing page (`/`), bound to a database. The app
 * uses `landing`; tests build their own against a test database.
 */
export function createLanding(database: Db) {
  return {
    /**
     * The three newest published courses, each with its lesson count, and
     * the catalogue totals: published courses, the lessons in them, and the
     * instructors who teach them. Drafts and archived courses count nowhere.
     */
    get() {
      return getLandingPage(database);
    },
  };
}

export const landing = /* @__PURE__ */ createLanding(db);
