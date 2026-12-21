# KLIKNIK Database Schema

**PostgreSQL** — Project Supabase: `ebzuancsoygqisgprojr`

---

## Tabel Inti

### `organizations`
Multi-tenant: setiap organisasi = satu bisnis / pengguna aplikasi.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | ID organisasi |
| `name` | VARCHAR(255) | Nama organisasi |
| `slug` | VARCHAR(100) UNIQUE | Slug URL |
| `owner_id` | UUID | ID pengguna pemilik |
| `currency` | VARCHAR(10) | Mata uang (default: IDR) |
| `timezone` | VARCHAR(50) | Zona waktu (default: Asia/Jakarta) |
| `status` | VARCHAR(20) | active / suspended / deleted |
| `settings` | JSONB | Pengaturan organisasi |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### `users`
Pengguna aplikasi dengan role-based access.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `email` | VARCHAR(255) UNIQUE | Email login |
| `password_hash` | VARCHAR(255) | |
| `full_name` | VARCHAR(255) | |
| `role` | VARCHAR(20) | admin, member, viewer |
| `language` | VARCHAR(10) | id, en, ja, ko, zh |
| `phone` | VARCHAR(30) | |
| `avatar_url` | TEXT | |
| `last_login` | TIMESTAMPTZ | |
| `status` | VARCHAR(20) | active, inactive |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

---

## Meta Ads

### `ad_accounts`
Akun Meta Ads yang terhubung.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `external_id` | VARCHAR(100) UNIQUE | Meta Ads Account ID |
| `name` | VARCHAR(255) | |
| `currency` | VARCHAR(10) | |
| `timezone` | VARCHAR(50) | |
| `status` | VARCHAR(20) | connected, disconnected |
| `access_token` | TEXT | (encrypted) |
| `refresh_token` | TEXT | |
| `token_expires_at` | TIMESTAMPTZ | |
| `created_at` | TIMESTAMPTZ | |

### `campaigns`
Kampanye iklan.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `ad_account_id` | UUID → ad_accounts | |
| `external_id` | VARCHAR(100) UNIQUE | Meta Campaign ID |
| `name` | VARCHAR(255) | |
| `objective` | VARCHAR(50) | LINK_CLICKS, SALES, dll |
| `status` | VARCHAR(20) | active, paused, deleted |
| `budget_daily` | DECIMAL(12,2) | |
| `budget_lifetime` | DECIMAL(12,2) | |
| `start_date` | DATE | |
| `end_date` | DATE | |
| `optimization_goal` | VARCHAR(50) | |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### `ad_sets`
Ad set dengan targeting.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `campaign_id` | UUID → campaigns | |
| `external_id` | VARCHAR(100) UNIQUE | |
| `name` | VARCHAR(255) | |
| `status` | VARCHAR(20) | |
| `budget_daily` | DECIMAL(12,2) | |
| `targeting` | JSONB | Demographics, interests, geo |
| `excluded_locations` | JSONB | Daerah excluded |
| `placements` | JSONB | facebook, instagram, audiences_network |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### `ads`
Kreatif iklan.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `ad_set_id` | UUID → ad_sets | |
| `external_id` | VARCHAR(100) UNIQUE | |
| `name` | VARCHAR(255) | |
| `creative_type` | VARCHAR(20) | IMAGE, VIDEO, CAROUSEL |
| `ad_body` | TEXT | Teks iklan |
| `call_to_action` | VARCHAR(50) | |
| `image_url` | TEXT | |
| `video_url` | TEXT | |
| `destination_type` | VARCHAR(20) | AD_SHOP, WEBSITE, WHATSAPP |
| `destination_url` | TEXT | |
| `whatsapp_number` | VARCHAR(30) | Nomor WA tujuan |
| `status` | VARCHAR(20) | |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### `ad_metrics`
Metrik harian per iklan.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `ad_id` | UUID → ads | |
| `date` | DATE | |
| `impressions` | BIGINT | |
| `clicks` | BIGINT | |
| `spend` | DECIMAL(12,2) | |
| `ctr` | DECIMAL(5,4) | |
| `cpc` | DECIMAL(10,2) | |
| `unique_clicks` | BIGINT | |
| `whatsapp_clicks` | BIGINT | Klik ke WA |
| `created_at` | TIMESTAMPTZ | |

---

## WhatsApp Business

### `wa_agents`
Agent WA yang terhubung.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `wa_business_account_id` | VARCHAR(100) UNIQUE | |
| `phone_number` | VARCHAR(30) UNIQUE | |
| `display_name` | VARCHAR(100) | |
| `access_token` | TEXT | (encrypted) |
| `api_version` | VARCHAR(20) | Default: v18.0 |
| `is_opted_in` | BOOLEAN | |
| `status` | VARCHAR(20) | inactive, active |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### `wa_templates`
Template pesan WA.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `wa_agent_id` | UUID → wa_agents | |
| `name` | VARCHAR(100) | |
| `language_code` | VARCHAR(10) | |
| `category` | VARCHAR(30) | MARKETING, UTILITY |
| `body` | TEXT | |
| `buttons` | JSONB | |
| `status` | VARCHAR(20) | approved, pending |
| `approved_at` | TIMESTAMPTZ | |
| `created_at` | TIMESTAMPTZ | |

