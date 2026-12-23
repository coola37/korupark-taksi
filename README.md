# Korupark Taksi — Kurumsal Web Sitesi

Next.js (App Router) + JavaScript ile `Main.dc.html` tasarımının birebir kurumsal karşılığı.

## Başlatma

```bash
npm install
npm run dev
```

Tarayıcıda: [http://localhost:3000](http://localhost:3000)

## Yapı

| Yol | Açıklama |
|-----|----------|
| `data/data.js` | Tüm metin, iletişim, filo ve SEO verileri (statik → sonra dinamik) |
| `components/` | Bölüm bileşenleri (TopBar, Hero, Fleet, formlar…) |
| `app/` | Layout, ana sayfa, sitemap, robots, manifest |
| `app/globals.css` | Marka stilleri |

## SEO

- `metadata` API (title, description, Open Graph, Twitter)
- JSON-LD `TaxiService` şeması
- `/sitemap.xml` ve `/robots.txt`
- Semantik HTML, `lang="tr"`, canonical

## Scriptler

- `npm run dev` — geliştirme sunucusu
- `npm run build` — statik export (`out/`)
- `npm start` — üretim sunucusu (export modunda genelde gerekmez)
