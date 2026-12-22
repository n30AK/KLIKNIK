# KLIKNIK 🚀

**Platform Marketing & WhatsApp Closing Automation** — *Dari Iklan ke Order, Semua dalam Satu Tempat.*

---

## 📌 Tentang KLIKNIK

KLIKNIK dibangun untuk memecahkan masalah yang dihadapi penjual online dalam penggunaan Meta Ads + WhatsApp:

| Masalah | Solusi KLIKNIK |
|---------|---------------|
| 25 klik → 5 chat → 0 order | **WA Auto-Reply** otomatis merespons chat masuk, meningkatkan konversi |
| Budget ads tidak terkelola | **Budget Planner & Optimizer** — monitor real-time, notifikasi melebihi budget |
| Cari produk supplier murah | **Product Sourcing Comparator** — bandingkan harga antar marketplace |
| Excluded area (Papua, dll) | **Excluded Regions Manager** — otomatis masuk ke targeting Meta Ads |
| FB & IG Ads terpisah | **Multi-Placement Campaigns** — FB + IG dalam satu kampanye |
| 50 chat WA, closing hanya 6pcs/1hari | **Conversation Pipeline + Closing Analytics** — assign agent, pantau closing rate |
| Multi-bahasa | **i18n** — Indonesia, English, 日本語, 한국어, 中文 |

---

## 🗄️ Database Schema

Postgres (Supabase) dengan 19 tabel:

### Inti Multi-Tenant
| Tabel | Keterangan |
|-------|-----------|
| `organizations` | Multi-tenant: satu organisasi = satu pengguna bisnis |
| `users` | Pengguna dengan peran (admin, member, viewer) |

### Meta Ads
| Tabel | Keterangan |
|-------|-----------|
| `ad_accounts` | Akun Meta Ads (Facebook/Instagram) |
| `campaigns` | Kampanye iklan |
| `ad_sets` | Ad set dengan targeting & excluded locations |
| `ads` | Kreatif iklan (image/video/carousel) |
| `ad_metrics` | metrik harian (impressions, clicks, spend, ctr, cpc) |

### WhatsApp Business
| Tabel | Keterangan |
|-------|-----------|
| `wa_agents` | WhatsApp Business API agent |
| `wa_templates` | Template WA (marketing/utility) |
| `conversations` | Percakapan dengan customer |
| `messages` | Riwayat pesan |
| `auto_reply_rules` | Aturan balasan otomatis |

### Produk & Order
| Tabel | Keterangan |
|-------|-----------|
| `products` | Produk dengan cost price & selling price |
| `product_sources` | Sumber produk (Shopee, Tokopedia, dll) |
| `orders` | Order yang berhasil ditutup |

### Analitik & Konfigurasi
| Tabel | Keterangan |
|-------|-----------|
| `dashboard_snapshots` | Snapshot harian performa |
| `excluded_regions` | Daerah yang dikecualikan dari ads |
| `languages` | Bahasa yang didukung |
| `app_settings` | Pengaturan aplikasi per organisasi |

---

## 🚀 Quick Start

### 1. Clone Repository (PowerShell)
```powershell
git clone https://github.com/n30AK/KLIKNIK.git
cd KLIKNIK
```

### 2. Setup Environment
**PowerShell:**
```powershell
Copy-Item .env.example .env
# Edit .env dengan credentials Supabase & Meta Ads
```

**CMD:**
```cmd
copy .env.example .env
:: Edit .env dengan credentials Supabase & Meta Ads
```

### 3. Install Dependencies

**PowerShell:**
```powershell
# Web app (Next.js)
cd web; npm install

# Mobile app (Expo)
cd mobile; npm install
```

**CMD:**
```cmd
:: Web app (Next.js)
cd web && npm install

:: Mobile app (Expo)
cd mobile && npm install
```

### 4. Jalankan Development

**PowerShell:**
```powershell
# Web
cd web; npm run dev

# Mobile
cd mobile; npx expo start
```

**CMD:**
```cmd
:: Web
cd web && npm run dev

:: Mobile
cd mobile && npx expo start
```

