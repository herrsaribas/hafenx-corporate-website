# Production / Domain Kurulumu

## Legal sayfalar (Impressum, Datenschutz, AGB) boş görünüyorsa

### 1. SPA fallback (en sık neden)
Domain’de **doğrudan** veya **yenileyerek** `/impressum`, `/datenschutz`, `/agb` açıldığında sunucu bu yolu bilmiyorsa 404 döner ve sayfa boş görünür.

**Çözüm:** Tüm yolların `index.html` ile sunulması gerekir.

- **Netlify:** `public/_redirects` zaten projede var. Deploy sonrası otomatik uygulanır.
- **Vercel:** `vercel.json` ile rewrite kuralı eklendi. Deploy sonrası otomatik uygulanır.
- **Apache:** Proje köküne `.htaccess` ekleyin:
  ```apache
  <IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteBase /
    RewriteRule ^index\.html$ - [L]
    RewriteCond %{REQUEST_FILENAME} !-f
    RewriteCond %{REQUEST_FILENAME} !-d
    RewriteRule . /index.html [L]
  </IfModule>
  ```
- **Nginx:** Sunucu bloğuna ekleyin:
  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

### 2. Cache
Eski build cache’te kalıyor olabilir. Tarayıcıda **Ctrl+Shift+R** (Mac: **Cmd+Shift+R**) ile hard refresh yapın veya cache’i temizleyin.

### 3. Alt klasörde yayın (örn. domain.com/site/)
`vite.config.ts` içinde `base: '/site/'` yapın, projeyi tekrar build edin ve `dist` içeriğini `/site/` altına koyun.

### 4. Yeniden build
Değişikliklerden sonra mutlaka tekrar build alıp bu `dist` dosyalarını sunucuya atın:
```bash
npm run build
```
Ardından `dist` klasörünün tamamını domain’in köküne (veya ilgili alt dizine) yükleyin.
