import { withFixtures } from '../../support/fixtures';
const adminTest = withFixtures(adminTestFixtures);
const test = withFixtures(testFixtures);
import { fixturesAdmin as adminTestFixtures, fixtures as testFixtures } from '../../fixtures/ui/commerce';

adminTest('edits a disposable product and persists all catalog fields', { tags: ['ai', 'semantic', 'act-expansion', 'scale'] }, async ({ adminProductFormPage, adminProductsPage, product, adminToken, agent }) => {
  // given
  const values = { ...product, name: `Edited ${product.name}`, description: 'Updated description', price: 24.75, stockQuantity: 6 };
  await adminProductsPage.open();
  await adminProductsPage.edit(product.id);
  await adminProductFormPage.expectValues(product);

  // when
  await adminProductFormPage.editWithAgent(values, agent);

  // then
  await adminProductFormPage.expectPersisted(product.id, adminToken, values);
  await adminProductFormPage.openEdit(product.id);
  await adminProductFormPage.reload();
  await adminProductFormPage.expectValues(values);
  await adminProductsPage.open();
  await adminProductsPage.expectProduct(values);
  await adminProductsPage.expectEditedProductWithAgent(values, agent);
});

test('denies clients access to editing an existing product', { tags: ['ai', 'scale'] }, async ({ adminProductFormPage, product, agent }) => {
  // given
  const productId = product.id;

  // when
  await adminProductFormPage.openEdit(productId);

  // then
  await adminProductFormPage.expectClientDenied();
  await adminProductFormPage.expectDeniedMeaning(agent);
});
