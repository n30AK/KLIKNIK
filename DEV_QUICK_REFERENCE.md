# KLIKNIK - Development Quick Reference

## 📋 Checklist Setup

### 1. Database (Supabase)
- [x] Project created: `ebzuancsoygqisgprojr`
- [x] 19 tables created
- [x] RLS policies applied
- [x] Languages seeded (5 languages)
- [x] Excluded regions seeded (6 Papua regions)
- [x] API keys created (client + service role)
- [x] Auth config configured

### 2. Edge Functions
- [x] `whatsapp-auto-reply` - Auto-reply berdasarkan keyword
- [x] `meta-ads-sync` - Sync metrik dari Meta API

### 3. Secrets
- [x] Supabase basic secrets
- [x] Meta Ads secrets (placeholder)
- [x] WhatsApp secrets (placeholder)
- [x] App config secrets

---

## 🚀 Perintah Penting

### Database Queries

**Connect ke database:**
```powershell
# Via Supabase CLI
supabase db connect --project-ref ebzuancsoygqisgprojr
```

**Query data:**
```sql
-- Cek data organizations
SELECT * FROM organizations;

-- Cek data users
SELECT id, email, full_name, role, language FROM users;

-- Cek data campaigns
SELECT c.*, a.name as ad_account_name 
FROM campaigns c 
JOIN ad_accounts a ON c.ad_account_id = a.id;

-- Cek data conversations
SELECT id, customer_phone, customer_name, status, assigned_to, created_at 
FROM conversations 
ORDER BY created_at DESC 
LIMIT 10;

-- Cek data ad_metrics (performa iklan)
SELECT ad_id, date, impressions, clicks, spend, ctr, cpc, whatsapp_clicks 
FROM ad_metrics 
ORDER BY date DESC 
LIMIT 30;

-- Dashboard summary
SELECT 
  COUNT(*) as total_campaigns,
  SUM(budget_daily) as total_daily_budget
FROM campaigns 
WHERE status = 'active';
```

### Edge Functions Testing

**Test WhatsApp Auto-Reply:**
```powershell
$body = @{
  trigger = "harga"
  customer_phone = "+6281234567890"
} | ConvertTo-Json

Invoke-RestMethod -Uri "https://ebzuancsoygqisgprojr.supabase.co/functions/v1/whatsapp-auto-reply" `
  -Method Post `
  -Headers @{
    "Authorization" = "Bearer sb_publishable_rRSN3MAPyvFZV36xJv-S5g_eCPLhsE6"
    "Content-Type" = "application/json"
  } `
  -Body $body
```

**Test Meta Ads Sync:**
```powershell
Invoke-RestMethod -Uri "https://ebzuancsoygqisgprojr.supabase.co/functions/v1/meta-ads-sync" `
  -Method Post `
  -Headers @{
    "Authorization" = "Bearer sb_publishable_rRSN3MAPyvFZV36xJv-S5g_eCPLhsE6"
    "Content-Type" = "application/json"
  }
```

### Web Development

**Install dependencies:**
```powershell
cd web; npm install
```

**Run development server:**
```powershell
cd web; npm run dev
```

**Build for production:**
```powershell
cd web; npm run build
```

### Mobile Development

**Install dependencies:**
```powershell
cd mobile; npm install
```

**Start Expo:**
```powershell
cd mobile; npx expo start
```

**Build for production (Android):**
```powershell
cd mobile; npx expo run:android
```

**Build for production (iOS):**
```powershell
cd mobile; npx expo run:ios
```

---

## 🔧 Troubleshooting

### PowerShell Execution Policy Error
```
File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled
```
**Solusi:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Supabase Connection Error
```
Connection refused / Network error
```
**Solusi:**
- Check internetconnection
- Verify `NEXT_PUBLIC_SUPABASE_URL` di .env
- Cek status project: https://supabase.com/dashboard

### Meta Ads API Error
```
OAuthException / Access Token Error
```
**Solusi:**
- Refresh access token
- Verify `META_ACCESS_TOKEN` di Supabase secrets
- Check permissions: ads_management, pages_read_engagement

### WhatsApp API Error
```
WABusinessAPI error / Phone number not configured
```
**Solusi:**
- Verify phone number terdaftar di WhatsApp Business
- Check `WA_ACCESS_TOKEN` di Supabase secrets
- Test via WhatsApp Cloud API directly

---

## 📊 Monitoring & Debugging

### Cek Log Edge Functions
```powershell
# Via Supabase Dashboard
# Project Settings > Edge Functions > pilih function > View Logs
```

### Cek Performa Database
```sql
-- Cek tabel yang besar
SELECT relname, n_live_tup, last_vacuum, last_analyze 
FROM pg_stat_user_tables 
ORDER BY n_live_tup DESC;

-- Cek slow queries
SELECT query, calls, mean_exec_time, total_exec_time 
FROM pg_stat_statements 
ORDER BY mean_exec_time DESC 
LIMIT 10;
```

### Cek RLS Policies
```sql
-- Lihat semua policies
SELECT schemaname, tablename, policyname, permissive, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public';
```

---

## 📦 Deployment Checklist

### Web (Vercel / Netlify)
- [ ] Push ke GitHub (main branch)
- [ ] Connect Vercel ke repository
- [ ] Setup environment variables di Vercel
- [ ] Configure custom domain (kliknik.app)
- [ ] Enable HTTPS

### Mobile (Expo EAS)
- [ ] Install EAS CLI: `npm install -g eas-cli`
- [ ] Login: `eas login`
- [ ] Init config: `eas build:configure`
- [ ] Build: `eas build --platform android` (or ios)
- [ ] Submit to store

### Supabase
- [ ] Enable Row Level Security (sudah)
- [ ] Configure site URL (sudah)
- [ ] Setup email/SMS providers (optional)
- [ ] Monitor database performance

---

## 🎯 Next Development Priorities

### Priority 1: WhatsApp Integration
1. Connect WhatsApp Business API
2. Setup webhook untuk incoming messages
3. Test auto-reply dengan rules yang dibuat

### Priority 2: Meta Ads Integration
1. Connect Meta Ads account
2. Setup OAuth flow untuk user
3. Test ads sync function

### Priority 3: Web App Development
1. Implement authentication page
2. Build dashboard UI
3. Implement ads management CRUD
4. Build WhatsApp inbox UI

### Priority 4: Mobile App
1. Implement screens untuk 각 fitur
2. Test push notifications
3. Build & submit ke store
