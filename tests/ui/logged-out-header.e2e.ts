import { withFixtures } from '../../support/fixtures';
const test = withFixtures(testFixtures);
import { fixtures as testFixtures } from '../../fixtures/ui/pages';

test.describe('Logged-out header', () => {
  test('redirects a guest from home to sign in', { tags: ['ai', 'scale'] }, async ({ homePage, loginPage, agent }) => {
    // given
    await loginPage.open();

    // when
    await homePage.open();

    // then
    await loginPage.expectUrl();
    await loginPage.header.expectVisible();
    await loginPage.expectMeaning(agent, 'empty');
  });

  test('opens registration', { tags: ['ai', 'scale'] }, async ({ loginPage, registerPage, agent }) => {
    // given
    await loginPage.open();

    // when
    await loginPage.header.goToRegister(agent);

    // then
    await registerPage.expectUrl();
    await registerPage.expectTitle();
    await registerPage.expectMeaning(agent, 'empty');
    await registerPage.header.expectVisible();
  });

  test('opens login from registration', { tags: ['ai', 'scale'] }, async ({ registerPage, loginPage, agent }) => {
    // given
    await registerPage.open();

    // when
    await registerPage.header.goToLogin(agent);

    // then
    await loginPage.expectUrl();
    await loginPage.header.expectVisible();
    await loginPage.expectMeaning(agent, 'empty');
  });

  test('returns to login through the brand', { tags: ['ai', 'scale'] }, async ({ registerPage, loginPage, agent }) => {
    // given
    await registerPage.open();

    // when
    await registerPage.header.goHome(agent);

    // then
    await loginPage.expectUrl();
    await loginPage.header.expectVisible();
    await loginPage.expectMeaning(agent, 'empty');
  });
});
