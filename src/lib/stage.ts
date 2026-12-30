/**
 * Which site this build is for, from the Vite mode:
 *
 * - `npm run deploy:dev` builds with `--mode dev` for the Dev site, where Tom checks new lessons.
 * - `npm run deploy` builds with the default `production` mode for the real site.
 * - `npm run dev` and the tests run in `development` / `test` mode.
 */

/** True only on the Dev site build. */
export const isDevSite = import.meta.env.MODE === 'dev';

/** Lessons without `live: true` are left out of the production build; everywhere else they show. */
export const showsDevLessons = import.meta.env.MODE !== 'production';