---

## 🗄️ Database Migration

Gunakan Supabase CLI atau Dashboard untuk menjalankan migrasi.

**Supabase CLI (PowerShell):**
```powershell
# Install CLI
npm install -g supabase

# Login
supabase login

# Link project
supabase link --project-ref ebzuancsoygqisgprojr

# Push migrations
supabase db push
```

**Via Dashboard:**
1. Buka https://supabase.com/dashboard/project/ebzuancsoygqisgprojr
2. Pergi ke **Database > SQL Editor**
3. Jalankan migrasi SQL dari folder `database/migrations/`

---

## 🔐 Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://ebzuancsoygqisgprojr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_rRSN3MAPyvFZV36xJv-S5g_eCPLhsE6
SUPABASE_SERVICE_ROLE_KEY=sb_secret_O-zS4...

# Meta Ads API
META_ACCESS_TOKEN=
META_APP_ID=
META_APP_SECRET=

# WhatsApp Business API
WA_PHONE_NUMBER_ID=
WA_BUSINESS_ACCOUNT_ID=
WA_ACCESS_TOKEN=
```

---

## 📁 Struktur Project

```
KLIKNIK/
├── web/                # Next.js 14 Web App
│   ├── src/
│   │   ├── app/        # App Router pages
│   │   ├── components/ # React components
│   │   ├── lib/        # Utilities, Supabase client
│   │   └── i18n/      # Translations
│   └── public/
├── mobile/             # React Native / Expo
│   └── src/
├── database/
│   └── migrations/    # SQL migrations
├── README.md
└── .env.example
```

---

## 🎯 Fitur Utama

### 1. Dashboard Analytics
- Performa Meta Ads (spend, clicks, CTR, CPC)
- Konversi WA (chat → order rate)
- Revenue & profit per produk

### 2. Meta Ads Manager
- Create/edit kampanye, ad set, iklan
- Lihat performa real-time
- Excluded regions otomatis (Papua, dst)

### 3. WhatsApp Closing Assistant
- Chat inbox dengan assign agent
- Auto-reply berdasarkan keyword
- Template WA marketing
- Statistik closing per agent

### 4. Product Sourcing
- Bandingkan harga dari marketplace
- Hitung margin otomatis
- Manajemen stok

### 5. Multi-Bahasa
- Indonesia, English, 日本語, 한국어, 中文

---

## ⚡ Edge Functions (Supabase)

Edge Functions yang tersedia di project ini:

### 1. WhatsApp Auto-Reply Service
**Endpoint:** `POST /functions/v1/whatsapp-auto-reply`

Fungsi untuk mengirim balasan otomatis berdasarkan keyword yang diterima dari WhatsApp.

**Request Body:**
```json
{
  "trigger": "harga",
  "customer_phone": "+6281234567890",
  "wa_agent_id": "uuid",
  "conversation_id": "uuid (optional)"
}
```

**Response:**
```json
{
  "success": true,
  "reply": "Halo! Berikut harga produk kami...",
  "replyType": "text",
  "matchedRule": "uuid"
}
```

### 2. Meta Ads Metrics Sync
**Endpoint:** `POST /functions/v1/meta-ads-sync`

Fungsi untuk menyinkronkan metrik iklan dari Meta API ke database KLIKNIK.

**Response:**
```json
{
  "success": true,
  "message": "Metrics sync completed",
  "synced": 45,
  "accounts_processed": 2,
  "timestamp": "2026-12-21T15:34:27.190Z"
}
```

**Cara Pakai:**
```powershell
# Test via curl
curl -X POST https://ebzuancsoygqisgprojr.supabase.co/functions/v1/whatsapp-auto-reply \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{"trigger": "harga", "customer_phone": "+6281234567890"}'
```

---

## 📡 API Endpoints (REST)

Semua endpoint menggunakan Supabase PostgREST:

**Base URL:** `https://ebzuancsoygqisgprojr.supabase.co/rest/v1`

