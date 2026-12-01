# Success Glow Ventures

Website for **Success Glow Ventures**, a brand in Uyo, Akwa Ibom State, Nigeria that makes fragrance, fashion and household and hygiene products. Delivers worldwide.

Live site: https://successglowstore.github.io

Promise: **Quality you can trust.**

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `fragrance.html` | Fragrance & Care |
| `fashion.html` | Fashion (small ready-to-wear dresses section, then made-to-order categories) |
| `household.html` | Household & Hygiene |
| `more.html` | More (gifts and digital products) |
| `contact.html` | About & Contact |

## How the site is built

The pages are templates. Products, categories, contact details and the menu live in **`data.js`**. The ready-to-wear dresses live in **`ready.js`**. **`app.js`** builds the header, footer and cards from those two files, and `style.css` holds the colors and layout.

## Adding photos (easy)

Category photos need **no code change**. Upload a photo with the exact file name listed in `images/collages/README.md` and it appears on the right card. Owner photos work the same way (`images/owner/README.md`). Dress photos are uploaded to `images/ready/` and added as one line in `ready.js` (`images/ready/README.md`).

Photo rules: lowercase, no spaces, `.jpg`, square, under about 200KB.

## Ordering

There is no cart and no payment. Every card shows "Ask for price" and a button that opens WhatsApp with the product name already typed in. The owner replies with price and details.

## WhatsApp link preview

Shared links use `og-image.png` (the SGV monogram, 1200 x 630) and the brand description in each page's `<meta>` tags. WhatsApp remembers old previews, so a changed preview can take a while to appear.

## Brand rules

- Colors: cream `#F6F1E9`, charcoal `#2B2B2B`, champagne gold `#C8A96A` (accents only, never text on cream), sand `#E9E0D0`
- Fonts: Cormorant Garamond (large headings only), Inter (body)
- Style: quiet luxury, lots of white space, say "fair prices", never "cheap"
- Images: AI for backgrounds and mood only. Product photos come from the owner.
- No NAFDAC or health claims until the owner confirms registration numbers.

## Still needed from the owner

- Real product photos (collages first), dress photos, owner photos
- NAFDAC numbers when available
- Price list (optional for now)

## Contact

- WhatsApp: https://wa.me/2347067019699
- Facebook: https://www.facebook.com/profile.php?id=61556378224722
- Email: lillysuccess469@gmail.com

Built by King Joshua with Claude. Portfolio project.
