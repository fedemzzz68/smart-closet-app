# Setup Rapido - zipfit

## Prerequisiti
- Node.js 18+
- pnpm
- Account Firebase
- API Keys per OpenWeatherMap e Gemini

## Setup in 5 minuti

1. **Clone e installa**:
   ```bash
   git clone <repo-url>
   cd zipfit
   pnpm install
   ```

2. **Configura Firebase**:
   - Crea progetto su [Firebase Console](https://console.firebase.google.com)
   - Abilita Authentication (Email/Password + Google)
   - Abilita Firestore Database
   - Abilita Storage
   - Copia le configurazioni

3. **Variabili d'ambiente**:
   ```bash
   cp .env.example .env.local
   # Compila con le tue API keys
   ```

4. **Deploy regole Firebase**:
   ```bash
   firebase login
   firebase deploy --only firestore:rules
   firebase deploy --only storage
   ```

5. **Avvia**:
   ```bash
   pnpm dev
   ```

## Quick Test
- Vai su http://localhost:3000
- Registrati con email/password
- Esplora le pagine: Today, Wardrobe, Stats, Settings

## Prossimi passi
- Implementa upload capi veri
- Integra API meteo reali
- Configura Gemini AI per generazione outfit
- Aggiungi Cloud Functions per backend

## Struttura MVP
✅ **Completato**:
- Setup completo Next.js 14 + TypeScript + Tailwind
- Firebase Authentication + Firestore + Storage
- Design system con tema brand
- Routing con App Router
- Componenti UI base
- Mock data per dimostrazioni

🚧 **Da implementare**:
- Upload reale capi con metadata
- Integrazione API meteo
- Generazione outfit AI
- Cloud Functions
- Analytics avanzate