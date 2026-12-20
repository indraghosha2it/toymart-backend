const ActionFigureHomepage = require('../models/ActionFigureHomepage');
const Product = require('../models/Product');

const SINGLETON = 'action-figure-homepage';

// Default "Why Shop" cards — used when DB has none so the section is never empty
const DEFAULT_WHY_CARDS = [
  { icon: '🛡️', title: 'Authentic Figures', description: '100% original anime collectibles', order: 0 },
  { icon: '🚚', title: 'Fast Delivery', description: 'Nationwide shipping across Bangladesh', order: 1 },
  { icon: '🎁', title: 'Secure Packaging', description: 'Double-boxed with protective foam', order: 2 },
  { icon: '⭐', title: 'Trusted by Collectors', description: 'Thousands of happy anime fans', order: 3 },
];

// ------------------------------------------------------------
// Ensure the singleton document exists
// ------------------------------------------------------------
async function getOrCreateDoc() {
  let doc = await ActionFigureHomepage.findOne({ singleton: SINGLETON });
  if (!doc) {
    doc = await ActionFigureHomepage.create({
      singleton: SINGLETON,
      whyShop: {
        enabled: true,
        title: 'Why Shop With Toy Mart?',
        cards: DEFAULT_WHY_CARDS,
      },
    });
  }
  // If existing doc has empty why cards, backfill defaults so UI is never empty
  if (!doc.whyShop?.cards?.length) {
    doc.whyShop = doc.whyShop || {};
    doc.whyShop.enabled = doc.whyShop.enabled !== false;
    doc.whyShop.title = doc.whyShop.title || 'Why Shop With Toy Mart?';
    doc.whyShop.cards = DEFAULT_WHY_CARDS;
    await doc.save();
  }
  return doc;
}

// ------------------------------------------------------------
// Hydrate product refs — merge cached + live DB values.
// Always returns productName (falls back to cached value or an
// id-based label) so admin/public never show "Unknown Product".
// ------------------------------------------------------------
async function hydrateProducts(refs = []) {
  const ids = refs.map((r) => r.productId).filter(Boolean);
  if (!ids.length) return [];

  const products = await Product.find({ _id: { $in: ids } })
    .select(
      'productName slug regularPrice discountPrice images skuCode brand stockQuantity hasVariants variantTypes isActive rating reviewStats category animeCategory'
    )
    .lean();
  const byId = new Map(products.map((p) => [String(p._id), p]));

  return refs
    .map((r, idx) => {
      const p = byId.get(String(r.productId));
      const fallbackName =
        p?.productName ||
        r.productName ||
        `Product ${String(r.productId || '').slice(-6)}`;

      return {
        productId: String(r.productId),
        productName: fallbackName,
        slug: p?.slug || '',
        regularPrice: p?.regularPrice ?? 0,
        discountPrice: p?.discountPrice ?? 0,
        image: p?.images?.[0]?.url || r.image || '',
        skuCode: p?.skuCode || r.skuCode || '',
        brand: p?.brand || r.brand || '',
        stockQuantity: p?.stockQuantity ?? 0,
        hasVariants: !!p?.hasVariants,
        variantTypes: p?.variantTypes || [],
        rating: p?.rating || 0,
        reviewStats: p?.reviewStats || { totalReviews: 0, averageRating: 0 },
        animeCategory: p?.animeCategory || null,
        categoryName: p?.category?.name || '',
        isActive: p ? p.isActive !== false : true,
        displayOrder: r.displayOrder ?? idx,
      };
    })
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}

// ------------------------------------------------------------
// Save helpers — always persist cached display fields alongside ID
// ------------------------------------------------------------
function mapProductRefs(list = []) {
  return list
    .map((p, i) => ({
      productId: p.productId,
      displayOrder: p.displayOrder ?? i,
      productName: p.productName || '',
      skuCode: p.skuCode || '',
      brand: p.brand || '',
      image: p.image || '',
    }))
    .filter((p) => p.productId);
}

