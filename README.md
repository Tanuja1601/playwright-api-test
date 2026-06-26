# Playwright API Automation Starter

This repository is a production-friendly Playwright + TypeScript starter for API automation. It is built so a new team can clone it, point it at their own service, and start writing real automated tests without rebuilding the framework from scratch.

## What this template gives you

- A reusable API client and fixture layer
- Environment-based configuration for base URL, credentials, and route paths
- Demo tests for a public API so the structure is immediately runnable
- Ready-to-use scripts for local runs, headed runs, debugging, and report viewing
- CI workflow support for GitHub Actions

## Quick start

```bash
npm install
cp .env.example .env
npm test
```

Useful commands:

```bash
npm run test:smoke
npm run test:crud
npm run test:negative
npm run test:regression
npm run test:headed
npm run test:debug
npm run test:report
```

## Configure it for your product

1. Copy [.env.example](.env.example) to .env.
2. Update the values for your target service:
   - BASE_URL
   - API_USERNAME / API_PASSWORD
   - AUTH_PATH / BOOKINGS_PATH / PING_PATH
3. Replace the demo tests under [tests/api](tests/api) with your product-specific flows.
4. If needed, swap the request/response models in [src/types](src/types) and [src/validation](src/validation) to match your API contract.

The framework is intentionally split into layers so you can keep your test logic focused on business behavior while reusing the transport and fixture setup.

## Project structure

```text
src/
  api/
    apiClient.ts
    routes.ts
  config/
    env.ts
  data/
    booking-data.ts
  fixtures/
    api-fixture.ts
  services/
    booking-service.ts
  types/
    booking.ts
  validation/
    booking-schemas.ts

tests/
  api/
    booking.spec.ts
    booking-negative.spec.ts
    health.spec.ts
    template.spec.ts
```

## Environment variables

The starter uses a validated environment layer so misconfigured values fail fast.

```env
BASE_URL=https://restful-booker.herokuapp.com
API_USERNAME=admin
API_PASSWORD=password123
AUTH_PATH=/auth
BOOKINGS_PATH=/booking
PING_PATH=/ping
PLAYWRIGHT_HEADLESS=true
```

## Replacing the demo tests

The existing booking tests are a working example. To adapt the repo for your product:

- Keep the fixtures in [src/fixtures/api-fixture.ts](src/fixtures/api-fixture.ts)
- Replace the sample service in [src/services/booking-service.ts](src/services/booking-service.ts) with your own service layer
- Create new specs in [tests/api](tests/api) and use the same structure
- Update the route definitions in [src/api/routes.ts](src/api/routes.ts) if your API uses different endpoints

## CI

The GitHub Actions workflow in [.github/workflows/playwright-api.yml](.github/workflows/playwright-api.yml) runs the suite on push and pull request. Add repository secrets or environment variables in GitHub if your product needs protected credentials.
