import { withFixtures } from '../../support/fixtures';
const adminTest = withFixtures(adminTestFixtures);
const test = withFixtures(testFixtures);
import { fixturesAdmin as adminTestFixtures, fixtures as testFixtures } from '../../fixtures/ui/commerce';

adminTest('identifies a low-stock product and opens the matching editor', { tags: ['ai', 'scale'] }, async ({ adminDashboardPage, adminProductFormPage, shop, agent }) => {
  // given
  const product = await shop.createProduct({ stockQuantity: 2 });
  await adminDashboardPage.open();
  await adminDashboardPage.expectLowStockProduct(product);
  await adminDashboardPage.expectLowStockMeaning(product, agent);

  // when
  await adminDashboardPage.editWithAgent(product, agent);

  // then
  await adminProductFormPage.expectValues(product);
});

test('denies clients access to the admin dashboard', { tags: ['ai', 'scale'] }, async ({ adminDashboardPage, homePage, agent }) => {
  // given
  await homePage.open();

  // when
  await adminDashboardPage.open();

  // then
  await adminDashboardPage.expectClientDenied();
  await adminDashboardPage.expectMeaning(agent, 'The authenticated home page is displayed with a welcome card and Logout, rather than an admin dashboard with low-stock product administration.');
});
