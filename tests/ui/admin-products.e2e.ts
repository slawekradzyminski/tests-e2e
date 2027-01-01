import { withFixtures } from '../../support/fixtures';
const adminTest = withFixtures(adminTestFixtures);
const test = withFixtures(testFixtures);
import { fixturesAdmin as adminTestFixtures, fixtures as testFixtures } from '../../fixtures/ui/commerce';

adminTest('lists a disposable product and deletes it only after confirmation', { tags: ['ai', 'scale'] }, async ({ adminProductsPage, product, adminToken, agent }) => {
  // given
  await adminProductsPage.open();
  await adminProductsPage.expectProduct(product);
  await adminProductsPage.expectProductMeaning(product, agent);

  // when
  await adminProductsPage.remove(product.id, false);

  // then
  await adminProductsPage.expectProduct(product);
  await adminProductsPage.expectProductMeaning(product, agent);

  // when
  await adminProductsPage.removeWithAgent(product, agent);

  // then
  await adminProductsPage.expectRemoved(product.id, adminToken);
});

test('denies clients access to catalog administration', { tags: ['ai', 'scale'] }, async ({ adminProductsPage, homePage, agent }) => {
  // given
  await homePage.open();

  // when
  await adminProductsPage.open();

  // then
  await adminProductsPage.expectClientDenied();
  await adminProductsPage.expectDeniedMeaning(agent);
});
