# zipfit

MVP: register your garments and get daily AI-generated outfits based on weather, preferences, and rotation.

## Stack
- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Firebase: Auth, Firestore, Storage, Cloud Functions
- AI: Gemini via Google AI (server-side), with a local fallback algorithm
- Weather: OpenWeatherMap (cached)

## Setup
1. Install dependencies:
   ```bash
   pnpm install
   ```
2. Create `.env.local` from `.env.example` and fill values.
3. Run dev:
   ```bash
   pnpm dev
   ```
4. Tests and lint:
   ```bash
   pnpm test && pnpm lint
   ```

## Firebase emulators
If configured:
```bash
firebase emulators:start
```

## Environment
Copy `.env.example` to `.env.local` and fill keys.

## Deploy
- Frontend: Vercel or Firebase Hosting
- Cloud Functions: `cd functions && pnpm install && firebase deploy --only functions`

## License
MIT