(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/data/products.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES,
    "FEATURED_PRODUCT_ID",
    ()=>FEATURED_PRODUCT_ID,
    "MOCK_PRODUCTS",
    ()=>MOCK_PRODUCTS
]);
const CATEGORIES = [
    {
        slug: "all",
        name: "All Products",
        shortName: "All",
        description: "Every thoughtfully chosen everyday essential from PEPPABLOCK.",
        image: "/images/promo-collection.jpg",
        alt: "Curated collection of PEPPABLOCK home and kitchen essentials"
    },
    {
        slug: "kitchen",
        name: "Kitchen",
        shortName: "Kitchen",
        description: "Precision tools, dispensers, and prepware designed for calm counters.",
        image: "/images/oil-dispenser-main.jpg",
        alt: "2-in-1 Glass Oil Spray and Pour Dispenser"
    },
    {
        slug: "storage",
        name: "Storage",
        shortName: "Storage",
        description: "Stackable jars, modular trays, and structured bins for uncluttered spaces.",
        image: "/images/storage-jars.jpg",
        alt: "Airtight stackable glass food storage jars"
    },
    {
        slug: "home-essentials",
        name: "Home Essentials",
        shortName: "Home",
        description: "Daily upgrades across bath, utility, and countertop organization.",
        image: "/images/soap-dispenser.jpg",
        alt: "Minimalist matte white ceramic soap dispenser"
    },
    {
        slug: "trending",
        name: "Trending",
        shortName: "Trending",
        description: "Most-saved and most-shared essentials in the PEPPABLOCK feed.",
        image: "/images/milk-frother.jpg",
        alt: "Minimalist handheld milk frother"
    },
    {
        slug: "new-arrivals",
        name: "New Arrivals",
        shortName: "New",
        description: "Freshly added minimal designs built for modern everyday living.",
        image: "/images/travel-tumbler.jpg",
        alt: "Insulated matte charcoal steel travel tumbler"
    }
];
const MOCK_PRODUCTS = [
    {
        id: "pb-oil-001",
        handle: "2-in-1-glass-oil-spray-pour-dispenser-sage-green",
        title: "2-in-1 Glass Oil Spray & Pour Dispenser – Sage Green",
        shortTitle: "2-in-1 Oil Dispenser",
        subtitle: "Fine mist spray & drip-free precision pour in one borosilicate bottle.",
        description: "Upgrade your everyday cooking with the PEPPABLOCK 2-in-1 Glass Oil Spray & Pour Dispenser. Engineered with a dual-function nozzle, it switches seamlessly from an ultra-fine even mist for salads and air fryers to a controlled, drip-free pour for sautéing and roasting. Thick food-grade clear glass keeps oil levels visible while the ergonomic sage green matte handle ensures comfortable one-hand use.",
        price: 280,
        compareAtPrice: 449,
        currency: "INR",
        category: "kitchen",
        collections: [
            "all",
            "kitchen",
            "trending",
            "new-arrivals"
        ],
        images: [
            {
                url: "/images/oil-dispenser-main.jpg",
                alt: "2-in-1 Glass Oil Spray & Pour Dispenser in Sage Green front studio view",
                width: 1024,
                height: 1024
            },
            {
                url: "/images/oil-dispenser-lifestyle.jpg",
                alt: "2-in-1 Glass Oil Dispenser on minimalist grey stone kitchen counter",
                width: 1024,
                height: 1024
            },
            {
                url: "/images/oil-dispenser-detail.jpg",
                alt: "Fine mist spraying action from the 2-in-1 glass oil dispenser",
                width: 1024,
                height: 1024
            }
        ],
        badge: "BESTSELLER",
        rating: 4.9,
        reviewCount: 412,
        inStock: true,
        featured: true,
        trending: true,
        bestseller: true,
        newArrival: true,
        specs: [
            {
                label: "Capacity",
                value: "470 ml (16 oz)"
            },
            {
                label: "Material",
                value: "Lead-free Glass & BPA-free PP Cap"
            },
            {
                label: "Function",
                value: "Dual Spray & Precision Pour"
            },
            {
                label: "Color",
                value: "Sage Green Cap / Clear Glass"
            },
            {
                label: "Dishwasher Safe",
                value: "Glass Body Only (Hand Wash Nozzle)"
            },
            {
                label: "Weight",
                value: "310 g"
            }
        ],
        features: [
            "Dual-mode press mist & clean spout pour",
            "Fan-shaped nozzle reduces oil waste by up to 40%",
            "Wide-mouth opening for easy, funnel-free refills",
            "Leak-resistant silicone gasket keeps counters spotless"
        ],
        variants: [
            {
                id: "pb-oil-001-sage",
                label: "Sage Green (470 ml)",
                colorHex: "#879B8A",
                price: 280,
                compareAtPrice: 449,
                inStock: true,
                sku: "PB-OIL-470-SG"
            },
            {
                id: "pb-oil-001-pack2",
                label: "Pack of 2 – Save ₹60",
                colorHex: "#879B8A",
                price: 500,
                compareAtPrice: 898,
                inStock: true,
                sku: "PB-OIL-470-SG-2"
            }
        ],
        shippingInfo: "Free express delivery on orders above ₹499. Dispatches within 24 hours.",
        returnInfo: "7-day easy replacement or refund for damaged or unused items.",
        feedCaption: "One bottle, zero mess. Switch from a delicate air-fryer mist to a clean everyday pour in a single press.",
        likesCount: 1284
    },
    {
        id: "pb-str-002",
        handle: "airtight-stackable-glass-storage-jars-set-of-4",
        title: "Airtight Stackable Glass Storage Jars (Set of 4)",
        shortTitle: "Stackable Glass Jars",
        subtitle: "Clear borosilicate pantry jars with matte charcoal vacuum-seal lids.",
        description: "Bring visual calm to open shelves and pantry drawers. Crafted from thick borosilicate glass with silicone-sealed matte charcoal lids, these jars lock out moisture to keep dry pasta, grains, coffee beans, and snacks crisp for longer.",
        price: 649,
        compareAtPrice: 899,
        currency: "INR",
        category: "storage",
        collections: [
            "all",
            "storage",
            "trending"
        ],
        images: [
            {
                url: "/images/storage-jars.jpg",
                alt: "Set of 4 airtight stackable clear glass food storage jars with matte charcoal lids",
                width: 1024,
                height: 1024
            }
        ],
        badge: "BESTSELLER",
        rating: 4.8,
        reviewCount: 238,
        inStock: true,
        trending: true,
        bestseller: true,
        specs: [
            {
                label: "Set Contents",
                value: "4 Jars (500 ml, 800 ml, 1.2 L, 1.5 L)"
            },
            {
                label: "Material",
                value: "Borosilicate Glass & Silicone Ring"
            },
            {
                label: "Lid Finish",
                value: "Matte Charcoal"
            },
            {
                label: "Care",
                value: "Dishwasher Safe Glass"
            }
        ],
        features: [
            "Recessed tops allow secure vertical stacking",
            "Airtight silicone seal locks freshness in",
            "Odor-free and stain-resistant glass body",
            "Clear profile for instant pantry visibility"
        ],
        variants: [
            {
                id: "pb-str-002-4",
                label: "Set of 4",
                price: 649,
                compareAtPrice: 899,
                inStock: true,
                sku: "PB-JAR-4-CH"
            },
            {
                id: "pb-str-002-6",
                label: "Set of 6",
                price: 899,
                compareAtPrice: 1299,
                inStock: true,
                sku: "PB-JAR-6-CH"
            }
        ],
        shippingInfo: "Free shipping on orders above ₹499. Secure foam-wrapped glass packaging.",
        returnInfo: "7-day replacement guarantee in case of transit damage.",
        feedCaption: "Calm pantry shelves start with clear containers that stack cleanly and seal completely.",
        likesCount: 942
    },
    {
        id: "pb-hom-003",
        handle: "minimalist-matte-ceramic-soap-dispenser",
        title: "Minimalist Matte Ceramic Soap Dispenser",
        shortTitle: "Ceramic Soap Dispenser",
        subtitle: "Weighted stoneware body paired with an anti-rust matte charcoal pump.",
        description: "Designed to elevate both kitchen sinks and bathroom vanities, this weighted matte white ceramic dispenser eliminates single-use plastic clutter. Its wide-action pump delivers just the right amount of liquid soap or lotion with one smooth press.",
        price: 399,
        compareAtPrice: 599,
        currency: "INR",
        category: "home-essentials",
        collections: [
            "all",
            "home-essentials",
            "new-arrivals"
        ],
        images: [
            {
                url: "/images/soap-dispenser.jpg",
                alt: "Minimalist matte white ceramic soap dispenser with charcoal pump",
                width: 1024,
                height: 1024
            }
        ],
        badge: "NEW",
        rating: 4.7,
        reviewCount: 126,
        inStock: true,
        newArrival: true,
        specs: [
            {
                label: "Capacity",
                value: "350 ml"
            },
            {
                label: "Material",
                value: "Glazed Matte Stoneware Ceramic"
            },
            {
                label: "Pump",
                value: "304 Stainless Core / Matte Charcoal"
            },
            {
                label: "Dimensions",
                value: "8 × 8 × 17.5 cm"
            }
        ],
        features: [
            "Weighted non-slip base stays steady when pressing",
            "Corrosion-resistant matte charcoal pump head",
            "Refillable wide-neck bottle reduces plastic waste",
            "Works with dish soap, hand wash, or lotion"
        ],
        shippingInfo: "Free delivery on orders above ₹499. Ships in protective molded box.",
        returnInfo: "7-day easy return for unused items in original packaging.",
        feedCaption: "The easiest upgrade for any sink counter. Matte ceramic weight meets a crisp charcoal pump.",
        likesCount: 681
    },
    {
        id: "pb-str-005",
        handle: "glass-spice-jars-matte-charcoal-lids-set-of-6",
        title: "Glass Spice Jars – Matte Charcoal Lids (Set of 6)",
        shortTitle: "Glass Spice Jars",
        subtitle: "Uniform countertop seasoning jars with dual sifter & pour inserts.",
        description: "Say goodbye to mismatched masala packets. This coordinated set of 6 thick square glass jars features minimalist matte charcoal twist caps and removable dual-side sifter lids for effortless sprinkling or spooning.",
        price: 499,
        compareAtPrice: 699,
        currency: "INR",
        category: "storage",
        collections: [
            "all",
            "storage",
            "kitchen",
            "new-arrivals"
        ],
        images: [
            {
                url: "/images/spice-jars.jpg",
                alt: "Row of 6 clear square glass spice jars with matte charcoal lids",
                width: 1024,
                height: 1024
            }
        ],
        badge: "NEW",
        rating: 4.8,
        reviewCount: 162,
        inStock: true,
        newArrival: true,
        specs: [
            {
                label: "Quantity",
                value: "6 Jars (120 ml each)"
            },
            {
                label: "Shape",
                value: "Space-saving Square Profile"
            },
            {
                label: "Insert",
                value: "Dual Shaker & Spoon Pour"
            },
            {
                label: "Material",
                value: "Thick Soda-Lime Glass"
            }
        ],
        features: [
            "Aligns neatly side-by-side in drawers or racks",
            "Airtight screw caps preserve spice aroma",
            "Removable inner sifter cleans in seconds",
            "Includes minimal blank waterproof label strips"
        ],
        shippingInfo: "Free delivery above ₹499. Individually cushioned packaging.",
        returnInfo: "7-day replacement guarantee.",
        feedCaption: "Uniform spice jars turn everyday cooking prep into a calmer, faster ritual.",
        likesCount: 830
    },
    {
        id: "pb-hom-006",
        handle: "insulated-steel-travel-tumbler-matte-charcoal",
        title: "Insulated Steel Travel Tumbler – Matte Charcoal",
        shortTitle: "Steel Travel Tumbler",
        subtitle: "Double-wall vacuum insulated 500 ml tumbler with leak-proof flip lid.",
        description: "Built for daily commutes, home desks, and weekend drives. Double-wall stainless steel keeps coffee piping hot for up to 6 hours or iced water chilled for up to 12 hours, finished in a sweat-free powder-coated matte charcoal grip.",
        price: 449,
        compareAtPrice: 699,
        currency: "INR",
        category: "home-essentials",
        collections: [
            "all",
            "home-essentials",
            "trending",
            "new-arrivals"
        ],
        images: [
            {
                url: "/images/travel-tumbler.jpg",
                alt: "Sleek matte charcoal insulated stainless steel travel tumbler",
                width: 1024,
                height: 1024
            }
        ],
        badge: "NEW",
        rating: 4.9,
        reviewCount: 287,
        inStock: true,
        trending: true,
        bestseller: true,
        newArrival: true,
        specs: [
            {
                label: "Capacity",
                value: "500 ml"
            },
            {
                label: "Steel Grade",
                value: "304 Food-Grade Stainless Steel"
            },
            {
                label: "Thermal",
                value: "6 hrs Hot / 12 hrs Cold"
            },
            {
                label: "Finish",
                value: "Powder-Coated Matte Charcoal"
            }
        ],
        features: [
            "Zero condensation sweat-proof exterior",
            "Silicone-sealed leak-proof flip lid",
            "Tapered base fits standard car cup holders",
            "BPA-free and metallic taste free"
        ],
        shippingInfo: "Free delivery on orders above ₹499. Dispatches within 24 hours.",
        returnInfo: "7-day easy return.",
        feedCaption: "From morning pour-over to afternoon cold brew—minimal steel that fits right in your hand and cup holder.",
        likesCount: 1045
    },
    {
        id: "pb-str-007",
        handle: "modular-drawer-organizer-set-6-piece",
        title: "Modular Drawer Organizer Set (6-Piece)",
        shortTitle: "Drawer Organizer Set",
        subtitle: "Crisp white interlocking trays for cutlery, desk gear, and vanity items.",
        description: "Transform cluttered catch-all drawers into satisfying grids. Our 6-piece modular organizer set mixes slim, square, and wide trays that clip together cleanly so nothing shifts when you slide drawers open.",
        price: 429,
        compareAtPrice: 599,
        currency: "INR",
        category: "storage",
        collections: [
            "all",
            "storage",
            "home-essentials"
        ],
        images: [
            {
                url: "/images/drawer-organizer.jpg",
                alt: "Overhead view of white and light grey interlocking modular drawer organizer trays",
                width: 1024,
                height: 1024
            }
        ],
        rating: 4.7,
        reviewCount: 118,
        inStock: true,
        specs: [
            {
                label: "Pieces",
                value: "6 Interlocking Trays (3 Sizes)"
            },
            {
                label: "Material",
                value: "Durable Recycled Matte ABS"
            },
            {
                label: "Color",
                value: "Pure White & Light Grey Trim"
            },
            {
                label: "Depth",
                value: "5 cm"
            }
        ],
        features: [
            "Side interlock tabs stop trays from sliding",
            "Rounded interior corners wipe clean easily",
            "Customizable layout fits kitchens, desks, and dressers",
            "Non-slip base pads protect wooden drawers"
        ],
        shippingInfo: "Free delivery on orders above ₹499.",
        returnInfo: "7-day easy return.",
        feedCaption: "The quiet satisfaction of opening a drawer where every single item has a designated home.",
        likesCount: 619
    },
    {
        id: "pb-kit-008",
        handle: "electric-handheld-milk-frother-stand",
        title: "Electric Handheld Milk Frother with Stand",
        shortTitle: "Handheld Milk Frother",
        subtitle: "High-torque stainless whisk for café-style foam in under 20 seconds.",
        description: "Bring café mornings home without bulky machinery. Powered by a quiet high-speed motor, this matte charcoal milk frother whips thick microfoam for lattes, cappuccinos, matcha, and cold coffee—and rests neatly on its included stainless steel stand.",
        price: 349,
        compareAtPrice: 549,
        currency: "INR",
        category: "kitchen",
        collections: [
            "all",
            "kitchen",
            "trending"
        ],
        images: [
            {
                url: "/images/milk-frother.jpg",
                alt: "Matte charcoal electric handheld milk frother on stainless steel stand",
                width: 1024,
                height: 1024
            }
        ],
        badge: "BESTSELLER",
        rating: 4.8,
        reviewCount: 356,
        inStock: true,
        trending: true,
        bestseller: true,
        specs: [
            {
                label: "Speed",
                value: "12,000 RPM High-Torque Motor"
            },
            {
                label: "Whisk",
                value: "304 Stainless Steel"
            },
            {
                label: "Power",
                value: "2 × AA Batteries (Included)"
            },
            {
                label: "Stand",
                value: "Weighted Stainless Counter Stand"
            }
        ],
        features: [
            "One-touch ergonomic top switch",
            "Creates rich foam in 15–20 seconds",
            "Low-vibration quiet operation",
            "Rinses clean directly under running water"
        ],
        shippingInfo: "Free delivery on orders above ₹499.",
        returnInfo: "7-day easy replacement warranty.",
        feedCaption: "Thick, silky cold-coffee foam in 15 seconds. Minimal footprint on the counter, maximum morning payoff.",
        likesCount: 1120
    },
    {
        id: "pb-str-009",
        handle: "foldable-fabric-storage-bins-set-of-3",
        title: "Foldable Fabric Storage Bins (Set of 3)",
        shortTitle: "Fabric Storage Bins",
        subtitle: "Structured modern grey linen boxes with reinforced charcoal handles.",
        description: "Keep wardrobes, bookshelves, and open consoles effortlessly tidy. Reinforced with rigid inner panels, these breathable grey fabric bins hold their crisp boxy shape when loaded and fold completely flat whenever stored away.",
        price: 699,
        compareAtPrice: 999,
        currency: "INR",
        category: "storage",
        collections: [
            "all",
            "storage",
            "home-essentials",
            "new-arrivals"
        ],
        images: [
            {
                url: "/images/storage-bins.jpg",
                alt: "Set of 3 structured modern grey foldable fabric storage bins",
                width: 1024,
                height: 1024
            }
        ],
        rating: 4.8,
        reviewCount: 147,
        inStock: true,
        newArrival: true,
        specs: [
            {
                label: "Dimensions",
                value: "33 × 26 × 20 cm (each)"
            },
            {
                label: "Quantity",
                value: "Set of 3 Matching Bins"
            },
            {
                label: "Material",
                value: "Woven Linen Blend & Rigid Board"
            },
            {
                label: "Color",
                value: "Modern Grey with Charcoal Handles"
            }
        ],
        features: [
            "Rigid sides maintain clean architectural lines",
            "Stitched front pull handles for easy shelf access",
            "Breathable fabric protects linens and garments",
            "Folds completely flat in seconds"
        ],
        shippingInfo: "Free express delivery on this item.",
        returnInfo: "7-day easy returns.",
        feedCaption: "Soft texture, structured lines. Hide visual clutter in bedrooms, wardrobes, and open living shelves.",
        likesCount: 540
    }
];
const FEATURED_PRODUCT_ID = "pb-oil-001";
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/shopifyClient.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Shopify Storefront API Preparation Layer (Unconnected).
 *
 * No credentials are hardcoded here. When ready to connect:
 * 1. Add SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN to environment variables.
 * 2. Implement GraphQL calls inside `shopifyFetch`.
 * 3. Swap calls in `productService.ts` and `cartService.ts`.
 */ __turbopack_context__.s([
    "isShopifyConfigured",
    ()=>isShopifyConfigured,
    "shopifyFetch",
    ()=>shopifyFetch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
function isShopifyConfigured() {
    return Boolean(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN && __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN);
}
async function shopifyFetch(query, variables) {
    void query;
    void variables;
    throw new Error("Shopify Storefront API is not connected yet. PEPPABLOCK is running on mock catalog data.");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/cartService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FREE_SHIPPING_THRESHOLD",
    ()=>FREE_SHIPPING_THRESHOLD,
    "MAX_ITEM_QUANTITY",
    ()=>MAX_ITEM_QUANTITY,
    "STANDARD_SHIPPING_FEE",
    ()=>STANDARD_SHIPPING_FEE,
    "calculateShipping",
    ()=>calculateShipping,
    "calculateSubtotal",
    ()=>calculateSubtotal,
    "evaluateDiscountCode",
    ()=>evaluateDiscountCode,
    "formatINR",
    ()=>formatINR,
    "initiateShopifyCheckout",
    ()=>initiateShopifyCheckout,
    "resolveCartItems",
    ()=>resolveCartItems,
    "validateCartItems",
    ()=>validateCartItems
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$shopifyClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/shopifyClient.ts [app-client] (ecmascript)");
;
const FREE_SHIPPING_THRESHOLD = 499;
const STANDARD_SHIPPING_FEE = 49;
const MAX_ITEM_QUANTITY = 20;
function resolveCartItems(items, catalog) {
    const byId = new Map(catalog.map((p)=>[
            p.id,
            p
        ]));
    const resolved = [];
    for (const item of items){
        var _product_variants, _product_variants1;
        const product = byId.get(item.productId);
        if (!product) continue;
        const variant = item.variantId ? (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.find((v)=>v.id === item.variantId) : (_product_variants1 = product.variants) === null || _product_variants1 === void 0 ? void 0 : _product_variants1[0];
        var _variant_price;
        const unitPrice = (_variant_price = variant === null || variant === void 0 ? void 0 : variant.price) !== null && _variant_price !== void 0 ? _variant_price : product.price;
        const safeQty = Math.max(1, Math.min(MAX_ITEM_QUANTITY, Math.floor(item.quantity || 1)));
        var _variant_id, _variant_label;
        resolved.push({
            ...item,
            variantId: (_variant_id = variant === null || variant === void 0 ? void 0 : variant.id) !== null && _variant_id !== void 0 ? _variant_id : item.variantId,
            variantLabel: (_variant_label = variant === null || variant === void 0 ? void 0 : variant.label) !== null && _variant_label !== void 0 ? _variant_label : item.variantLabel,
            quantity: safeQty,
            product,
            unitPrice,
            lineTotal: unitPrice * safeQty
        });
    }
    return resolved;
}
function calculateSubtotal(items) {
    return items.reduce((sum, item)=>sum + item.lineTotal, 0);
}
function calculateShipping(subtotal) {
    if (subtotal <= 0) return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}
function formatINR(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);
}
function evaluateDiscountCode(rawCode, subtotal) {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
        return {
            ok: false,
            error: "Please enter a discount code."
        };
    }
    if (subtotal <= 0) {
        return {
            ok: false,
            error: "Add items to your cart before applying a code."
        };
    }
    if (code === "WELCOME10") {
        const amount = Math.round(subtotal * 0.1);
        return {
            ok: true,
            discount: {
                code,
                label: "10% off welcome estimate",
                amount
            }
        };
    }
    if (code === "SAVE50") {
        if (subtotal < FREE_SHIPPING_THRESHOLD) {
            return {
                ok: false,
                error: "SAVE50 requires a minimum subtotal of ".concat(formatINR(FREE_SHIPPING_THRESHOLD), ".")
            };
        }
        return {
            ok: true,
            discount: {
                code,
                label: "₹50 flat preview discount",
                amount: 50
            }
        };
    }
    return {
        ok: false,
        error: 'Code "'.concat(code, '" was not recognized. Try WELCOME10 or SAVE50 (preview).')
    };
}
function validateCartItems(items, catalog) {
    const issues = [];
    const sanitizedItems = [];
    const byId = new Map(catalog.map((p)=>[
            p.id,
            p
        ]));
    if (!items.length) {
        return {
            valid: false,
            issues: [
                {
                    productId: "",
                    message: "Your cart is empty."
                }
            ],
            sanitizedItems: []
        };
    }
    for (const item of items){
        const product = byId.get(item.productId);
        if (!product) {
            issues.push({
                productId: item.productId,
                variantId: item.variantId,
                message: "An item in your cart is no longer available."
            });
            continue;
        }
        if (!product.inStock) {
            issues.push({
                productId: item.productId,
                variantId: item.variantId,
                message: "".concat(product.shortTitle, " is currently out of stock.")
            });
            continue;
        }
        if (product.variants && product.variants.length > 0) {
            const matchedVariant = item.variantId ? product.variants.find((v)=>v.id === item.variantId) : product.variants[0];
            if (!matchedVariant) {
                issues.push({
                    productId: item.productId,
                    variantId: item.variantId,
                    message: "Selected option for ".concat(product.shortTitle, " is no longer valid.")
                });
                continue;
            }
            if (!matchedVariant.inStock) {
                issues.push({
                    productId: item.productId,
                    variantId: matchedVariant.id,
                    message: "".concat(product.shortTitle, " (").concat(matchedVariant.label, ") is out of stock.")
                });
                continue;
            }
            const qty = Math.floor(item.quantity);
            if (!Number.isFinite(qty) || qty < 1 || qty > MAX_ITEM_QUANTITY) {
                issues.push({
                    productId: item.productId,
                    variantId: matchedVariant.id,
                    message: "Quantity for ".concat(product.shortTitle, " must be between 1 and ").concat(MAX_ITEM_QUANTITY, ".")
                });
                continue;
            }
            sanitizedItems.push({
                productId: product.id,
                variantId: matchedVariant.id,
                variantLabel: matchedVariant.label,
                quantity: qty
            });
            continue;
        }
        const qty = Math.floor(item.quantity);
        if (!Number.isFinite(qty) || qty < 1 || qty > MAX_ITEM_QUANTITY) {
            issues.push({
                productId: item.productId,
                message: "Quantity for ".concat(product.shortTitle, " must be between 1 and ").concat(MAX_ITEM_QUANTITY, ".")
            });
            continue;
        }
        sanitizedItems.push({
            productId: product.id,
            quantity: qty
        });
    }
    return {
        valid: issues.length === 0 && sanitizedItems.length > 0,
        issues,
        sanitizedItems
    };
}
async function initiateShopifyCheckout(items, catalog, discountCode) {
    const validation = validateCartItems(items, catalog);
    if (!validation.valid) {
        var _validation_issues_;
        var _validation_issues__message;
        throw new Error((_validation_issues__message = (_validation_issues_ = validation.issues[0]) === null || _validation_issues_ === void 0 ? void 0 : _validation_issues_.message) !== null && _validation_issues__message !== void 0 ? _validation_issues__message : "Please review your cart items before proceeding to checkout.");
    }
    const lines = validation.sanitizedItems.map((item)=>{
        var _item_variantId;
        return {
            merchandiseId: (_item_variantId = item.variantId) !== null && _item_variantId !== void 0 ? _item_variantId : item.productId,
            quantity: item.quantity
        };
    });
    const discountCodes = discountCode ? [
        discountCode.trim().toUpperCase()
    ] : [];
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$shopifyClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isShopifyConfigured"])()) {
        // Future phase: call a server-side route (e.g. POST /api/checkout)
        // that executes Shopify's `cartCreate` mutation with private credentials
        // and returns the authoritative `checkoutUrl`.
        throw new Error("Shopify credentials detected, but server-side /api/checkout route is not wired yet.");
    }
    // Brief delay for realistic button loading state & duplicate-submit protection
    await new Promise((resolve)=>setTimeout(resolve, 450));
    return {
        mode: "mock",
        checkoutUrl: "/checkout",
        lineCount: lines.reduce((sum, l)=>sum + l.quantity, 0),
        lines,
        discountCodes,
        message: "Cart validated. Redirecting to Shopify Checkout handoff preview."
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/StoreContext.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/cartService.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
const CART_STORAGE_KEY = "peppablock_cart_v1";
const WISHLIST_STORAGE_KEY = "peppablock_wishlist_v1";
const DISCOUNT_STORAGE_KEY = "peppablock_discount_v1";
const StoreContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function getCartKey(productId, variantId) {
    return "".concat(productId, "__").concat(variantId !== null && variantId !== void 0 ? variantId : "default");
}
function StoreProvider(param) {
    let { children } = param;
    _s();
    const [cart, setCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [wishlist, setWishlist] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [appliedDiscountCode, setAppliedDiscountCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isCartDrawerOpen, setIsCartDrawerOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isSearchOpen, setIsSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [toast, setToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Hydrate cart and wishlist from localStorage once on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            try {
                const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
                if (savedCart) {
                    const parsed = JSON.parse(savedCart);
                    if (Array.isArray(parsed)) setCart(parsed);
                }
                const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
                if (savedWishlist) {
                    const parsed = JSON.parse(savedWishlist);
                    if (Array.isArray(parsed)) setWishlist(parsed);
                }
                const savedDiscount = window.localStorage.getItem(DISCOUNT_STORAGE_KEY);
                if (savedDiscount) {
                    setAppliedDiscountCode(savedDiscount);
                }
            } catch (e) {
            // Ignore malformed storage data
            } finally{
                setIsHydrated(true);
            }
        }
    }["StoreProvider.useEffect"], []);
    // Persist cart changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            if (!isHydrated) return;
            try {
                window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
            } catch (e) {
            // Ignore quota errors
            }
        }
    }["StoreProvider.useEffect"], [
        cart,
        isHydrated
    ]);
    // Persist wishlist changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            if (!isHydrated) return;
            try {
                window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
            } catch (e) {
            // Ignore quota errors
            }
        }
    }["StoreProvider.useEffect"], [
        wishlist,
        isHydrated
    ]);
    // Persist discount code
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            if (!isHydrated) return;
            try {
                if (appliedDiscountCode) {
                    window.localStorage.setItem(DISCOUNT_STORAGE_KEY, appliedDiscountCode);
                } else {
                    window.localStorage.removeItem(DISCOUNT_STORAGE_KEY);
                }
            } catch (e) {
            // Ignore quota errors
            }
        }
    }["StoreProvider.useEffect"], [
        appliedDiscountCode,
        isHydrated
    ]);
    // Auto-dismiss toast
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            if (!toast) return;
            const timer = window.setTimeout({
                "StoreProvider.useEffect.timer": ()=>setToast(null)
            }["StoreProvider.useEffect.timer"], 2400);
            return ({
                "StoreProvider.useEffect": ()=>window.clearTimeout(timer)
            })["StoreProvider.useEffect"];
        }
    }["StoreProvider.useEffect"], [
        toast
    ]);
    const showToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[showToast]": (text)=>{
            setToast({
                id: Date.now(),
                text
            });
        }
    }["StoreProvider.useCallback[showToast]"], []);
    const addToCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[addToCart]": function(productId) {
            let quantity = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1, variantId = arguments.length > 2 ? arguments[2] : void 0, variantLabel = arguments.length > 3 ? arguments[3] : void 0, openDrawer = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : true;
            var _product_variants_, _product_variants, _product_variants_1, _product_variants1;
            const product = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].find({
                "StoreProvider.useCallback[addToCart].product": (p)=>p.id === productId
            }["StoreProvider.useCallback[addToCart].product"]);
            if (!product) return;
            const resolvedVariantId = variantId !== null && variantId !== void 0 ? variantId : (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : (_product_variants_ = _product_variants[0]) === null || _product_variants_ === void 0 ? void 0 : _product_variants_.id;
            const resolvedVariantLabel = variantLabel !== null && variantLabel !== void 0 ? variantLabel : (_product_variants1 = product.variants) === null || _product_variants1 === void 0 ? void 0 : (_product_variants_1 = _product_variants1[0]) === null || _product_variants_1 === void 0 ? void 0 : _product_variants_1.label;
            setCart({
                "StoreProvider.useCallback[addToCart]": (prev)=>{
                    const targetKey = getCartKey(productId, resolvedVariantId);
                    const existingIndex = prev.findIndex({
                        "StoreProvider.useCallback[addToCart].existingIndex": (item)=>getCartKey(item.productId, item.variantId) === targetKey
                    }["StoreProvider.useCallback[addToCart].existingIndex"]);
                    if (existingIndex >= 0) {
                        const next = [
                            ...prev
                        ];
                        next[existingIndex] = {
                            ...next[existingIndex],
                            quantity: Math.min(20, next[existingIndex].quantity + quantity)
                        };
                        return next;
                    }
                    return [
                        ...prev,
                        {
                            productId,
                            variantId: resolvedVariantId,
                            variantLabel: resolvedVariantLabel,
                            quantity: Math.min(20, quantity)
                        }
                    ];
                }
            }["StoreProvider.useCallback[addToCart]"]);
            showToast("Added ".concat(product.shortTitle, " to cart"));
            if (openDrawer) {
                setIsCartDrawerOpen(true);
            }
        }
    }["StoreProvider.useCallback[addToCart]"], [
        showToast
    ]);
    const removeFromCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[removeFromCart]": (productId, variantId)=>{
            const targetKey = getCartKey(productId, variantId);
            setCart({
                "StoreProvider.useCallback[removeFromCart]": (prev)=>prev.filter({
                        "StoreProvider.useCallback[removeFromCart]": (item)=>getCartKey(item.productId, item.variantId) !== targetKey
                    }["StoreProvider.useCallback[removeFromCart]"])
            }["StoreProvider.useCallback[removeFromCart]"]);
            showToast("Removed item from cart");
        }
    }["StoreProvider.useCallback[removeFromCart]"], [
        showToast
    ]);
    const updateCartQuantity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[updateCartQuantity]": (productId, quantity, variantId)=>{
            const targetKey = getCartKey(productId, variantId);
            if (quantity <= 0) {
                setCart({
                    "StoreProvider.useCallback[updateCartQuantity]": (prev)=>prev.filter({
                            "StoreProvider.useCallback[updateCartQuantity]": (item)=>getCartKey(item.productId, item.variantId) !== targetKey
                        }["StoreProvider.useCallback[updateCartQuantity]"])
                }["StoreProvider.useCallback[updateCartQuantity]"]);
                return;
            }
            setCart({
                "StoreProvider.useCallback[updateCartQuantity]": (prev)=>prev.map({
                        "StoreProvider.useCallback[updateCartQuantity]": (item)=>getCartKey(item.productId, item.variantId) === targetKey ? {
                                ...item,
                                quantity: Math.min(20, quantity)
                            } : item
                    }["StoreProvider.useCallback[updateCartQuantity]"])
            }["StoreProvider.useCallback[updateCartQuantity]"]);
        }
    }["StoreProvider.useCallback[updateCartQuantity]"], []);
    const clearCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[clearCart]": ()=>{
            setCart([]);
            setAppliedDiscountCode(null);
            showToast("Cart cleared");
        }
    }["StoreProvider.useCallback[clearCart]"], [
        showToast
    ]);
    const moveToWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[moveToWishlist]": (productId, variantId)=>{
            const targetKey = getCartKey(productId, variantId);
            setCart({
                "StoreProvider.useCallback[moveToWishlist]": (prev)=>prev.filter({
                        "StoreProvider.useCallback[moveToWishlist]": (item)=>getCartKey(item.productId, item.variantId) !== targetKey
                    }["StoreProvider.useCallback[moveToWishlist]"])
            }["StoreProvider.useCallback[moveToWishlist]"]);
            setWishlist({
                "StoreProvider.useCallback[moveToWishlist]": (prev)=>prev.includes(productId) ? prev : [
                        productId,
                        ...prev
                    ]
            }["StoreProvider.useCallback[moveToWishlist]"]);
            showToast("Saved for later in wishlist");
        }
    }["StoreProvider.useCallback[moveToWishlist]"], [
        showToast
    ]);
    const toggleWishlist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[toggleWishlist]": (productId)=>{
            setWishlist({
                "StoreProvider.useCallback[toggleWishlist]": (prev)=>{
                    const exists = prev.includes(productId);
                    const next = exists ? prev.filter({
                        "StoreProvider.useCallback[toggleWishlist]": (id)=>id !== productId
                    }["StoreProvider.useCallback[toggleWishlist]"]) : [
                        productId,
                        ...prev
                    ];
                    showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
                    return next;
                }
            }["StoreProvider.useCallback[toggleWishlist]"]);
        }
    }["StoreProvider.useCallback[toggleWishlist]"], [
        showToast
    ]);
    const isWishlisted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[isWishlisted]": (productId)=>wishlist.includes(productId)
    }["StoreProvider.useCallback[isWishlisted]"], [
        wishlist
    ]);
    const resolvedCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[resolvedCart]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveCartItems"])(cart, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"])
    }["StoreProvider.useMemo[resolvedCart]"], [
        cart
    ]);
    const cartCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[cartCount]": ()=>resolvedCart.reduce({
                "StoreProvider.useMemo[cartCount]": (sum, item)=>sum + item.quantity
            }["StoreProvider.useMemo[cartCount]"], 0)
    }["StoreProvider.useMemo[cartCount]"], [
        resolvedCart
    ]);
    const cartSubtotal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[cartSubtotal]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateSubtotal"])(resolvedCart)
    }["StoreProvider.useMemo[cartSubtotal]"], [
        resolvedCart
    ]);
    const cartDiscount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[cartDiscount]": ()=>{
            if (!appliedDiscountCode || cartSubtotal <= 0) return null;
            const res = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["evaluateDiscountCode"])(appliedDiscountCode, cartSubtotal);
            return res.ok ? res.discount : null;
        }
    }["StoreProvider.useMemo[cartDiscount]"], [
        appliedDiscountCode,
        cartSubtotal
    ]);
    var _cartDiscount_amount;
    const cartDiscountAmount = (_cartDiscount_amount = cartDiscount === null || cartDiscount === void 0 ? void 0 : cartDiscount.amount) !== null && _cartDiscount_amount !== void 0 ? _cartDiscount_amount : 0;
    const discountedSubtotal = Math.max(0, cartSubtotal - cartDiscountAmount);
    const cartShipping = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[cartShipping]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateShipping"])(discountedSubtotal)
    }["StoreProvider.useMemo[cartShipping]"], [
        discountedSubtotal
    ]);
    const cartTotal = discountedSubtotal + cartShipping;
    const applyDiscountCode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[applyDiscountCode]": (code)=>{
            const res = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["evaluateDiscountCode"])(code, cartSubtotal);
            if (res.ok) {
                setAppliedDiscountCode(res.discount.code);
                showToast("Applied code ".concat(res.discount.code));
            }
            return res;
        }
    }["StoreProvider.useCallback[applyDiscountCode]"], [
        cartSubtotal,
        showToast
    ]);
    const removeDiscountCode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[removeDiscountCode]": ()=>{
            setAppliedDiscountCode(null);
            showToast("Discount code removed");
        }
    }["StoreProvider.useCallback[removeDiscountCode]"], [
        showToast
    ]);
    const wishlistProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[wishlistProducts]": ()=>{
            const byId = new Map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].map({
                "StoreProvider.useMemo[wishlistProducts]": (p)=>[
                        p.id,
                        p
                    ]
            }["StoreProvider.useMemo[wishlistProducts]"]));
            return wishlist.map({
                "StoreProvider.useMemo[wishlistProducts]": (id)=>byId.get(id)
            }["StoreProvider.useMemo[wishlistProducts]"]).filter({
                "StoreProvider.useMemo[wishlistProducts]": (p)=>Boolean(p)
            }["StoreProvider.useMemo[wishlistProducts]"]);
        }
    }["StoreProvider.useMemo[wishlistProducts]"], [
        wishlist
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[value]": ()=>({
                catalog: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"],
                cart,
                resolvedCart,
                cartCount,
                cartSubtotal,
                cartDiscount,
                cartDiscountAmount,
                cartShipping,
                cartTotal,
                wishlist,
                wishlistProducts,
                wishlistCount: wishlist.length,
                isCartDrawerOpen,
                isSearchOpen,
                isHydrated,
                toast,
                openCartDrawer: ({
                    "StoreProvider.useMemo[value]": ()=>setIsCartDrawerOpen(true)
                })["StoreProvider.useMemo[value]"],
                closeCartDrawer: ({
                    "StoreProvider.useMemo[value]": ()=>setIsCartDrawerOpen(false)
                })["StoreProvider.useMemo[value]"],
                openSearch: ({
                    "StoreProvider.useMemo[value]": ()=>setIsSearchOpen(true)
                })["StoreProvider.useMemo[value]"],
                closeSearch: ({
                    "StoreProvider.useMemo[value]": ()=>setIsSearchOpen(false)
                })["StoreProvider.useMemo[value]"],
                addToCart,
                removeFromCart,
                updateCartQuantity,
                clearCart,
                moveToWishlist,
                applyDiscountCode,
                removeDiscountCode,
                toggleWishlist,
                isWishlisted,
                showToast
            })
    }["StoreProvider.useMemo[value]"], [
        cart,
        resolvedCart,
        cartCount,
        cartSubtotal,
        cartDiscount,
        cartDiscountAmount,
        cartShipping,
        cartTotal,
        wishlist,
        wishlistProducts,
        isCartDrawerOpen,
        isSearchOpen,
        isHydrated,
        toast,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        moveToWishlist,
        applyDiscountCode,
        removeDiscountCode,
        toggleWishlist,
        isWishlisted,
        showToast
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StoreContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/StoreContext.tsx",
        lineNumber: 399,
        columnNumber: 5
    }, this);
}
_s(StoreProvider, "U7TEuYRhpeCDtCCXMjMG0WGxkuM=");
_c = StoreProvider;
function useStore() {
    _s1();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(StoreContext);
    if (!ctx) {
        throw new Error("useStore must be used inside StoreProvider");
    }
    return ctx;
}
_s1(useStore, "/dMy7t63NXD4eYACoT93CePwGrg=");
var _c;
__turbopack_context__.k.register(_c, "StoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/BrandWordmark.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BrandWordmark",
    ()=>BrandWordmark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
"use client";
;
;
const LETTERS = [
    {
        char: "P",
        bold: true
    },
    {
        char: "E",
        bold: true
    },
    {
        char: "P",
        bold: true
    },
    {
        char: "P",
        bold: true
    },
    {
        char: "A",
        bold: true
    },
    {
        char: "B",
        bold: false
    },
    {
        char: "L",
        bold: false
    },
    {
        char: "O",
        bold: false
    },
    {
        char: "C",
        bold: false
    },
    {
        char: "K",
        bold: false
    }
];
function BrandWordmark(param) {
    let { className = "" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
        initial: "hidden",
        animate: "visible",
        whileHover: "hover",
        className: "group relative inline-flex select-none items-center gap-2 ".concat(className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                variants: {
                    hidden: {
                        scale: 0,
                        rotate: -45,
                        opacity: 0
                    },
                    visible: {
                        scale: 1,
                        rotate: 0,
                        opacity: 1,
                        transition: {
                            type: "spring",
                            stiffness: 420,
                            damping: 24
                        }
                    },
                    hover: {
                        rotate: 90,
                        transition: {
                            type: "spring",
                            stiffness: 360,
                            damping: 20
                        }
                    }
                },
                className: "relative inline-block h-[9px] w-[9px] flex-shrink-0 rounded-[2px] bg-[#D71920]",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                    animate: {
                        opacity: [
                            0.45,
                            0,
                            0.45
                        ],
                        scale: [
                            1,
                            1.85,
                            1
                        ]
                    },
                    transition: {
                        duration: 3.2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    },
                    className: "absolute inset-0 rounded-[2px] bg-[#D71920]"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/BrandWordmark.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/BrandWordmark.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative inline-flex items-baseline overflow-hidden py-0.5 text-[16px] leading-none tracking-[0.16em] text-[#252525] md:text-[18px] md:tracking-[0.18em]",
                children: [
                    LETTERS.map((letter, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                            variants: {
                                hidden: {
                                    y: 12,
                                    opacity: 0
                                },
                                visible: {
                                    y: 0,
                                    opacity: 1,
                                    transition: {
                                        delay: 0.04 + idx * 0.028,
                                        duration: 0.36,
                                        ease: [
                                            0.22,
                                            1,
                                            0.36,
                                            1
                                        ]
                                    }
                                }
                            },
                            className: letter.bold ? "font-extrabold" : "font-medium",
                            children: letter.char
                        }, "".concat(letter.char, "-").concat(idx), false, {
                            fileName: "[project]/src/components/layout/BrandWordmark.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                        variants: {
                            hidden: {
                                scaleX: 0
                            },
                            visible: {
                                scaleX: 0
                            },
                            hover: {
                                scaleX: 1,
                                transition: {
                                    duration: 0.28,
                                    ease: [
                                        0.22,
                                        1,
                                        0.36,
                                        1
                                    ]
                                }
                            }
                        },
                        className: "absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#D71920]",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/BrandWordmark.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/BrandWordmark.tsx",
                lineNumber: 61,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/BrandWordmark.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = BrandWordmark;
var _c;
__turbopack_context__.k.register(_c, "BrandWordmark");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/Header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$BrandWordmark$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/BrandWordmark.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const DESKTOP_LINKS = [
    {
        href: "/shop",
        label: "Shop"
    },
    {
        href: "/explore",
        label: "Explore"
    },
    {
        href: "/categories",
        label: "Categories"
    },
    {
        href: "/about",
        label: "About"
    },
    {
        href: "/contact",
        label: "Contact"
    }
];
function Header() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { cartCount, wishlistCount, openCartDrawer, openSearch, isHydrated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "sticky top-0 z-40 w-full border-b border-brand-border bg-brand-white/95 backdrop-blur-md",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hidden bg-brand-charcoal px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-brand-white md:block",
                children: "Free Express Delivery on orders above ₹499 · Easy 7-Day Returns"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid h-14 grid-cols-[1fr_auto_1fr] items-center px-3 md:hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-start",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: openSearch,
                            className: "flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red",
                            "aria-label": "Search products",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                className: "h-[20px] w-[20px]",
                                strokeWidth: 1.8
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 39,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red",
                        "aria-label": "PEPPABLOCK Home",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$BrandWordmark$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandWordmark"], {}, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-end",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/wishlist",
                            className: "relative flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red",
                            "aria-label": "Wishlist (".concat(isHydrated ? wishlistCount : 0, " items)"),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                    className: "h-[20px] w-[20px]",
                                    strokeWidth: 1.8
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 57,
                                    columnNumber: 13
                                }, this),
                                isHydrated && wishlistCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold leading-none text-brand-white",
                                    children: wishlistCount
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 59,
                                    columnNumber: 15
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto hidden h-16 max-w-7xl items-center justify-between px-6 md:flex lg:px-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red",
                        "aria-label": "PEPPABLOCK Home",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$BrandWordmark$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BrandWordmark"], {}, void 0, false, {
                            fileName: "[project]/src/components/layout/Header.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Primary navigation",
                        className: "flex items-center gap-7 lg:gap-8",
                        children: DESKTOP_LINKS.map((link)=>{
                            const active = pathname === link.href || pathname.startsWith("".concat(link.href, "/"));
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: link.href,
                                className: "relative text-sm font-medium transition-colors ".concat(active ? "text-brand-red" : "text-brand-charcoal hover:text-brand-red"),
                                children: [
                                    link.label,
                                    active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-red",
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 97,
                                        columnNumber: 19
                                    }, this) : null
                                ]
                            }, link.href, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 86,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: openSearch,
                                className: "flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red",
                                "aria-label": "Search products",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "h-[21px] w-[21px]",
                                    strokeWidth: 1.8
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Header.tsx",
                                    lineNumber: 115,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/wishlist",
                                className: "relative flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red",
                                "aria-label": "Wishlist (".concat(isHydrated ? wishlistCount : 0, " items)"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                        className: "h-[21px] w-[21px]",
                                        strokeWidth: 1.8
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 123,
                                        columnNumber: 13
                                    }, this),
                                    isHydrated && wishlistCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold leading-none text-brand-white",
                                        children: wishlistCount
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 125,
                                        columnNumber: 15
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: openCartDrawer,
                                className: "relative flex h-10 w-10 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-red",
                                "aria-label": "Open shopping cart (".concat(isHydrated ? cartCount : 0, " items)"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                        className: "h-[21px] w-[21px]",
                                        strokeWidth: 1.8
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 137,
                                        columnNumber: 13
                                    }, this),
                                    isHydrated && cartCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-brand-red px-1 text-[10px] font-bold leading-none text-brand-white",
                                        children: cartCount
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Header.tsx",
                                        lineNumber: 139,
                                        columnNumber: 15
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Header.tsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Header.tsx",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Header.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Header.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_s(Header, "4QCYVfpVzgepDIb0UEi2NBWL4NY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/FloatingBottomNav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FloatingBottomNav",
    ()=>FloatingBottomNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/compass.js [app-client] (ecmascript) <export default as Compass>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.js [app-client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user.js [app-client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const NAV_ITEMS = [
    {
        href: "/",
        label: "Home",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"]
    },
    {
        href: "/explore",
        label: "Explore",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__["Compass"]
    },
    {
        href: "/wishlist",
        label: "Wishlist",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"]
    },
    {
        href: "/account",
        label: "Account",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"]
    },
    {
        href: "/cart",
        label: "Cart",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"]
    }
];
function FloatingBottomNav() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { cartCount, isHydrated } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(12px,env(safe-area-inset-bottom))] md:hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
            "aria-label": "Mobile floating navigation",
            className: "pointer-events-auto w-full max-w-[404px] rounded-[999px] border border-[#E5E5E5] bg-[#FFFFFF] p-1.5 shadow-[0_8px_28px_rgba(37,37,37,0.10)]",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "grid grid-cols-5 items-center gap-0.5",
                children: NAV_ITEMS.map((param)=>{
                    let { href, label, icon: Icon } = param;
                    const isActive = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith("".concat(href, "/"));
                    const showCartBadge = href === "/cart" && isHydrated && cartCount > 0;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "min-w-0",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>router.push(href),
                            "aria-current": isActive ? "page" : undefined,
                            "aria-label": showCartBadge ? "".concat(label, " (").concat(cartCount, " ").concat(cartCount === 1 ? "item" : "items", ")") : label,
                            className: "relative flex w-full flex-col items-center justify-center gap-0.5 rounded-[999px] py-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D71920]",
                            children: [
                                isActive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                    layoutId: "floating-nav-active-pill",
                                    className: "absolute inset-0 rounded-[999px] bg-[#FCE8E9]",
                                    transition: {
                                        type: "spring",
                                        stiffness: 460,
                                        damping: 36
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                                    lineNumber: 60,
                                    columnNumber: 21
                                }, this) : null,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative z-10 flex items-center justify-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            className: "h-[20px] w-[20px] transition-colors duration-200 ".concat(isActive ? "text-[#D71920]" : "text-[#858585]"),
                                            strokeWidth: isActive ? 2.2 : 1.75
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                                            lineNumber: 72,
                                            columnNumber: 21
                                        }, this),
                                        showCartBadge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                            initial: {
                                                scale: 0.7
                                            },
                                            animate: {
                                                scale: 1
                                            },
                                            transition: {
                                                duration: 0.18
                                            },
                                            className: "absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D71920] px-1 text-[9px] font-bold leading-none text-[#FFFFFF]",
                                            children: cartCount > 99 ? "99+" : cartCount
                                        }, cartCount, false, {
                                            fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                                            lineNumber: 80,
                                            columnNumber: 23
                                        }, this) : null
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                                    lineNumber: 71,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "relative z-10 truncate text-[10px] leading-tight transition-colors duration-200 ".concat(isActive ? "font-semibold text-[#D71920]" : "font-medium text-[#858585]"),
                                    children: label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                                    lineNumber: 92,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                            lineNumber: 48,
                            columnNumber: 17
                        }, this)
                    }, href, false, {
                        fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                        lineNumber: 47,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
                lineNumber: 36,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/FloatingBottomNav.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(FloatingBottomNav, "S6xyrq+ZRkdqfkz/vGP/RlnXLgc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = FloatingBottomNav;
var _c;
__turbopack_context__.k.register(_c, "FloatingBottomNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/cart/QuantitySelector.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuantitySelector",
    ()=>QuantitySelector
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/minus.js [app-client] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/cartService.ts [app-client] (ecmascript)");
"use client";
;
;
;
function QuantitySelector(param) {
    let { quantity, min = 1, max = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAX_ITEM_QUANTITY"], onChange, size = "md", disabled = false, label = "Item quantity" } = param;
    const buttonClass = size === "sm" ? "h-8 w-8" : "h-9 w-9";
    const textClass = size === "sm" ? "min-w-[26px] text-xs" : "min-w-[32px] text-sm";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "inline-flex items-center rounded-full border border-brand-border bg-brand-white",
        role: "group",
        "aria-label": label,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                disabled: disabled || quantity <= min,
                onClick: ()=>onChange(Math.max(min, quantity - 1)),
                "aria-label": "Decrease quantity",
                className: "flex ".concat(buttonClass, " items-center justify-center rounded-l-full text-brand-charcoal transition-colors hover:bg-brand-light-grey disabled:cursor-not-allowed disabled:opacity-35"),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                    className: "h-3.5 w-3.5",
                    strokeWidth: 2
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/QuantitySelector.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/cart/QuantitySelector.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "".concat(textClass, " text-center font-bold tabular-nums text-brand-charcoal"),
                "aria-live": "polite",
                children: quantity
            }, void 0, false, {
                fileName: "[project]/src/components/cart/QuantitySelector.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                disabled: disabled || quantity >= max,
                onClick: ()=>onChange(Math.min(max, quantity + 1)),
                "aria-label": "Increase quantity",
                className: "flex ".concat(buttonClass, " items-center justify-center rounded-r-full text-brand-charcoal transition-colors hover:bg-brand-light-grey disabled:cursor-not-allowed disabled:opacity-35"),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                    className: "h-3.5 w-3.5",
                    strokeWidth: 2
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/QuantitySelector.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/cart/QuantitySelector.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cart/QuantitySelector.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_c = QuantitySelector;
var _c;
__turbopack_context__.k.register(_c, "QuantitySelector");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/cart/CartItem.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartItem",
    ()=>CartItem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.js [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-client] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$QuantitySelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cart/QuantitySelector.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/cartService.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
function CartItem(param) {
    let { item, onQuantityChange, onRemove, onSaveForLater, compact = false } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "flex gap-4 ".concat(compact ? "py-4 first:pt-0" : "p-4 md:p-5"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: "/products/".concat(item.product.handle),
                className: "relative flex-shrink-0 overflow-hidden rounded-xl border border-brand-border bg-brand-light-grey ".concat(compact ? "h-20 w-20" : "h-24 w-24 sm:h-28 sm:w-28"),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    src: item.product.images[0].url,
                    alt: item.product.images[0].alt,
                    fill: true,
                    sizes: compact ? "80px" : "112px",
                    className: "object-cover"
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CartItem.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/cart/CartItem.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-w-0 flex-1 flex-col",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/products/".concat(item.product.handle),
                                        className: "font-semibold text-brand-charcoal transition-colors hover:text-brand-red ".concat(compact ? "line-clamp-2 text-sm" : "line-clamp-2 text-sm md:text-base"),
                                        children: compact ? item.product.shortTitle : item.product.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartItem.tsx",
                                        lineNumber: 46,
                                        columnNumber: 13
                                    }, this),
                                    item.variantLabel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-0.5 text-xs text-brand-grey",
                                        children: item.variantLabel
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartItem.tsx",
                                        lineNumber: 58,
                                        columnNumber: 15
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-xs font-medium text-brand-grey",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(item.unitPrice),
                                            " each"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/cart/CartItem.tsx",
                                        lineNumber: 63,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onRemove,
                                "aria-label": "Remove ".concat(item.product.shortTitle, " from cart"),
                                className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-brand-grey transition-colors hover:bg-brand-light-grey hover:text-brand-red",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                    className: "h-4 w-4",
                                    strokeWidth: 1.8
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartItem.tsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/cart/CartItem.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-auto flex flex-wrap items-center justify-between gap-2 pt-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$QuantitySelector$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QuantitySelector"], {
                                        quantity: item.quantity,
                                        onChange: onQuantityChange,
                                        size: compact ? "sm" : "md",
                                        label: "Quantity for ".concat(item.product.shortTitle)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartItem.tsx",
                                        lineNumber: 80,
                                        columnNumber: 13
                                    }, this),
                                    !compact ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: onSaveForLater,
                                        className: "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-brand-grey transition-colors hover:bg-brand-light-grey hover:text-brand-red",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                                className: "h-3.5 w-3.5",
                                                strokeWidth: 1.8
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                                lineNumber: 93,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden sm:inline",
                                                children: "Save for later"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                                lineNumber: 94,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/cart/CartItem.tsx",
                                        lineNumber: 88,
                                        columnNumber: 15
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-bold tabular-nums text-brand-charcoal md:text-base",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(item.lineTotal)
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/cart/CartItem.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    !compact ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onSaveForLater,
                        className: "mt-2 inline-flex w-fit items-center gap-1 text-[11px] font-medium text-brand-grey hover:text-brand-red sm:hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                className: "h-3 w-3",
                                strokeWidth: 1.8
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                lineNumber: 110,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Save for later"
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartItem.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/cart/CartItem.tsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cart/CartItem.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cart/CartItem.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c = CartItem;
var _c;
__turbopack_context__.k.register(_c, "CartItem");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/cart/EmptyCart.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EmptyCart",
    ()=>EmptyCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
;
;
;
function EmptyCart(param) {
    let { onActionClick, compact = false } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto flex max-w-md flex-col items-center justify-center text-center ".concat(compact ? "h-full px-4 py-10" : "rounded-2xl border border-brand-border bg-brand-light-grey px-6 py-16"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex h-20 w-20 items-center justify-center rounded-full border border-brand-border bg-brand-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                        className: "h-8 w-8 text-brand-grey",
                        strokeWidth: 1.5
                    }, void 0, false, {
                        fileName: "[project]/src/components/cart/EmptyCart.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute right-4 top-4 h-2.5 w-2.5 rounded-[2px] bg-brand-red",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cart/EmptyCart.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cart/EmptyCart.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "mt-5 text-lg font-bold tracking-tight text-brand-charcoal",
                children: "Your cart is empty"
            }, void 0, false, {
                fileName: "[project]/src/components/cart/EmptyCart.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mt-1.5 max-w-[260px] text-sm leading-relaxed text-brand-grey",
                children: "Discover thoughtfully selected kitchen, storage, and home essentials for everyday living."
            }, void 0, false, {
                fileName: "[project]/src/components/cart/EmptyCart.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-6 flex flex-wrap items-center justify-center gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/shop",
                        onClick: onActionClick,
                        className: "inline-flex items-center gap-2 rounded-full bg-brand-red px-6 py-3 text-sm font-bold text-brand-white transition-opacity hover:opacity-90",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "SHOP NOW"
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/EmptyCart.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/EmptyCart.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/cart/EmptyCart.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    !compact ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/explore",
                        onClick: onActionClick,
                        className: "inline-flex items-center rounded-full border border-brand-charcoal bg-brand-white px-5 py-3 text-sm font-semibold text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-brand-white",
                        children: "Explore Feed"
                    }, void 0, false, {
                        fileName: "[project]/src/components/cart/EmptyCart.tsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/cart/EmptyCart.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/cart/EmptyCart.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = EmptyCart;
var _c;
__turbopack_context__.k.register(_c, "EmptyCart");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/cart/CheckoutButton.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CheckoutButton",
    ()=>CheckoutButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.js [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.js [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/cartService.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function CheckoutButton(param) {
    let { onError, onBeforeNavigate, label = "PROCEED TO CHECKOUT", className = "" } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { cart, catalog, cartDiscount, showToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const submitGuardRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const handleCheckout = async ()=>{
        if (submitGuardRef.current || isSubmitting) return;
        submitGuardRef.current = true;
        setIsSubmitting(true);
        try {
            const preparation = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initiateShopifyCheckout"])(cart, catalog, cartDiscount === null || cartDiscount === void 0 ? void 0 : cartDiscount.code);
            onBeforeNavigate === null || onBeforeNavigate === void 0 ? void 0 : onBeforeNavigate();
            if (preparation.mode === "shopify") {
                window.location.assign(preparation.checkoutUrl);
            } else {
                router.push(preparation.checkoutUrl);
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : "Unable to start checkout right now. Please try again.";
            onError === null || onError === void 0 ? void 0 : onError(message);
            showToast(message);
        } finally{
            setIsSubmitting(false);
            submitGuardRef.current = false;
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        disabled: isSubmitting || cart.length === 0,
        onClick: handleCheckout,
        className: "inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-6 py-3.5 text-sm font-bold tracking-wide text-brand-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ".concat(className),
        children: isSubmitting ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "h-4 w-4 animate-spin"
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CheckoutButton.tsx",
                    lineNumber: 66,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Validating Cart..."
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CheckoutButton.tsx",
                    lineNumber: 67,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                    className: "h-3.5 w-3.5",
                    strokeWidth: 2.2
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CheckoutButton.tsx",
                    lineNumber: 71,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: label
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CheckoutButton.tsx",
                    lineNumber: 72,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CheckoutButton.tsx",
                    lineNumber: 73,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true)
    }, void 0, false, {
        fileName: "[project]/src/components/cart/CheckoutButton.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_s(CheckoutButton, "++jBnxjz09yvGxAo38AR5zC9W3U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = CheckoutButton;
var _c;
__turbopack_context__.k.register(_c, "CheckoutButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/cart/CartDrawer.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartDrawer",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-client] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$CartItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cart/CartItem.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$EmptyCart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cart/EmptyCart.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$CheckoutButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/cart/CheckoutButton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/cartService.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
function CartDrawer() {
    _s();
    const { isCartDrawerOpen, closeCartDrawer, resolvedCart, cartCount, cartSubtotal, cartDiscount, cartDiscountAmount, cartShipping, cartTotal, updateCartQuantity, removeFromCart, moveToWishlist } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartDrawer.useEffect": ()=>{
            if (!isCartDrawerOpen) return;
            const onKeyDown = {
                "CartDrawer.useEffect.onKeyDown": (e)=>{
                    if (e.key === "Escape") closeCartDrawer();
                }
            }["CartDrawer.useEffect.onKeyDown"];
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", onKeyDown);
            return ({
                "CartDrawer.useEffect": ()=>{
                    document.body.style.overflow = "";
                    window.removeEventListener("keydown", onKeyDown);
                }
            })["CartDrawer.useEffect"];
        }
    }["CartDrawer.useEffect"], [
        isCartDrawerOpen,
        closeCartDrawer
    ]);
    const discountedSubtotal = Math.max(0, cartSubtotal - cartDiscountAmount);
    const remainingForFreeShipping = Math.max(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FREE_SHIPPING_THRESHOLD"] - discountedSubtotal);
    const progressPct = Math.min(100, Math.round(discountedSubtotal / __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FREE_SHIPPING_THRESHOLD"] * 100));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: isCartDrawerOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-50 flex justify-end",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Shopping cart drawer",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    transition: {
                        duration: 0.2
                    },
                    className: "absolute inset-0 bg-brand-charcoal/40 backdrop-blur-[2px]",
                    onClick: closeCartDrawer
                }, void 0, false, {
                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                    lineNumber: 65,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].aside, {
                    initial: {
                        x: "100%"
                    },
                    animate: {
                        x: 0
                    },
                    exit: {
                        x: "100%"
                    },
                    transition: {
                        type: "spring",
                        stiffness: 380,
                        damping: 36
                    },
                    className: "relative z-10 flex h-full w-full max-w-md flex-col bg-brand-white shadow-2xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between border-b border-brand-border px-5 py-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                            className: "h-5 w-5 text-brand-charcoal",
                                            strokeWidth: 1.8
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 85,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-base font-semibold text-brand-charcoal",
                                            children: [
                                                "Your Cart (",
                                                cartCount,
                                                ")"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 89,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: closeCartDrawer,
                                    className: "flex h-9 w-9 items-center justify-center rounded-full text-brand-charcoal transition-colors hover:bg-brand-light-grey",
                                    "aria-label": "Close cart drawer",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "h-5 w-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 99,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 83,
                            columnNumber: 13
                        }, this),
                        resolvedCart.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-b border-brand-border bg-brand-light-grey px-5 py-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-medium text-brand-charcoal",
                                    children: remainingForFreeShipping === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "You unlocked",
                                            " ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                className: "text-brand-red",
                                                children: "free express delivery"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                lineNumber: 110,
                                                columnNumber: 23
                                            }, this),
                                            "!"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 108,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Add ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(remainingForFreeShipping)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                lineNumber: 117,
                                                columnNumber: 27
                                            }, this),
                                            " ",
                                            "more for free express delivery"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 116,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 106,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 h-1.5 w-full overflow-hidden rounded-full bg-brand-border",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: false,
                                        animate: {
                                            width: "".concat(progressPct, "%")
                                        },
                                        className: "h-full bg-brand-red",
                                        transition: {
                                            duration: 0.3
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 123,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 122,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 105,
                            columnNumber: 15
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto px-5 py-4",
                            children: resolvedCart.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$EmptyCart$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyCart"], {
                                compact: true,
                                onActionClick: closeCartDrawer
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                lineNumber: 136,
                                columnNumber: 17
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "divide-y divide-brand-border",
                                children: resolvedCart.map((item)=>{
                                    var _item_variantId;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$CartItem$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartItem"], {
                                        item: item,
                                        compact: true,
                                        onQuantityChange: (nextQty)=>updateCartQuantity(item.productId, nextQty, item.variantId),
                                        onRemove: ()=>removeFromCart(item.productId, item.variantId),
                                        onSaveForLater: ()=>moveToWishlist(item.productId, item.variantId)
                                    }, "".concat(item.productId, "-").concat((_item_variantId = item.variantId) !== null && _item_variantId !== void 0 ? _item_variantId : "default"), false, {
                                        fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                        lineNumber: 140,
                                        columnNumber: 21
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                lineNumber: 138,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 134,
                            columnNumber: 13
                        }, this),
                        resolvedCart.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-t border-brand-border bg-brand-white px-5 py-4 pb-safe",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2 text-sm",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between text-brand-grey",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Subtotal"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 168,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium tabular-nums text-brand-charcoal",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(cartSubtotal)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 167,
                                            columnNumber: 19
                                        }, this),
                                        cartDiscount && cartDiscountAmount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between text-xs font-semibold text-brand-red",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "Discount (",
                                                        cartDiscount.code,
                                                        ")"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 175,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "tabular-nums",
                                                    children: [
                                                        "−",
                                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(cartDiscountAmount)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 174,
                                            columnNumber: 21
                                        }, this) : null,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between text-brand-grey",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Shipping"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-medium tabular-nums text-brand-charcoal",
                                                    children: cartShipping === 0 ? "Free" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(cartShipping)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 183,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 181,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between border-t border-brand-border pt-2 text-base font-extrabold text-brand-charcoal",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Estimated Total"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 188,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "tabular-nums",
                                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(cartTotal)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                                    lineNumber: 189,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 187,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 166,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 flex flex-col gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$cart$2f$CheckoutButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckoutButton"], {
                                            onBeforeNavigate: closeCartDrawer
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 194,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/cart",
                                            onClick: closeCartDrawer,
                                            className: "w-full rounded-full border border-brand-border py-3 text-center text-sm font-medium text-brand-charcoal transition-colors hover:bg-brand-light-grey",
                                            children: "View Full Cart"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                            lineNumber: 195,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                                    lineNumber: 193,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/cart/CartDrawer.tsx",
                            lineNumber: 165,
                            columnNumber: 15
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/cart/CartDrawer.tsx",
                    lineNumber: 75,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/cart/CartDrawer.tsx",
            lineNumber: 58,
            columnNumber: 9
        }, this) : null
    }, void 0, false, {
        fileName: "[project]/src/components/cart/CartDrawer.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
_s(CartDrawer, "xaJXQEUKj8koJKntaDFbAdIVWag=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = CartDrawer;
var _c;
__turbopack_context__.k.register(_c, "CartDrawer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/productService.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllProducts",
    ()=>getAllProducts,
    "getBestsellers",
    ()=>getBestsellers,
    "getCategories",
    ()=>getCategories,
    "getFeaturedProduct",
    ()=>getFeaturedProduct,
    "getNewArrivals",
    ()=>getNewArrivals,
    "getProductByHandle",
    ()=>getProductByHandle,
    "getProductById",
    ()=>getProductById,
    "getProductsByCategory",
    ()=>getProductsByCategory,
    "getRelatedProducts",
    ()=>getRelatedProducts,
    "getTrendingProducts",
    ()=>getTrendingProducts,
    "searchProductsSync",
    ()=>searchProductsSync
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/products.ts [app-client] (ecmascript)");
;
async function getAllProducts() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"];
}
async function getCategories() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORIES"];
}
async function getProductByHandle(handle) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].find((p)=>p.handle === handle);
}
async function getProductById(id) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].find((p)=>p.id === id);
}
async function getFeaturedProduct() {
    var _MOCK_PRODUCTS_find;
    return (_MOCK_PRODUCTS_find = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].find((p)=>p.id === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FEATURED_PRODUCT_ID"])) !== null && _MOCK_PRODUCTS_find !== void 0 ? _MOCK_PRODUCTS_find : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"][0];
}
async function getProductsByCategory(category) {
    if (category === "all") return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"];
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].filter((p)=>p.collections.includes(category));
}
async function getTrendingProducts() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].filter((p)=>p.trending);
}
async function getBestsellers() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].filter((p)=>p.bestseller);
}
async function getNewArrivals() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].filter((p)=>p.newArrival);
}
async function getRelatedProducts(product) {
    let limit = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 4;
    const sameCategory = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].filter((p)=>p.id !== product.id && p.category === product.category);
    const others = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$products$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MOCK_PRODUCTS"].filter((p)=>p.id !== product.id && p.category !== product.category);
    return [
        ...sameCategory,
        ...others
    ].slice(0, limit);
}
function searchProductsSync(products, query) {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return products;
    return products.filter((p)=>p.title.toLowerCase().includes(trimmed) || p.shortTitle.toLowerCase().includes(trimmed) || p.subtitle.toLowerCase().includes(trimmed) || p.category.replace("-", " ").toLowerCase().includes(trimmed) || p.collections.some((c)=>c.replace("-", " ").toLowerCase().includes(trimmed)));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/search/SearchOverlay.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SearchOverlay",
    ()=>SearchOverlay
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productService.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/cartService.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const QUICK_TERMS = [
    "Oil Dispenser",
    "Kitchen",
    "Storage",
    "Glass Jars",
    "Frother",
    "Tumbler"
];
function SearchOverlay() {
    _s();
    const { isSearchOpen, closeSearch, catalog } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchOverlay.useEffect": ()=>{
            if (!isSearchOpen) return;
            const onKeyDown = {
                "SearchOverlay.useEffect.onKeyDown": (e)=>{
                    if (e.key === "Escape") closeSearch();
                }
            }["SearchOverlay.useEffect.onKeyDown"];
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", onKeyDown);
            const focusTimer = window.setTimeout({
                "SearchOverlay.useEffect.focusTimer": ()=>{
                    var _inputRef_current;
                    return (_inputRef_current = inputRef.current) === null || _inputRef_current === void 0 ? void 0 : _inputRef_current.focus();
                }
            }["SearchOverlay.useEffect.focusTimer"], 60);
            return ({
                "SearchOverlay.useEffect": ()=>{
                    document.body.style.overflow = "";
                    window.removeEventListener("keydown", onKeyDown);
                    window.clearTimeout(focusTimer);
                }
            })["SearchOverlay.useEffect"];
        }
    }["SearchOverlay.useEffect"], [
        isSearchOpen,
        closeSearch
    ]);
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SearchOverlay.useMemo[results]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchProductsSync"])(catalog, query)
    }["SearchOverlay.useMemo[results]"], [
        catalog,
        query
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: isSearchOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 z-50 flex flex-col",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "Search products",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: "absolute inset-0 bg-brand-charcoal/40 backdrop-blur-[2px]",
                    onClick: closeSearch
                }, void 0, false, {
                    fileName: "[project]/src/components/search/SearchOverlay.tsx",
                    lineNumber: 55,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        y: -24,
                        opacity: 0
                    },
                    animate: {
                        y: 0,
                        opacity: 1
                    },
                    exit: {
                        y: -24,
                        opacity: 0
                    },
                    transition: {
                        duration: 0.22,
                        ease: "easeOut"
                    },
                    className: "relative z-10 max-h-[85vh] w-full overflow-hidden border-b border-brand-border bg-brand-white shadow-xl",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto max-w-4xl px-4 py-4 md:px-6 md:py-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 rounded-full border border-brand-border bg-brand-light-grey px-4 py-2.5 focus-within:border-brand-charcoal",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                        className: "h-5 w-5 flex-shrink-0 text-brand-grey"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 73,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        ref: inputRef,
                                        type: "search",
                                        value: query,
                                        onChange: (e)=>setQuery(e.target.value),
                                        placeholder: "Search oil dispenser, storage jars, kitchen...",
                                        className: "w-full bg-transparent text-sm text-brand-charcoal placeholder:text-brand-grey focus:outline-none md:text-base"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 74,
                                        columnNumber: 17
                                    }, this),
                                    query ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setQuery(""),
                                        className: "rounded-full p-1 text-brand-grey hover:text-brand-charcoal",
                                        "aria-label": "Clear search query",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                            lineNumber: 89,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 83,
                                        columnNumber: 19
                                    }, this) : null,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: closeSearch,
                                        className: "ml-1 rounded-full border border-brand-border bg-brand-white px-3 py-1 text-xs font-medium text-brand-charcoal hover:bg-brand-light-grey",
                                        children: "Close"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 92,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                lineNumber: 72,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4 flex flex-wrap items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-medium text-brand-grey",
                                        children: "Popular:"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 103,
                                        columnNumber: 17
                                    }, this),
                                    QUICK_TERMS.map((term)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setQuery(term),
                                            className: "rounded-full border border-brand-border bg-brand-white px-3 py-1 text-xs font-medium text-brand-charcoal transition-colors hover:border-brand-red hover:text-brand-red",
                                            children: term
                                        }, term, false, {
                                            fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                            lineNumber: 107,
                                            columnNumber: 19
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                lineNumber: 102,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-5 max-h-[55vh] overflow-y-auto pb-2",
                                children: [
                                    results.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-xl border border-brand-border bg-brand-light-grey px-6 py-10 text-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-semibold text-brand-charcoal",
                                                children: [
                                                    "No products matched “",
                                                    query,
                                                    "”"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                lineNumber: 122,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-xs text-brand-grey",
                                                children: "Try searching for “kitchen”, “storage”, or “glass”."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                lineNumber: 125,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 121,
                                        columnNumber: 19
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
                                        children: results.slice(0, 6).map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/products/".concat(product.handle),
                                                onClick: closeSearch,
                                                className: "group flex items-center gap-3.5 rounded-xl border border-brand-border bg-brand-white p-2.5 transition-colors hover:border-brand-charcoal",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-brand-light-grey",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            src: product.images[0].url,
                                                            alt: product.images[0].alt,
                                                            fill: true,
                                                            sizes: "64px",
                                                            className: "object-cover"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                            lineNumber: 139,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                        lineNumber: 138,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "min-w-0 flex-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "truncate text-sm font-semibold text-brand-charcoal group-hover:text-brand-red",
                                                                children: product.shortTitle
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                                lineNumber: 148,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs capitalize text-brand-grey",
                                                                children: product.category.replace("-", " ")
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                                lineNumber: 151,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-0.5 text-sm font-semibold text-brand-charcoal",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$cartService$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatINR"])(product.price)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                                lineNumber: 154,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                        lineNumber: 147,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "mr-1 h-4 w-4 flex-shrink-0 text-brand-grey transition-transform group-hover:translate-x-0.5 group-hover:text-brand-red"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                        lineNumber: 158,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, product.id, true, {
                                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                lineNumber: 132,
                                                columnNumber: 23
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 130,
                                        columnNumber: 19
                                    }, this),
                                    query.trim() && results.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-4 text-center",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/shop?q=".concat(encodeURIComponent(query.trim())),
                                            onClick: closeSearch,
                                            className: "inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red hover:underline",
                                            children: [
                                                "View all ",
                                                results.length,
                                                " results",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "h-3.5 w-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                                    lineNumber: 172,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                            lineNumber: 166,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                        lineNumber: 165,
                                        columnNumber: 19
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/search/SearchOverlay.tsx",
                                lineNumber: 119,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/search/SearchOverlay.tsx",
                        lineNumber: 70,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/search/SearchOverlay.tsx",
                    lineNumber: 63,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/search/SearchOverlay.tsx",
            lineNumber: 49,
            columnNumber: 9
        }, this) : null
    }, void 0, false, {
        fileName: "[project]/src/components/search/SearchOverlay.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_s(SearchOverlay, "T+ThQiE0JVNNb9GUrHQLX0wxi9A=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = SearchOverlay;
var _c;
__turbopack_context__.k.register(_c, "SearchOverlay");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/Toast.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function Toast() {
    _s();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: toast ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
            initial: {
                opacity: 0,
                y: 18
            },
            animate: {
                opacity: 1,
                y: 0
            },
            exit: {
                opacity: 0,
                y: 12
            },
            transition: {
                duration: 0.2
            },
            role: "status",
            "aria-live": "polite",
            className: "pointer-events-none fixed bottom-24 left-1/2 z-[60] flex max-w-[90vw] -translate-x-1/2 items-center gap-2 rounded-full bg-brand-charcoal px-4 py-2.5 text-xs font-medium text-brand-white shadow-lg md:bottom-6 md:text-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                    className: "h-4 w-4 flex-shrink-0 text-brand-red"
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Toast.tsx",
                    lineNumber: 24,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "truncate",
                    children: toast.text
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/Toast.tsx",
                    lineNumber: 25,
                    columnNumber: 11
                }, this)
            ]
        }, toast.id, true, {
            fileName: "[project]/src/components/ui/Toast.tsx",
            lineNumber: 14,
            columnNumber: 9
        }, this) : null
    }, void 0, false, {
        fileName: "[project]/src/components/ui/Toast.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_s(Toast, "jY7fbNftna0EfP0NUj2l5jJzTaQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = Toast;
var _c;
__turbopack_context__.k.register(_c, "Toast");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_6e3bef5a._.js.map