import { withFixtures } from '../../support/fixtures';
const adminTest = withFixtures(adminTestFixtures);
const test = withFixtures(testFixtures);
import { fixturesAdmin as adminTestFixtures, fixtures as testFixtures } from '../../fixtures/ui/commerce';

test('shows the directory without admin edit or delete controls for clients', { tags: ['ai', 'scale'] }, async ({ usersPage, account, agent }) => {
  // given
  const user = account.user;

  // when
  await usersPage.open();

  // then
  await usersPage.expectUser(user.username, user);
  await usersPage.expectUserMeaning(user, agent);
  await usersPage.expectClientCannotManage(user.username);
  await usersPage.expectClientMeaning(agent);
});

adminTest('deletes a disposable user from the directory', { tags: ['ai', 'scale'] }, async ({ usersPage, account, adminToken, agent }) => {
  // given
  await usersPage.open();
  await usersPage.expectUser(account.user.username, account.user);

  // when
  await usersPage.removeWithAgent(account.user.username, agent);

  // then
  await usersPage.expectRemoved(account.user.username, adminToken);
});
