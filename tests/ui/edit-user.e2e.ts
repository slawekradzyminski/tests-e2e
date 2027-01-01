import { withFixtures } from '../../support/fixtures';
const adminTest = withFixtures(adminTestFixtures);
const test = withFixtures(testFixtures);
import { fixturesAdmin as adminTestFixtures, fixtures as testFixtures } from '../../fixtures/ui/commerce';

adminTest('saves edits to a disposable user and returns to the directory', { tags: ['ai', 'scale'] }, async ({ editUserPage, usersPage, account, adminToken, agent }) => {
  // given
  const details = { email: `edited-${account.user.email}`, firstName: 'Edited', lastName: 'Customer' };
  await usersPage.open();
  await usersPage.edit(account.user.username);
  await editUserPage.expectValues(account.user);

  // when
  await editUserPage.saveWithAgent(details, agent);

  // then
  await usersPage.expectUrl();
  await usersPage.expectUser(account.user.username, details);
  await usersPage.expectUserMeaning(details, agent);
  await editUserPage.expectPersisted(account.user.username, adminToken, details);
});

adminTest('cancels a populated edit without saving it', { tags: ['ai', 'scale'] }, async ({ editUserPage, usersPage, account, adminToken, agent }) => {
  // given
  await editUserPage.open(account.user.username);
  await editUserPage.fill({ email: `unsaved-${account.user.email}`, firstName: 'Unsaved', lastName: 'Change' });

  // when
  await editUserPage.cancelWithAgent(agent);

  // then
  await usersPage.expectUrl();
  await usersPage.expectUser(account.user.username, account.user);
  await usersPage.expectUserMeaning(account.user, agent);
  await editUserPage.expectPersisted(account.user.username, adminToken, account.user);
});

test('denies a client direct access to user editing', { tags: ['ai', 'scale'] }, async ({ editUserPage, account, agent }) => {
  // given
  const username = account.user.username;

  // when
  await editUserPage.open(username);

  // then
  await editUserPage.expectDenied();
  await editUserPage.expectDeniedMeaning(agent);
});
