import { type FixtureRegistry } from '../../support/fixtures';
import { expect } from 'e2e';
import { fixtures as pagesTestFixtures } from './pages';
import { fixtures as signupTestFixtures } from '../shared/signup';
import { UserGenerator } from '../../generators/user-generator';
import type { UserRegisterDto } from '../../types/auth';

export const fixtures = { ...pagesTestFixtures, ...signupTestFixtures, ...{
  registrationUser: async ({ trackUser }, use) => {
    const user = UserGenerator.generate();
    // Track before the UI action, so a failure after creation still cleans up.
    trackUser(user.username);
    await use(user);
  },
  existingRegistrationUser: async ({ signup, registrationUser }, use) => {
    expect((await signup(registrationUser)).status()).toBe(201);
    await use(registrationUser);
  },
} } satisfies FixtureRegistry;
