import { test as runner, type Browser, type WebFixtures } from '@e2e-dev/web';
import type { Screen, TestAPI, TestFixtures, WorkerFixtures } from 'e2e';
import { HttpClient } from './http';

export interface PageContext { screen: Screen; browser: Browser; request: HttpClient }
export type FixtureFactory = (fixtures: any, use: (value: any) => Promise<void>) => Promise<void>;
export type FixtureRegistry = Record<string, FixtureFactory>;
/** Every test and fixture gets the suite's small HTTP client as `request`, not the runner's own. */
const requestFixture: FixtureFactory = async ({}, use) => { await use(new HttpClient()); };
/** No stored session. The authenticated registries put their own `storageState` in its place. */
const signedOut: FixtureFactory = async ({}, use) => { await use(undefined); };
export const pageFixture: FixtureFactory = async ({ app, browser, screen, request, storageState }, use) => {
  await app.open('/');
  if (storageState) {
    await browser.evaluate((state: { origins: { origin: string; localStorage: { name: string; value: string }[] }[] }) => {
      for (const origin of state.origins) {
        if (origin.origin === location.origin) for (const entry of origin.localStorage) localStorage.setItem(entry.name, entry.value);
      }
    }, storageState);
  }
  await use({ screen, browser, request } satisfies PageContext);
};
type SuiteTest = TestAPI<TestFixtures & WebFixtures & { request: HttpClient } & Record<string, any>, Omit<WorkerFixtures, 'request'>>;
/** The runner's `test` with a registry of fixtures. It sets up only those a test names, and the ones they name. */
export function withFixtures(registry: FixtureRegistry = {}): SuiteTest {
  return runner.extend({ request: requestFixture, storageState: signedOut, ...registry } as {}) as unknown as SuiteTest;
}
