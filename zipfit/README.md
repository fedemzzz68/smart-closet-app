# zipfit - AI Style Assistant

**zipfit** è la tua assistente AI personale per il guardaroba. Registra i tuoi capi di abbigliamento e ricevi outfit giornalieri generati dall'intelligenza artificiale, considerando meteo, preferenze personali e rotazione intelligente dei vestiti.

![zipfit Logo](./public/logo.svg)

## 🌟 Caratteristiche

- **🤖 AI-Powered Outfits**: Generazione automatica di outfit basata su Gemini AI
- **🌤️ Weather Integration**: Suggerimenti adattati alle condizioni meteo
- **👕 Smart Wardrobe**: Gestione digitale del guardaroba con categorizzazione automatica
- **📊 Analytics**: Statistiche di utilizzo e cost-per-wear tracking
- **🎨 Color Theory**: Armonie cromatiche intelligenti per combinazioni perfette
- **📱 Responsive Design**: Interfaccia ottimizzata per tutti i dispositivi

## 🛠️ Stack Tecnologico

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage, Cloud Functions)
- **AI**: Google Gemini via Vertex AI / AI Studio
- **Weather**: OpenWeatherMap API
- **UI Components**: Custom design system con componenti riutilizabili
- **Styling**: Dark mode by default con tema brand personalizzato

## 🚀 Quick Start

### Prerequisiti

- Node.js 18+ e pnpm
- Account Firebase con progetto configurato
- API Key per OpenWeatherMap
- API Key per Google Gemini

### Installazione

1. **Clona il repository**:
   ```bash
   git clone <repository-url>
   cd zipfit
   ```

2. **Installa le dipendenze**:
   ```bash
   pnpm install
   ```

3. **Configura le variabili d'ambiente**:
   ```bash
   cp .env.example .env.local
   ```
   
   Compila il file `.env.local` con le tue API keys:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

   # Firebase Admin
   FIREBASE_CLIENT_EMAIL=your_service_account_email
   FIREBASE_PRIVATE_KEY=your_private_key

   # Weather API
   OPENWEATHER_API_KEY=your_openweather_api_key

   # AI Configuration
   GEMINI_API_KEY=your_gemini_api_key

   # App Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Setup Firebase**:
   ```bash
   # Installa Firebase CLI se non presente
   npm install -g firebase-tools
   
   # Login in Firebase
   firebase login
   
   # Inizializza il progetto (opzionale, già configurato)
   firebase init
   ```

5. **Deploy delle regole Firestore e Storage**:
   ```bash
   firebase deploy --only firestore:rules
   firebase deploy --only storage
   ```

6. **Avvia il server di sviluppo**:
   ```bash
   pnpm dev
   ```

7. **Apri il browser**: http://localhost:3000

## 🧪 Sviluppo con Emulatori

Per lo sviluppo locale con emulatori Firebase:

```bash
# Avvia gli emulatori Firebase
firebase emulators:start

# In un altro terminale, avvia Next.js
pnpm dev
```

Gli emulatori saranno disponibili su:
- Auth: http://localhost:9099
- Firestore: http://localhost:8080
- Storage: http://localhost:9199
- Functions: http://localhost:5001
- UI: http://localhost:4000

## 📱 Utilizzo

### Primo Accesso

1. **Registrazione**: Crea un account con email/password o Google
2. **Onboarding**: Imposta le tue preferenze di stile
3. **Add Items**: Carica i primi capi nel tuo guardaroba
4. **Generate Outfits**: Ricevi i tuoi primi outfit personalizzati

### Funzionalità Principali

- **Today Page**: Visualizza outfit generati per la giornata
- **Wardrobe**: Gestisci e organizza i tuoi capi
- **Stats**: Analizza l'utilizzo del guardaroba
- **Settings**: Personalizza preferenze e profilo

## 🚀 Deployment

### Vercel (Raccomandato)

1. **Fai push su GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy su Vercel**:
   - Vai su [vercel.com](https://vercel.com)
   - Importa il repository GitHub
   - Configura le variabili d'ambiente
   - Deploy automatico

3. **Setup dominio personalizzato** (opzionale)

### Firebase Hosting

```bash
# Build del progetto
pnpm build

# Deploy su Firebase
firebase deploy --only hosting
```

## 🧪 Testing

```bash
# Run dei test
pnpm test

# Test con UI
pnpm test:ui

# Linting
pnpm lint
```

## 📁 Struttura del Progetto

```
zipfit/
├── src/
│   ├── app/                  # App Router pages
│   │   ├── (auth)/          # Auth group routes
│   │   ├── (main)/          # Main app routes
│   │   └── globals.css      # Global styles
│   ├── components/          # React components
│   │   ├── ui/             # Base UI components
│   │   └── *.tsx           # Feature components
│   ├── lib/                # Utilities & config
│   ├── types/              # TypeScript types
│   └── hooks/              # Custom React hooks
├── functions/              # Firebase Cloud Functions
├── public/                # Static assets
├── firestore.rules        # Firestore security rules
├── storage.rules          # Storage security rules
└── firebase.json          # Firebase configuration
```

## 🎨 Design System

Il design system di zipfit è basato su:

- **Colori Brand**: 
  - Charcoal (`#1A1A1A`) - Sfondo principale
  - Lime (`#A4FFB0`) - Accent primario
  - Off-white (`#F6F6F6`) - Testo principale

- **Typography**: Font Inter con pesi variabili
- **Dark Mode**: Tema scuro di default
- **Components**: Sistema modulare con varianti

## 🤝 Contribuire

1. Fork del repository
2. Crea un branch per la feature (`git checkout -b feature/amazing-feature`)
3. Commit delle modifiche (`git commit -m 'Add amazing feature'`)
4. Push del branch (`git push origin feature/amazing-feature`)
5. Apri una Pull Request

## 📄 Licenza

Questo progetto è sotto licenza MIT. Vedi il file [LICENSE](LICENSE) per i dettagli.

## 🔧 Troubleshooting

### Problemi Comuni

**Firebase Emulators non si avviano**:
```bash
# Ferma tutti i processi
firebase emulators:stop

# Riavvia
firebase emulators:start
```

**Errori TypeScript**:
```bash
# Controlla i tipi
pnpm tsc --noEmit
```

**Problemi di styling**:
```bash
# Ricompila Tailwind
pnpm dev
```

### Support

Per problemi o domande:
- Apri un issue su GitHub
- Controlla la documentazione Firebase
- Verifica la configurazione delle API keys

---

**Made with ❤️ for fashion enthusiasts and AI lovers**
