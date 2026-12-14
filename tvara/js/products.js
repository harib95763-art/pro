/**
 * TVARA - Luxury Indian Women's Fashion Catalog
 * Bottle Green + Beige aesthetic with high-fidelity editorial imagery
 */

const TVARA_PRODUCTS = [
  // ================= KURTIS =================
  {
    id: 1,
    name: "Aab-o-Gayaad Chanderi Silk Kurti",
    slug: "aab-o-gayaad-chanderi-silk-kurti",
    category: "kurtis",
    categoryName: "Kurtis",
    price: 3499,
    oldPrice: 4999,
    discount: "30% OFF",
    rating: 4.9,
    reviewsCount: 42,
    badge: "Bestseller",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "assets/images/products/prod_chanderi_kurti.jpg",
    hoverImage: "assets/images/categories/kurtis/card_kurtis.jpg",
    gallery: [
      "assets/images/products/prod_chanderi_kurti.jpg",
      "assets/images/categories/kurtis/card_kurtis.jpg",
      "assets/images/about/about_brand_story.jpg",
      "assets/images/backgrounds/abstract_silk_bg.jpg"
    ],
    description: "Imbued with the poetic stillness of ancient riverbeds, the Aab-o-Gayaad kurti is hand-loomed in pure Chanderi silk with delicate champagne zari buti motifs and hand-cut mother-of-pearl button detailing down the front placket.",
    fabric: "100% Handloom Chanderi Silk with pure cotton mulmul lining. Woven in Madhya Pradesh by master weavers.",
    care: "Dry clean only. Store wrapped in pure unbleached muslin with natural cedar balls.",
    delivery: "Dispatch in 2-3 business days. Free domestic courier on orders above ₹2,999.",
    isNew: true,
    isFeatured: true
  },
  {
    id: 2,
    name: "Mehrunissa Emerald Velvet Festive Kurti",
    slug: "mehrunissa-emerald-velvet-festive-kurti",
    category: "kurtis",
    categoryName: "Kurtis",
    price: 4899,
    oldPrice: 6200,
    discount: "21% OFF",
    rating: 4.8,
    reviewsCount: 28,
    badge: "Artisanal Heritage",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Micro-velvet in deep royal forest green with tonal Dabka embroidery and delicate Pitta work adorning the keyhole neckline and sleeve cuffs.",
    fabric: "Silk-blend micro-velvet with soft santoon lining. Hand-embroidered with tilla thread.",
    care: "Strictly dry clean. Do not iron directly on velvet pile.",
    delivery: "Dispatch in 3-4 business days. Insured courier.",
    isNew: false,
    isFeatured: true
  },
  {
    id: 3,
    name: "Noor-e-Bahar Ivory Chikankari Tunic",
    slug: "noor-e-bahar-ivory-chikankari-tunic",
    category: "kurtis",
    categoryName: "Kurtis",
    price: 2999,
    oldPrice: 3899,
    discount: "23% OFF",
    rating: 4.7,
    reviewsCount: 35,
    badge: "Hand Embroidered",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "An homage to the Awadh heritage, handcrafted in Lucknow using 32 intricate Chikankari stitches on gossamer muslin cotton with translucent gota accents.",
    fabric: "100% Certified Organic Mulmul Cotton with hand-embroidered shadow and murri stitches.",
    care: "Gentle cold hand wash with mild botanical soap or dry clean. Shade dry.",
    delivery: "Dispatch in 2 business days.",
    isNew: true,
    isFeatured: false
  },
  {
    id: 4,
    name: "Zeenat Bottle Green Angrakha Kurti",
    slug: "zeenat-bottle-green-angrakha-kurti",
    category: "kurtis",
    categoryName: "Kurtis",
    price: 3899,
    oldPrice: 4800,
    discount: "19% OFF",
    rating: 4.9,
    reviewsCount: 19,
    badge: "Exclusive",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Asymmetrical overlap Angrakha silhouette fastened with handmade braided silk tassels, accented by fine marodi border embroidery.",
    fabric: "Pure Tussar Silk with soft cotton lining.",
    care: "Dry clean only.",
    delivery: "Dispatch in 3 business days.",
    isNew: false,
    isFeatured: false
  },

  // ================= CO-ORD SETS =================
  {
    id: 5,
    name: "Kashish Raw Silk Peplum Co-ord Set",
    slug: "kashish-raw-silk-peplum-coord-set",
    category: "coord",
    categoryName: "Co-ord Sets",
    price: 5499,
    oldPrice: 6999,
    discount: "21% OFF",
    rating: 5.0,
    reviewsCount: 31,
    badge: "Trending",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "assets/images/categories/coord-sets/card_coord.jpg",
    hoverImage: "assets/images/categories/coord-sets/coord_cat_banner.jpg",
    gallery: [
      "assets/images/categories/coord-sets/card_coord.jpg",
      "assets/images/categories/coord-sets/coord_cat_banner.jpg",
      "assets/images/backgrounds/abstract_silk_bg.jpg"
    ],
    description: "A masterclass in modern sartorial tailoring. Structured raw silk peplum tunic paired with tapered cigarette trousers, finished with champagne gold piping and hidden pocket detailing.",
    fabric: "Cruelty-free Raw Ahimsa Silk with structured interlining. Straight-cut trousers with concealed zip.",
    care: "Professional dry clean only. Store flat.",
    delivery: "Dispatch in 3-4 business days.",
    isNew: true,
    isFeatured: true
  },
  {
    id: 6,
    name: "Gulzar Printed Modal Silk Lounge Set",
    slug: "gulzar-printed-modal-silk-lounge-set",
    category: "coord",
    categoryName: "Co-ord Sets",
    price: 3999,
    oldPrice: 4899,
    discount: "18% OFF",
    rating: 4.8,
    reviewsCount: 17,
    badge: "Everyday Luxury",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Fluid modal satin draped into a relaxed mandarin collar shirt and wide-leg palazzo trousers featuring Mughal botanical motifs inspired by Rajasthan frescoes.",
    fabric: "High-density Modal Silk Satin with organic dye digital printing.",
    care: "Gentle machine wash inside out in laundry bag or hand wash.",
    delivery: "Dispatch in 2 business days.",
    isNew: false,
    isFeatured: false
  },
  {
    id: 7,
    name: "Daria Draped Emerald Cape Co-ord",
    slug: "daria-draped-emerald-cape-coord",
    category: "coord",
    categoryName: "Co-ord Sets",
    price: 6899,
    oldPrice: 8500,
    discount: "19% OFF",
    rating: 4.9,
    reviewsCount: 22,
    badge: "Couture Edition",
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Three-piece architectural set comprising an embroidered bustier crop top, high-waisted pleated dhoti trousers, and a sweeping floor-length sheer organza cape.",
    fabric: "Pure Silk Crepe paired with hand-cut Korean Organza.",
    care: "Dry clean only. Steam with low temperature.",
    delivery: "Made to order. Dispatched within 5 business days.",
    isNew: true,
    isFeatured: true
  },
  {
    id: 8,
    name: "Sunehri Khadi Silk Kurta-Trouser Co-ord",
    slug: "sunehri-khadi-silk-kurta-trouser-coord",
    category: "coord",
    categoryName: "Co-ord Sets",
    price: 4499,
    oldPrice: 5299,
    discount: "15% OFF",
    rating: 4.7,
    reviewsCount: 14,
    badge: "Sustainable",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Relaxed minimalist silhouette cut in hand-spun Bengal khadi silk with delicate running kantha stitches along the seams in brushed gold thread.",
    fabric: "Hand-spun Bengal Khadi Silk with natural herbal wash.",
    care: "Dry clean recommended for first two washes.",
    delivery: "Dispatch in 2-3 business days.",
    isNew: false,
    isFeatured: false
  },

  // ================= SALWARS =================
  {
    id: 9,
    name: "Riyasat Bottle Green Patiala Suit",
    slug: "riyasat-bottle-green-patiala-suit",
    category: "salwars",
    categoryName: "Salwars",
    price: 5899,
    oldPrice: 7499,
    discount: "21% OFF",
    rating: 4.9,
    reviewsCount: 39,
    badge: "Bestseller",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "assets/images/categories/salwars/card_salwars.jpg",
    hoverImage: "assets/images/categories/salwars/salwars_cat_banner.jpg",
    gallery: [
      "assets/images/categories/salwars/card_salwars.jpg",
      "assets/images/categories/salwars/salwars_cat_banner.jpg",
      "assets/images/backgrounds/abstract_silk_bg.jpg"
    ],
    description: "Classic royal Punjabi craftsmanship reimagined for high-fashion evenings. Features a tailored bottle green short kurti with heavy antique Marodi needlework, generous multi-pleated Patiala salwar, and an embroidered net dupatta.",
    fabric: "Pure Upada Silk Kurti and Salwar with a gossamer organza dupatta lined with scalloped gold lace.",
    care: "Strictly dry clean only.",
    delivery: "Dispatch in 3-4 business days.",
    isNew: true,
    isFeatured: true
  },
  {
    id: 10,
    name: "Aiman Pakistani Straight Salwar Suit",
    slug: "aiman-pakistani-straight-salwar-suit",
    category: "salwars",
    categoryName: "Salwars",
    price: 4999,
    oldPrice: 5999,
    discount: "16% OFF",
    rating: 4.8,
    reviewsCount: 26,
    badge: "Editorial Pick",
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Elongated Pakistani silhouette kurti featuring intricate threadwork along the neckline, paired with tailored straight cigarette pants and a hand-dyed ombre chiffon dupatta.",
    fabric: "Georgette with micro-cotton lining and Japanese pearl embellishments.",
    care: "Dry clean only.",
    delivery: "Dispatch in 2-3 business days.",
    isNew: false,
    isFeatured: false
  },
  {
    id: 11,
    name: "Chandrika Ivory Brocade Salwar Set",
    slug: "chandrika-ivory-brocade-salwar-set",
    category: "salwars",
    categoryName: "Salwars",
    price: 6499,
    oldPrice: 7999,
    discount: "18% OFF",
    rating: 5.0,
    reviewsCount: 15,
    badge: "Heritage Loom",
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Handwoven in Varanasi on heritage jacquard pit looms, this set marries creamy raw silk with real silver-dipped gilded brocade weft threads.",
    fabric: "Pure Banarasi Katan Silk with hand-loomed gold zari.",
    care: "Dry clean only. Roll in muslin to prevent zari tarnish.",
    delivery: "Dispatch in 4 business days.",
    isNew: true,
    isFeatured: true
  },
  {
    id: 12,
    name: "Afreen Mulmul Gharara Salwar Suit",
    slug: "afreen-mulmul-gharara-salwar-suit",
    category: "salwars",
    categoryName: "Salwars",
    price: 4599,
    oldPrice: 5500,
    discount: "16% OFF",
    rating: 4.6,
    reviewsCount: 20,
    badge: "Comfort Luxury",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1605289982774-9a6fef564df8?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1518049362265-d5b2a6467637?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Flared two-tier gathered gharara trousers paired with a knee-length kurti, rendered in feather-light hand-block printed cotton silk with fine gota patti ribbons.",
    fabric: "Kota Doria cotton silk with hand-stamped wooden block motifs.",
    care: "Gentle cold hand wash or dry clean.",
    delivery: "Dispatch in 2 business days.",
    isNew: false,
    isFeatured: false
  },

  // ================= ANARKALIS =================
  {
    id: 13,
    name: "The Noor Bottle Green Anarkali Set",
    slug: "the-noor-bottle-green-anarkali-set",
    category: "anarkalis",
    categoryName: "Anarkalis",
    price: 8999,
    oldPrice: 11999,
    discount: "25% OFF",
    rating: 5.0,
    reviewsCount: 54,
    badge: "Flagship Couture",
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "assets/images/categories/anarkalis/card_anarkalis.jpg",
    hoverImage: "assets/images/categories/anarkalis/anarkalis_banner.jpg",
    gallery: [
      "assets/images/categories/anarkalis/card_anarkalis.jpg",
      "assets/images/categories/anarkalis/anarkalis_banner.jpg",
      "assets/images/backgrounds/abstract_silk_bg.jpg"
    ],
    description: "The signature statement of the TVARA House. Thirty-two flared kalis of rich royal bottle green mulberry silk create a breathtaking 6-meter flare. Embellished with meticulous Zardozi bullion wire, kundan stones, and sequins along the sweetheart yoke and hemline.",
    fabric: "100% Pure Mulberry Silk with can-can layering and butter-crepe lining. Paired with churidar and heavy Zardozi organza veil.",
    care: "Strictly specialist dry clean only. Preserve in heritage garment bag.",
    delivery: "Complimentary white-glove express dispatch in 3-5 business days.",
    isNew: true,
    isFeatured: true
  },
  {
    id: 14,
    name: "Mumtaz Ivory Bridal Anarkali Gown",
    slug: "mumtaz-ivory-bridal-anarkali-gown",
    category: "anarkalis",
    categoryName: "Anarkalis",
    price: 9899,
    oldPrice: 12500,
    discount: "20% OFF",
    rating: 4.9,
    reviewsCount: 38,
    badge: "Masterpiece",
    sizes: ["XS", "S", "M", "L"],
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Pristine warm ivory georgette sculpted into a floor-sweeping ceremonial gown with antique brushed gold resham work and seed pearl fringes.",
    fabric: "Viscose georgette with hand-worked resham and badla embroidery. Voluminous double-lining.",
    care: "Dry clean only.",
    delivery: "Dispatch in 4 business days.",
    isNew: false,
    isFeatured: true
  },
  {
    id: 15,
    name: "Shehnai Banarasi Brocade Anarkali",
    slug: "shehnai-banarasi-brocade-anarkali",
    category: "anarkalis",
    categoryName: "Anarkalis",
    price: 7499,
    oldPrice: 9200,
    discount: "18% OFF",
    rating: 4.8,
    reviewsCount: 29,
    badge: "Royal Heirloom",
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1610030469668-93510cb07659?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1610030469668-93510cb07659?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Deep forest green woven with antique gold flora shikargah motifs on a Banarasi handloom. Features a structured sweetheart bodice and flowy hemline.",
    fabric: "Pure Banarasi Silk with woven gold zari work.",
    care: "Dry clean only.",
    delivery: "Dispatch in 3-4 business days.",
    isNew: true,
    isFeatured: false
  },
  {
    id: 16,
    name: "Subah Flared Georgette Anarkali Suit",
    slug: "subah-flared-georgette-anarkali-suit",
    category: "anarkalis",
    categoryName: "Anarkalis",
    price: 5299,
    oldPrice: 6500,
    discount: "18% OFF",
    rating: 4.7,
    reviewsCount: 21,
    badge: "Modern Festive",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1605289982774-9a6fef564df8?q=80&w=1000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop"
    ],
    description: "Everyday luxury anarkali cut from lightweight airy georgette, accented with subtle sequins and paired with matching straight pants and a tonal floral dupatta.",
    fabric: "Breathable faux-georgette with lightweight cotton lining.",
    care: "Gentle machine wash inside out or hand wash.",
    delivery: "Dispatch in 2 business days.",
    isNew: false,
    isFeatured: false
  }
];

