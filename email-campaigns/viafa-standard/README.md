# VIAFA Standart Mailing Şablonu (WIP – nihai görsel onay bekliyor)

    python3 build.py contech-vietnam-2027

- `components/10-header`, `85-viamate`, `90-footer`, `95-unsubscribe`, `00-head` (tasarım sistemi): **ortak**.
- `components/20-80`: fuar bölümleri; metinler `campaigns/<slug>.json` içinden gelir.
- Yeni fuar (SECUREX, WAMPEX …): JSON dosyasını kopyalayın, görselleri `public/mailing/assets/<slug>/` altına koyun, derleyin.
  `fair_logo` boş bırakılırsa fuar logosu gösterilmez.
- Çıktı: `public/mailing/<slug>.html` → https://expoviafair.com/mailing/<slug> (Cloudflare Pages `.html` adresini uzantısız adrese yönlendirir).
- **Standart (kullanıcı kararı, 01.12.2026):** VIAMATE bölümü tüm VIAFA maillerinde imza gibi yer alır; kaldırılmaz, kampanyaya göre değiştirilmez.
- VIAMATE bileşeni yalnızca `[[assets]]` değişkenine bağlıdır. Özellik metni uygulamanın gerçek işlevleriyle sınırlıdır
  (satış fırsatı takibi uygulamada bulunmadığı için yazılmaz).
- Abonelikten çıkış: Mailrelay `{{ unsubscribe_url }}`.
- Gönderim kuralları: `docs/VIAFA-MAILING-STANDARD.md`. Toplu gönderim açık onay gerektirir.
- Renkler: bordo #861630, antrasit #2b2d31, açık zemin #f6f5f3. Yazı tipi Arial.
