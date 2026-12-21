# KLIKNIK Mobile App

Expo / React Native mobile application.

## Setup

### 1. Install Dependencies

**PowerShell:**
```powershell
cd mobile
npm install
```

**CMD:**
```cmd
cd mobile
npm install
```

### 2. Setup Environment

**PowerShell:**
```powershell
Copy-Item .env.example .env
# Edit .env dengan credentials Supabase
```

**CMD:**
```cmd
copy .env.example .env
:: Edit .env dengan credentials Supabase
```

**.env file:**
```env
EXPO_PUBLIC_SUPABASE_URL=https://ebzuancsoygqisgprojr.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_rRSN3MAPyvFZV36xJv-S5g_eCPLhsE6
```

### 3. Start Development

**PowerShell:**
```powershell
npm run start
```

**CMD:**
```cmd
npm run start
```

### 4. Run on Device

**PowerShell:**
```powershell
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

**CMD:**
```cmd
:: iOS
npm run ios

:: Android
npm run android

:: Web
npm run web
```

## Project Structure

```
mobile/
├── app.json
├── babel.config.js
├── package.json
├── tsconfig.json
├── assets/
├── src/
│   ├── App.tsx           # Main app
│   ├── lib/              # Utilities (Supabase client)
│   ├── i18n/             # Translations
│   │   └── locales/
│   └── screens/          # App screens
└── README.md
```

## Features

- Dashboard overview
- Meta Ads management
- WhatsApp inbox & auto-reply
- Products & orders
- Analytics
- Multi-language (ID, EN, JA, KO, ZH)
