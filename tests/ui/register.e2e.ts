import { withFixtures } from '../../support/fixtures';
const test = withFixtures(testFixtures);
import { fixtures as testFixtures } from '../../fixtures/ui/registration';

test.describe('Registration screen', () => {
  test('creates an account that can sign in', { tags: ['ai', 'scale'] }, async ({ registerPage, loginPage, registrationUser, agent }) => {
    // given
    await registerPage.open();
    await registerPage.fillDetails(registrationUser);

    // when
    await registerPage.submitWithAgent(agent);

    // then
    await loginPage.expectUrl();
    await loginPage.toast.expectSuccess('Registration successful! You can now log in.');
    await loginPage.expectMeaning(agent, 'empty');
  });

  test('requires account details before registration', { tags: ['ai', 'scale'] }, async ({ registerPage, agent }) => {
    // given
    await registerPage.open();

    // when
    await registerPage.submitWithAgent(agent);

    // then
    await registerPage.expectUrl();
    await registerPage.expectRequiredDetails();
    await registerPage.expectMeaning(agent, 'required');
  });

  test('rejects an existing username', { tags: ['ai', 'scale'] }, async ({ registerPage, existingRegistrationUser, agent }) => {
    // given
    await registerPage.open();
    await registerPage.fillDetails({ ...existingRegistrationUser, email: `other_${existingRegistrationUser.email}` });

    // when
    await registerPage.submitWithAgent(agent);

    // then
    await registerPage.toast.expectError('Username already exists');
    await registerPage.expectMeaning(agent, 'duplicate');
    await registerPage.expectUrl();
  });

  test('opens sign in for an existing account', { tags: ['ai', 'scale'] }, async ({ registerPage, loginPage, agent }) => {
    // given
    await registerPage.open();

    // when
    await registerPage.loginWithAgent(agent);

    // then
    await loginPage.expectUrl();
    await loginPage.header.expectVisible();
    await loginPage.expectMeaning(agent, 'empty');
  });
});
