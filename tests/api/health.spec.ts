import { expect, test } from '../../src/fixtures/api-fixture';
import { routes } from '../../src/api/routes';

test.describe('API health @smoke', () => {
  test('returns a healthy status from ping endpoint @smoke', async ({ apiClient }) => {
    const response = await apiClient.get(routes.ping);

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(201);
    await expect(response.text()).resolves.toBe('Created');
  });
});
