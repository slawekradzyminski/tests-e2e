import { withFixtures } from '../../support/fixtures';
const adminTest = withFixtures(adminTestFixtures);
const test = withFixtures(testFixtures);
import { fixturesAdmin as adminTestFixtures, fixtures as testFixtures } from '../../fixtures/ui/commerce';

adminTest('filters orders, opens the selected order and saves its new status', { tags: ['ai', 'semantic', 'act-expansion', 'scale', 'challenge'] }, async ({ adminOrdersPage, orderDetailsPage, order, adminToken, agent }) => {
  // given
  await adminOrdersPage.open();
  await adminOrdersPage.filter('PENDING');
  await adminOrdersPage.expectOrder(order);

  // when
  await adminOrdersPage.viewOrder(order.id);
  await orderDetailsPage.markPaidWithAgent(agent);

  // then
  await orderDetailsPage.expectStatus('PAID');
  await orderDetailsPage.expectPaidWithAgent(agent);
  await orderDetailsPage.expectPersisted(order.id, adminToken, { status: 'PAID' });
  await adminOrdersPage.open();
  await adminOrdersPage.filter('PAID');
  await adminOrdersPage.expectOrder({ ...order, status: 'PAID' });

  // when
  await adminOrdersPage.filter('PENDING');

  // then
  await adminOrdersPage.expectOrderAbsent(order.id);
});

test('denies clients access to all-customer order administration', { tags: ['ai', 'scale'] }, async ({ adminOrdersPage, homePage, agent }) => {
  // given
  await homePage.open();

  // when
  await adminOrdersPage.open();

  // then
  await adminOrdersPage.expectClientDenied();
  await adminOrdersPage.expectMeaning(agent, 'The authenticated home page is displayed with a welcome card and Logout, rather than an all-customer orders table with order-status filtering.');
});