// ------------------------------------------------------------
// GET — admin (hydrated so old rows still show names)
// ------------------------------------------------------------
exports.getAdminHomepage = async (req, res) => {
  try {
    const doc = await getOrCreateDoc();

    const [trendingP, justArrivedP] = await Promise.all([
      hydrateProducts(doc.trending?.products || []),
      hydrateProducts(doc.justArrived?.products || []),
    ]);

    const customP = await Promise.all(
      (doc.customSections || [])
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((s) => hydrateProducts(s.products || []))
    );

    const base = doc.toObject();

    const data = {
      ...base,
      trending: {
        ...(base.trending || {}),
        products: trendingP,
      },
      justArrived: {
        ...(base.justArrived || {}),
        products: justArrivedP,
      },
      customSections: (base.customSections || [])
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((s, i) => ({
          ...s,
          products: customP[i] || [],
        })),
    };

    res.json({ success: true, data });
  } catch (err) {
    console.error('getAdminHomepage error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------------------------------------------------
// PUT — admin (save everything + cached product fields)
// ------------------------------------------------------------
exports.updateHomepage = async (req, res) => {
  try {
    const body = req.body || {};
    const doc = await getOrCreateDoc();

    if (Array.isArray(body.sectionOrder)) doc.sectionOrder = body.sectionOrder;

    if (body.hero) {
      doc.hero = {
        enabled: body.hero.enabled !== false,
        mediaUrl: body.hero.mediaUrl || '',
        mediaType: body.hero.mediaType === 'video' ? 'video' : 'image',
        tagline: body.hero.tagline || '',
        title: body.hero.title || '',
        titleHighlight: body.hero.titleHighlight || '',
        description: body.hero.description || '',
        text: body.hero.text || '',
        buttonLabel: body.hero.buttonLabel || '',
        buttonLink: body.hero.buttonLink || '',
      };
    }

    if (body.animeUniverse) {
      doc.animeUniverse = {
        enabled: body.animeUniverse.enabled !== false,
        title: body.animeUniverse.title || 'Shop by Anime Universe',
      };
    }

    if (body.trending) {
      doc.trending = {
        enabled: body.trending.enabled !== false,
        title: body.trending.title || 'Trending Figures',
        description: body.trending.description || '',
        products: mapProductRefs(body.trending.products || []),
      };
    }

    if (body.collectionBanners) {
      doc.collectionBanners = {
        enabled: body.collectionBanners.enabled !== false,
        banners: (body.collectionBanners.banners || []).map((b, i) => ({
          id: b.id || `banner_${i}_${Date.now()}`,
          mediaUrl: b.mediaUrl || '',
          tagline: b.tagline || '',
          title: b.title || '',
          titleHighlight: b.titleHighlight || '',
          description: b.description || '',
          text: b.text || '',
          buttonLabel: b.buttonLabel || '',
          buttonLink: b.buttonLink || '',
          displayOrder: b.displayOrder ?? i,
        })),
      };
    }

    if (body.allProducts) {
      doc.allProducts = {
        enabled: body.allProducts.enabled !== false,
        title: body.allProducts.title || 'All Products',
      };
    }

    if (body.justArrived) {
      doc.justArrived = {
        enabled: body.justArrived.enabled !== false,
        title: body.justArrived.title || 'Just Arrived',
        products: mapProductRefs(body.justArrived.products || []),
      };
    }

    if (body.whyShop) {
      // Always keep exactly 4 cards, filling missing slots with defaults
      const incoming = Array.isArray(body.whyShop.cards) ? body.whyShop.cards : [];
      const cards = [];
      for (let i = 0; i < 4; i++) {
        const c = incoming[i] || {};
        const def = DEFAULT_WHY_CARDS[i];
        cards.push({
          icon: c.icon ?? def.icon,
          title: c.title ?? def.title,
          description: c.description ?? def.description,
          order: c.order ?? i,
        });
      }
      doc.whyShop = {
        enabled: body.whyShop.enabled !== false,
        title: body.whyShop.title || 'Why Shop With Toy Mart?',
        cards,
      };
    }

    if (Array.isArray(body.customSections)) {
      doc.customSections = body.customSections.map((s, i) => ({
        id: s.id || `custom_${i}_${Date.now()}`,
        enabled: s.enabled !== false,
        title: s.title || '',
        products: mapProductRefs(s.products || []),
        order: s.order ?? i,
      }));
    }

    await doc.save();
    res.json({ success: true, data: doc });
  } catch (err) {
    console.error('updateHomepage error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------------------------------------------------
// GET — public (hydrated, only active anime products)
// ------------------------------------------------------------
exports.getPublicHomepage = async (req, res) => {
  try {
    const doc = await getOrCreateDoc();

    const ANIME_FILTER = {
      isActive: true,
      $or: [
        { isAnime: true },
        { animeFigure: true },
        { isAnimeFigure: true },
        { animatedFigure: true },
        { animeCategory: { $exists: true, $ne: null } },
      ],
    };

    const [trendingProducts, justArrivedProducts, allAnimeProducts] = await Promise.all([
      hydrateProducts(doc.trending?.products || []),
      hydrateProducts(doc.justArrived?.products || []),
      Product.find(ANIME_FILTER)
        .select(
          'productName slug regularPrice discountPrice images skuCode brand stockQuantity hasVariants variantTypes animeCategory category rating reviewStats'
        )
        .populate('animeCategory', 'name image slug')
        .populate('category', 'name slug')
        .sort({ createdAt: -1 })
        .limit(200)
        .lean(),
    ]);

    const customWithProducts = await Promise.all(
      (doc.customSections || [])
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map(async (s) => ({
          id: s.id,
          enabled: s.enabled,
          title: s.title,
          products: await hydrateProducts(s.products || []),
        }))
    );

    // Group all active anime products by animeCategory → "Shop by Anime Universe"
    const universeMap = new Map();
    for (const p of allAnimeProducts) {
      const cat = p.animeCategory;
      if (!cat || !cat._id) continue;
      const key = String(cat._id);
      if (!universeMap.has(key)) {
        universeMap.set(key, {
          id: key,
          name: cat.name,
          slug: cat.slug || '',
          image: cat.image || p.images?.[0]?.url || '',
          productCount: 0,
        });
      }
      universeMap.get(key).productCount += 1;
    }
    const animeUniverses = Array.from(universeMap.values());

    // "All Products" pool — active anime figures
    const allProductsList = allAnimeProducts.map((p) => ({
      productId: String(p._id),
      productName: p.productName,
      slug: p.slug,
      regularPrice: p.regularPrice,
      discountPrice: p.discountPrice,
      image: p.images?.[0]?.url || '',
      skuCode: p.skuCode,
      brand: p.brand,
      stockQuantity: p.stockQuantity,
      hasVariants: !!p.hasVariants,
      variantTypes: p.variantTypes || [],
      rating: p.rating || 0,
      reviewCount: p.reviewStats?.totalReviews || 0,
      animeCategory: p.animeCategory?._id ? String(p.animeCategory._id) : null,
      categoryName: p.category?.name || '',
    }));

    // Ensure whyShop always has 4 cards (fallback defaults if DB empty)
    const whyCards =
      doc.whyShop?.cards?.length === 4
        ? doc.whyShop.cards
        : DEFAULT_WHY_CARDS;

    const data = {
      sectionOrder: doc.sectionOrder,
      hero: doc.hero,
      animeUniverse: doc.animeUniverse,
      animeUniverses,
      trending: {
        enabled: doc.trending?.enabled !== false,
        title: doc.trending?.title || 'Trending Figures',
        description: doc.trending?.description || '',
        products: trendingProducts,
      },
      collectionBanners: {
        enabled: doc.collectionBanners?.enabled !== false,
        banners: (doc.collectionBanners?.banners || [])
          .slice()
          .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)),
      },
      allProducts: {
        enabled: doc.allProducts?.enabled !== false,
        title: doc.allProducts?.title || 'All Products',
        products: allProductsList,
      },
      justArrived: {
        enabled: doc.justArrived?.enabled !== false,
        title: doc.justArrived?.title || 'Just Arrived',
        products: justArrivedProducts,
      },
      whyShop: {
        enabled: doc.whyShop?.enabled !== false,
        title: doc.whyShop?.title || 'Why Shop With Toy Mart?',
        cards: whyCards
          .slice()
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
      },
      customSections: customWithProducts,
    };

    res.json({ success: true, data });
  } catch (err) {
    console.error('getPublicHomepage error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};