import { expect, test } from '../../src/fixtures/api-fixture';
import { routes } from '../../src/api/routes';

test.describe('Product template @smoke', () => {
  test('replace this placeholder with your own product test', async ({ apiClient }) => {
    const response = await apiClient.get(routes.ping);

    expect(response.ok()).toBeTruthy();
  });
});
