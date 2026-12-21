# Fishmart

Fishmart is an Expo Router mobile marketplace for guppy breeders and aquatic hobbyists, backed by Convex for data, auth sessions, uploads, chat, orders, and payments.

## Stack

- Expo SDK 58 / React Native 0.88 / React 19.3
- Expo Router
- Convex
- React Native Paper
- Zustand
- Jest

## Project Layout

- `app/`: Expo Router screens
- `components/`: shared UI and feature components
- `convex/`: schema, queries, mutations, actions, and HTTP webhooks
- `store/`: local Zustand state
- `utils/`: app-side helpers such as uploads
- `docs/`: product and architecture notes

## Requirements

- Node.js 22.13+ (use a supported LTS release)
- npm
- A Convex deployment
- PayMongo credentials for online payments

## Environment

For local development, `npx convex dev` configures `CONVEX_DEPLOYMENT` and `EXPO_PUBLIC_CONVEX_URL` in `.env.local`. The app client and upload helper use `EXPO_PUBLIC_CONVEX_URL` to connect to that deployment.

Configure payment, webhook, and password-reset settings on the Convex deployment itself, not in Expo. See [deployment setup](docs/deployment.md#environment-setup).

## Development

Install dependencies:

```bash
npm install
```

Sync backend code to the selected **development** deployment and regenerate Convex bindings:

```bash
npm run convex:dev
```

To regenerate the bindings and typecheck the backend without changing the deployed code, run `npx convex codegen --typecheck enable`. Keep `convex/_generated/` checked in.

Build and run the native development client with `npm run android` or `npm run ios`. Rebuild it after upgrading the Expo SDK; Android remote push notifications require a development build, not Expo Go.

Start Metro for an installed development client, or run the web app:

```bash
npm run start
npm run web
```

Useful checks:

```bash
npm run lint
npm run typecheck
npm test
```

## Notes

- Online payments are handled through PayMongo checkout sessions plus a Convex webhook endpoint at `/webhooks/paymongo`.
- Local auth uses a lightweight session token stored in the app and validated server-side in Convex.
- The repository may not include `node_modules`; install dependencies before running lint, tests, or typecheck.
