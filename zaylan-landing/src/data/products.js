// Zaylan catalogue: 24 menu entries, following the supplied menu poster.
// Repeated photos are intentional: the same dessert is listed under different menu families.
// The category is included in the WhatsApp order so the selected menu item is unambiguous.

const item = (id, name, category, categoryLabel, image, price, desc, tone, tags = []) => ({
  id, name, category, categories: [category], categoryLabel, image, price, desc, tone, tags,
  w: 1000, h: 800,
})

export const products = [
  // SALANKATIYA — 5 items
  item('salankatiya-nutella-lotus', 'Nutella Lotus', 'salankatiya', 'Salankatiya', '/products/nutella-lotus.webp', 350, 'Nutella with a Lotus biscuit finish.', '#F0D3A3', ['chocolate']),
  item('salankatiya-nutella-pistachio', 'Nutella Pistachio', 'salankatiya', 'Salankatiya', '/products/nutella-pistachio.webp', 350, 'A rich chocolate and pistachio combination.', '#DDE9BA', ['chocolate', 'pistachio']),
  item('salankatiya-trio', 'Trio', 'salankatiya', 'Salankatiya', '/products/trio.webp', 350, 'Three delicious flavours together.', '#EBCBC6', ['chocolate', 'pistachio']),
  item('salankatiya-nutella', 'Nutella', 'salankatiya', 'Salankatiya', '/products/nutella-cup.webp', 350, 'A classic Nutella dessert.', '#E8C9AE', ['chocolate']),
  item('salankatiya-pistachio-lotus', 'Pistachio Lotus', 'salankatiya', 'Salankatiya', '/products/pistachio-lotus.webp', 350, 'Pistachio with Lotus biscuit.', '#DDE9BA', ['pistachio']),

  // KOUSHARI — 3 items
  item('koushari-nutella-lotus', 'Nutella Lotus', 'koushari', 'Koushari', '/products/nutella-lotus.webp', 350, 'Nutella with a Lotus biscuit finish.', '#F0D3A3', ['chocolate']),
  item('koushari-nutella-pistachio', 'Nutella Pistachio', 'koushari', 'Koushari', '/products/nutella-pistachio.webp', 350, 'A rich chocolate and pistachio combination.', '#DDE9BA', ['chocolate', 'pistachio']),
  item('koushari-trio', 'Trio', 'koushari', 'Koushari', '/products/trio.webp', 350, 'Three delicious flavours together.', '#EBCBC6', ['chocolate', 'pistachio']),

  // LOU'A — 5 items
  item('loua-nutella-lotus', 'Nutella Lotus', 'loua', "Lou'a", '/products/nutella-lotus.webp', 350, 'Nutella with a Lotus biscuit finish.', '#F0D3A3', ['chocolate']),
  item('loua-nutella-pistachio', 'Nutella Pistachio', 'loua', "Lou'a", '/products/nutella-pistachio.webp', 350, 'A rich chocolate and pistachio combination.', '#DDE9BA', ['chocolate', 'pistachio']),
  item('loua-pistachio-lotus', 'Pistachio Lotus', 'loua', "Lou'a", '/products/pistachio-lotus.webp', 350, 'Pistachio with Lotus biscuit.', '#DDE9BA', ['pistachio']),
  item('loua-trio', 'Trio', 'loua', "Lou'a", '/products/trio.webp', 350, 'Three delicious flavours together.', '#EBCBC6', ['chocolate', 'pistachio']),
  item('loua-nutella', 'Nutella', 'loua', "Lou'a", '/products/nutella-cup.webp', 350, 'A classic Nutella dessert.', '#E8C9AE', ['chocolate']),

  // QASHTUTAH — 2 items
  item('qashtutah-pistachio', 'Pistachio', 'qashtutah', 'Qashtutah', '/products/pistachio-menu-crop.webp', 350, 'A pistachio dessert from the Qashtutah selection.', '#DDE9BA', ['pistachio']),
  item('qashtutah-nutella-hazelnut', 'Nutella Hazelnut', 'qashtutah', 'Qashtutah', '/products/nutella-hazelnut.webp', 350, 'Nutella finished with hazelnuts.', '#E8C9AE', ['chocolate']),

  // HEBBA CAKE — 2 items
  item('hebbacake-pistachio-kinder', 'Pistachio Kinder', 'hebbacake', 'Hebba Cake', '/products/pistachio-kinder.webp', 350, 'Pistachio paired with Kinder chocolate.', '#DDE9BA', ['pistachio', 'chocolate']),
  item('hebbacake-pistachio-nutella', 'Pistachio Nutella', 'hebbacake', 'Hebba Cake', '/products/pistachio-nutella.webp', 350, 'A rich pistachio and Nutella pairing.', '#E8C9AE', ['pistachio', 'chocolate']),

  // INDIVIDUAL MENU ITEMS
  item('cheese-bomb-original', 'Original Cheese Bomb', 'cheesebomb', 'Cheese Bomb', '/products/original-cheese-bomb.webp', 290, 'The original Zaylan Cheese Bomb.', '#EBCBC6', ['cheese']),
  item('kabsa-kabsa', 'Kabsa', 'kabsa', 'Kabsa', '/products/kabsa-menu-crop.webp', 350, 'Kabsa dessert from the Zaylan menu.', '#E8C9AE', ['chocolate']),
  item('signature-belgium-bueno', 'Belgium Bueno', 'signature', 'Belgium Bueno', '/products/belgium-bueno.webp', 380, 'Belgian chocolate dessert with a creamy finish.', '#F0D3A3', ['chocolate']),

  // SHAKES — 2 items
  item('shake-kunafa-pistachio', 'Kunafa Pistachio Shake', 'shakes', 'Shake', '/products/kunafa-pistachio-shake.webp', 99, 'A chilled kunafa and pistachio shake.', '#DDE9BA', ['shakes', 'pistachio']),
  item('shake-biscoff', 'Biscoff Shake', 'shakes', 'Shake', '/products/biscoff-shake.webp', 99, 'A creamy shake with Biscoff flavour.', '#F0D3A3', ['shakes']),

  // NEW ARRIVALS — 2 items
  { ...item('new-arrival-royal-pistachio', 'Royal Pistachio', 'newarrivals', 'New Arrival', '/products/royal-pistachio.webp', 350, 'A premium pistachio dessert.', '#DDE9BA', ['pistachio']), badge: 'New arrival' },
  { ...item('new-arrival-lazy-cat', 'Lazy Cat', 'newarrivals', 'New Arrival', '/products/lazy-cat.webp', 300, 'A rich chocolate dessert with a crunchy topping.', '#E8C9AE', ['chocolate']), badge: 'New arrival' },
]

export const filters = [
  { id: 'all', label: 'All 24 items' },
  { id: 'salankatiya', label: 'Salankatiya' },
  { id: 'koushari', label: 'Koushari' },
  { id: 'loua', label: "Lou'a" },
  { id: 'qashtutah', label: 'Qashtutah' },
  { id: 'hebbacake', label: 'Hebba Cake' },
  { id: 'cheesebomb', label: 'Cheese Bomb' },
  { id: 'kabsa', label: 'Kabsa' },
  { id: 'signature', label: 'Belgium Bueno' },
  { id: 'shakes', label: 'Shakes' },
  { id: 'newarrivals', label: 'New Arrivals' },
]

export const galleryExtras = []
export const byId = (id) => products.find((product) => product.id === id)
