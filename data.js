/* SUCCESS GLOW VENTURES: catalogue and contact details.
   Edit this file to change text, categories or contact details.
   Category photos are NOT listed here. Each card looks for images/collages/<id>.jpg
   automatically, so adding a photo only needs a correctly named upload. */
window.SGV = {
  name: "Success Glow Ventures",
  whatsapp: "2347067019699",
  phone: "0706 701 9699",
  facebook: "https://www.facebook.com/profile.php?id=61556378224722",
  email: "lillysuccess469@gmail.com",
  location: "Uyo, Akwa Ibom State, Nigeria",

  nav: [
    ["Home", "index.html", "home"],
    ["Fragrance & Care", "fragrance.html", "fragrance"],
    ["Fashion", "fashion.html", "fashion"],
    ["Household & Hygiene", "household.html", "household"],
    ["More", "more.html", "more"],
    ["About & Contact", "contact.html", "contact"]
  ],

  tiles: [
    { title: "Fragrance & Care", text: "Perfumes, body mists, home scents and body care.", href: "fragrance.html", icon: "fragrance" },
    { title: "Fashion", text: "Sewn by the owner. Ready to wear and made to order.", href: "fashion.html", icon: "fashion" },
    { title: "Household & Hygiene", text: "Cleaning and hygiene products, with bulk supply.", href: "household.html", icon: "household" },
    { title: "More", text: "Money bouquets and digital products.", href: "more.html", icon: "more" }
  ],

  catalogue: {
    fragrance: [
      { cards: [
        { id: "perfumes-sprays", title: "Perfumes & body sprays", items: "Perfumes, body sprays" },
        { id: "body-mists", title: "Body mists", items: "Body mists" },
        { id: "home-scents", title: "Home scents", items: "Air fresheners, reed diffusers, scented candles" },
        { id: "body-care", title: "Body care", items: "Body scrub, shower gel, petroleum jelly" }
      ] }
    ],
    fashion: [
      { heading: "Made to order", cards: [
        { id: "jeans", title: "Jeans", items: "Jacket, baggy jeans, slim-fit jeans, jeans shorts" },
        { id: "polo-wear", title: "Polo wear", items: "Polo shirts, hoodies, jackets, tops, trousers, baggies" },
        { id: "plain-wear", title: "Plain wear", items: "Plain trousers, plain shirts" },
        { id: "ankara", title: "Ankara", items: "Shirts, trousers, custom women's wear" },
        { id: "vintage", title: "Vintage", items: "Shirts, trousers, shorts" },
        { id: "custom-made", title: "Custom-made", items: "Sewn to order. Tell us what you have in mind." }
      ] }
    ],
    household: [
      { cards: [
        { id: "cleaning", title: "Cleaning", items: "Liquid soap, powder detergent, bleach, liquid toilet cleaner" },
        { id: "germicide-antiseptic", title: "Germicide & antiseptic", items: "Germicide, antiseptic" },
        { id: "insecticide", title: "Insecticide", items: "Insecticide" },
        { id: "bulk", title: "Bulk and wholesale", items: "Household products supplied in bulk to companies and other customers",
          button: "Ask for a bulk quote",
          message: "Hello Success Glow Ventures, I'd like a bulk quote for household products." }
      ] }
    ],
    more: [
      { heading: "Gifts", cards: [
        { id: "money-bouquets", title: "Money bouquets", items: "Made to order" }
      ] },
      { heading: "Digital", cards: [
        { id: "e-books", title: "E-books", items: "Downloadable e-books" },
        { id: "guides", title: "Guides", items: "Digital guides" },
        { id: "documents", title: "Documents", items: "Digital documents" }
      ] }
    ]
  }
};