### `conversations`
Percakapan dengan customer.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `wa_agent_id` | UUID → wa_agents | |
| `customer_phone` | VARCHAR(30) | |
| `customer_name` | VARCHAR(255) | |
| `ad_id` | UUID → ads | Sumber iklan |
| `ad_click_source` | VARCHAR(50) | |
| `inbound` | BOOLEAN | |
| `status` | VARCHAR(20) | new, active, closed, lost |
| `assigned_to` | UUID → users | |
| `last_message` | JSONB | |
| `last_message_at` | TIMESTAMPTZ | |
| `closed_at` | TIMESTAMPTZ | |
| `order_id` | UUID | Order terkait |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### `messages`
Riwayat pesan.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `conversation_id` | UUID → conversations | |
| `sender_type` | VARCHAR(20) | customer, agent, auto_reply |
| `sender_phone` | VARCHAR(30) | |
| `content` | TEXT | |
| `message_type` | VARCHAR(20) | text, image, template |
| `template_id` | UUID → wa_templates | |
| `sent_at` | TIMESTAMPTZ | |
| `status` | VARCHAR(20) | sent, delivered, read |
| `created_at` | TIMESTAMPTZ | |

### `auto_reply_rules`
Aturan balasan otomatis.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `trigger_keywords` | JSONB | Array kata kunci |
| `reply_template_id` | UUID → wa_templates | |
| `quick_reply_options` | JSONB | Opsi balasan cepat |
| `is_active` | BOOLEAN | |
| `priority` | INT | |
| `created_at` | TIMESTAMPTZ | |

---

## Produk & Order

### `products`
Produk yang dijual.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `name` | VARCHAR(255) | |
| `description` | TEXT | |
| `category` | VARCHAR(100) | |
| `sku` | VARCHAR(100) | |
| `cost_price` | DECIMAL(12,2) | Harga beli |
| `selling_price` | DECIMAL(12,2) | Harga jual |
| `margin_percentage` | DECIMAL(5,2) | Generated (auto) |
| `stock_quantity` | INT | |
| `supplier_name` | VARCHAR(255) | |
| `supplier_url` | TEXT | |
| `image_url` | TEXT | |
| `weight_grams` | INT | |
| `is_active` | BOOLEAN | |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### `product_sources`
Sumber produk dari marketplace.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `product_id` | UUID → products | |
| `source_name` | VARCHAR(255) | Shopee, Tokopedia, dll |
| `source_url` | TEXT | |
| `price` | DECIMAL(12,2) | |
| `last_checked` | TIMESTAMPTZ | |
| `in_stock` | BOOLEAN | |
| `created_at` | TIMESTAMPTZ | |

### `orders`
Order yang berhasil ditutup.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `conversation_id` | UUID → conversations | |
| `customer_phone` | VARCHAR(30) | |
| `customer_name` | VARCHAR(255) | |
| `product_id` | UUID → products | |
| `product_name` | VARCHAR(255) | |
| `quantity` | INT | |
| `unit_price` | DECIMAL(12,2) | |
| `total_amount` | DECIMAL(12,2) | |
| `payment_status` | VARCHAR(20) | pending, paid, failed |
| `shipping_status` | VARCHAR(20) | not_sent, shipped |
| `shipping_address` | TEXT | |
| `notes` | TEXT | |
| `closed_by` | UUID → users | |
| `closed_at` | TIMESTAMPTZ | |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

---

## Konfigurasi & Analitik

### `dashboard_snapshots`
Snapshot harian performa.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `snapshot_date` | DATE | |
| `total_spend` | DECIMAL(12,2) | |
| `total_clicks` | BIGINT | |
| `total_wa_conversations` | INT | |
| `total_orders` | INT | |
| `total_revenue` | DECIMAL(12,2) | |
| `conversion_rate` | DECIMAL(5,4) | klik → order |
| `chat_to_order_rate` | DECIMAL(5,4) | chat → order |
| `created_at` | TIMESTAMPTZ | |

### `excluded_regions`
Daerah yang dikecualikan dari ads.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `country` | VARCHAR(100) | Default: Indonesia |
| `province` | VARCHAR(255) | Papua, Papua Barat, dll |
| `reason` | VARCHAR(255) | |
| `is_excluded` | BOOLEAN | |
| `created_at` | TIMESTAMPTZ | |

### `languages`
Bahasa yang didukung.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `code` | VARCHAR(10) PK | id, en, ja, ko, zh |
| `name` | VARCHAR(50) | |
| `is_active` | BOOLEAN | |

### `app_settings`
Pengaturan per organisasi.

| Kolom | Tipe | Keterangan |
|-------|------|-----------|
| `id` | UUID PK | |
| `organization_id` | UUID → organizations | |
| `setting_key` | VARCHAR(100) | |
| `setting_value` | TEXT | |
| `setting_type` | VARCHAR(20) | text, number, boolean, json |
| UNIQUE(organization_id, setting_key) | | |

---

## RLS Policies

Semua tabel memiliki RLS Policy multi-tenant:

**Pola yang sama untuk semua tabel:**
- `SELECT`: data bisa diakses jika `organization_id` sesuai dengan organization user yang login
- `INSERT`: bisa insert jika organization_id sesuai
- `UPDATE`: bisa update jika data milik user

**Exception:** `ad_metrics` hanya SELECT (tidak bisa insert manual — diisi oleh system).

## Auto-Trigger `updated_at`

Function `trigger_set_updated_at()` dibuat otomatis untuk semua tabel yang memiliki kolom `updated_at`.
