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

## 🛡️ Keamanan

- **Row Level Security (RLS)** aktif untuk semua tabel
- Multi-tenant: data hanya bisa diakses oleh organisasi yang beranggota
- JWT-based authentication via Supabase Auth
- Service role key hanya untuk server-side

---

## 📝 License

MIT © 2026 KLIKNIK
