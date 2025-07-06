# Wardrobe Assistant – Fashion-Tech Outfit Suggestion MVP

This repository contains the front-end MVP of a digital wardrobe & outfit suggestion platform built with **React, Vite, TypeScript** and **Material-UI**.

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Build for production
npm run build
```

The app will be served on http://localhost:5173 by default.

## Core Features Implemented

1. **Wardrobe Management**
   • Upload garments via URL, description and tags.
   • Items are persisted to `localStorage`.
   • Responsive grid view with cards and tag chips.
2. **Daily Outfit Suggestion**
   • Simple rotation-based algorithm that prefers items not worn recently.
   • Users can confirm an outfit which marks items as worn.
3. **Modern UI** powered by Material-UI components with responsive drawer navigation.

## Next Steps / Ideas

* Integrate weather API for weather-aware suggestions.
* Add AI powered colour harmony and style analysis.
* Connect to cloud storage for real photo uploads.
* Implement authentication & premium profile tiers.
* Introduce e-commerce recommendations via affiliate APIs.
* Move state to backend + database & expose GraphQL/REST.