// Helper functions for catalog queries
function getAllProducts() {
  return TVARA_PRODUCTS;
}

function getProductById(id) {
  return TVARA_PRODUCTS.find(p => p.id === parseInt(id, 10));
}

function getProductsByCategory(category) {
  if (!category || category === 'all') return TVARA_PRODUCTS;
  return TVARA_PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

function getFeaturedProducts() {
  return TVARA_PRODUCTS.filter(p => p.isFeatured);
}

function getNewArrivals() {
  return TVARA_PRODUCTS.filter(p => p.isNew);
}

function searchProducts(query) {
  if (!query) return [];
  const q = query.toLowerCase().trim();
  return TVARA_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.categoryName.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.fabric.toLowerCase().includes(q)
  );
}

function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

/**
 * Local image fallbacks.
 * Several products load their photos from Unsplash. If a remote photo fails to
 * load (offline, blocked, slow network), the matching local copy in
 * assets/images/products/ is shown instead. Matched by Unsplash photo id.
 */
const TVARA_IMAGE_FALLBACKS = {
  "photo-1583391733956": "assets/images/products/mehrunissa-emerald-velvet-festive-kurti.jpg", // dupatta (Mehrunissa, Shehnai)
  "photo-1617627143750": "assets/images/products/noor-e-bahar-ivory-chikankari-tunic.jpg",
  "photo-1572804013309": "assets/images/products/zeenat-bottle-green-angrakha-kurti.jpg",
  "photo-1509631179647": "assets/images/products/daria-draped-emerald-cape-co-ord.jpg",
  "photo-1596755094514": "assets/images/products/chandrika-ivory-brocade-salwar-set.jpg",
  "photo-1515886657613": "assets/images/products/mumtaz-ivory-bridal-anarkali-gown.jpg"
};

document.addEventListener('error', function (e) {
  const img = e.target;
  if (!img || img.tagName !== 'IMG' || img.dataset.fallbackApplied) return;
  const src = img.getAttribute('src') || '';
  const key = Object.keys(TVARA_IMAGE_FALLBACKS).find(function (id) { return src.indexOf(id) !== -1; });
  if (key) {
    img.dataset.fallbackApplied = '1';
    img.src = TVARA_IMAGE_FALLBACKS[key];
  }
}, true);