| Endpoint | Metode | Keterangan |
|----------|--------|-----------|
| `/organizations` | GET/POST | Daftar organisasi |
| `/users` | GET/POST | Daftar pengguna |
| `/ad_accounts` | GET/POST | Akun Meta Ads |
| `/campaigns` | GET/POST | Kampanye iklan |
| `/ad_sets` | GET/POST | Ad sets |
| `/ads` | GET/POST | Iklan |
| `/ad_metrics` | GET | Metrik iklan (hariannya) |
| `/wa_agents` | GET/POST | WhatsApp agents |
| `/wa_templates` | GET/POST | Template WA |
| `/conversations` | GET/POST | Percakapan |
| `/messages` | GET/POST | Pesan |
| `/auto_reply_rules` | GET/POST | Aturan auto-reply |
| `/products` | GET/POST | Produk |
| `/product_sources` | GET/POST | Sumber produk |
| `/orders` | GET/POST | Order |
| `/dashboard_snapshots` | GET | Snapshot performa |
| `/excluded_regions` | GET/POST | Daerah tereksklusi |

**Filter & Query:**
```
# Filter by organization (via RLS)
?organization_id=eq.uuid

# Order by
?order=created_at.desc

# Limit & Offset
?limit=20&offset=0

# Select specific columns
?select=id,name,status
```

---

## 🛡️ Keamanan

- **Row Level Security (RLS)** aktif untuk semua tabel
- Multi-tenant: data hanya bisa diakses oleh organisasi yang beranggota
- JWT-based authentication via Supabase Auth
- Service role key hanya untuk server-side

---

## 🚀 Deploy ke Production

### Opsi 1: Vercel (Web — paling cepat)

```bash
cd web
npm install
npm run build          # pastikan build sukses

# Deploy via Vercel CLI
npx vercel --prod
```

Set environment variables di Vercel Dashboard → Settings → Environment Variables:

| Variable | Keterangan |
|----------|-----------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://ebzuancsoygqisgprojr.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon/publishable key Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (server-side only) |
| `NEXT_PUBLIC_SITE_URL` | URL produksi, mis. `https://kliknik.vercel.app` |

Konfigurasi `web/vercel.json` sudah disiapkan (region `sin1`).

### Opsi 2: Docker (Web)

```bash
# Build dengan build args
docker build \
  --build-arg NEXT_PUBLIC_SUPABASE_URL=https://ebzuancsoygqisgprojr.supabase.co \
  --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key> \
  -t kliknik-web ./web

docker run -p 3000:3000 \
  -e SUPABASE_SERVICE_ROLE_KEY=<service-role-key> \
  kliknik-web

# Atau menggunakan docker-compose (dari root)
cp .env.example .env   # lalu isi nilai production
docker compose up -d --build
```

Dockerfile memakai output `standalone` Next.js (image kecil, startup cepat).
Health check: `GET /api/health` → `{"status":"ok","app":"KLIKNIK",...}`

### Opsi 3: Mobile App (EAS Build)

```bash
cd mobile
npm install
npx expo install eas-cli
eas build:configure           # menghasilkan eas.json (sudah tersedia)

# Build APK preview (tanpa Play Store)
eas build -p android --profile preview

# Build produksi
eas build -p android --profile production
eas build -p ios --profile production
```

Set secret di EAS:
```bash
eas secret:create EXPO_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

### Checklist Sebelum Deploy

- [ ] `npm run build` di `web/` sukses (tanpa error type-check)
- [ ] `npx tsc --noEmit` di `mobile/` sukses
- [ ] Environment variables terisi (lihat tabel di atas)
- [ ] Supabase Auth: konfigurasi Site URL & Redirect URLs di Dashboard → Authentication → URL Configuration
- [ ] Edge Functions (`whatsapp-auto-reply`, `meta-ads-sync`) sudah ACTIVE
- [ ] Secrets Edge Functions terisi (META_ACCESS_TOKEN, WA_ACCESS_TOKEN, dll.)
- [ ] Test login: `admin@kliknik.id` / `kliknik123` (akun seed — ganti password di produksi!)

---

## 📝 License

MIT © 2026 KLIKNIK
