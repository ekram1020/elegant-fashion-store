import type { Product } from "@/types";

export const MOCK_PRODUCTS: Product[] = [
    {
        id: "1",
        name: {
            en: "Ethereal Silk Abaya",
            ar: "عباية حريرية أثيرية"
        },
        description: {
            en: "Handcrafted from premium Japanese silk with delicate embroidery.",
            ar: "مصنوعة يدوياً من الحرير الياباني الفاخر مع تطريز دقيق."
        },
        price: 129.99,
        compareAtPrice: 159.99,
        currency: "USD",
        images: [
            {
                id: "img1",
                url: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=2787&auto=format&fit=crop",
                alt: { en: "Silk Abaya Front", ar: "واجهة العباية الحريرية" },
                isPrimary: true,
                order: 1
            }
        ],
        category: {
            id: "cat1",
            name: { en: "Abayas", ar: "عبايات" },
            slug: "abayas"
        },
        sizes: [
            { id: "s1", name: "Small", value: "S", inStock: true },
            { id: "s2", name: "Medium", value: "M", inStock: true },
            { id: "s3", name: "Large", value: "L", inStock: false }
        ],
        colors: [
            { id: "c1", name: { en: "Nude", ar: "نيود" }, hexCode: "#EADDD7", inStock: true },
            { id: "c2", name: { en: "Sage", ar: "سيدج" }, hexCode: "#86A789", inStock: true }
        ],
        inStock: true,
        stockQuantity: 15,
        sku: "AB-001",
        tags: ["silk", "embroidery", "luxury"],
        rating: { average: 4.8, count: 24, reviews: [] },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isNew: true,
        isBestseller: true
    },
    {
        id: "2",
        name: {
            en: "Minimalist Linen Dress",
            ar: "فستان كتان بسيط"
        },
        description: {
            en: "Breathable linen dress perfect for summer days.",
            ar: "فستان كتان يسمح بمرور الهواء مثالي لأيام الصيف."
        },
        price: 89.99,
        currency: "USD",
        images: [
            {
                id: "img2",
                url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=2836&auto=format&fit=crop",
                alt: { en: "Linen Dress", ar: "فستان كتان" },
                isPrimary: true,
                order: 1
            }
        ],
        category: {
            id: "cat2",
            name: { en: "Dresses", ar: "فساتين" },
            slug: "dresses"
        },
        sizes: [
            { id: "s1", name: "Small", value: "S", inStock: true },
            { id: "s2", name: "Medium", value: "M", inStock: true }
        ],
        colors: [
            { id: "c3", name: { en: "White", ar: "أبيض" }, hexCode: "#FFFFFF", inStock: true }
        ],
        inStock: true,
        stockQuantity: 42,
        sku: "DR-002",
        tags: ["linen", "summer", "minimalist"],
        rating: { average: 4.5, count: 18, reviews: [] },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: "3",
        name: {
            en: "Textured Chiffon Hijab",
            ar: "حجاب شيفون مزخرف"
        },
        description: {
            en: "Lightweight chiffon hijab with a subtle texture.",
            ar: "حجاب شيفون خفيف الوزن مع نسيج رقيق."
        },
        price: 24.99,
        currency: "USD",
        images: [
            {
                id: "img3",
                url: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2070&auto=format&fit=crop",
                alt: { en: "Chiffon Hijab", ar: "حجاب شيفون" },
                isPrimary: true,
                order: 1
            }
        ],
        category: {
            id: "cat3",
            name: { en: "Hijabs", ar: "حجابات" },
            slug: "hijabs"
        },
        sizes: [
            { id: "s4", name: "One Size", value: "OS", inStock: true }
        ],
        colors: [
            { id: "c4", name: { en: "Mocha", ar: "موكا" }, hexCode: "#977669", inStock: true },
            { id: "c1", name: { en: "Nude", ar: "نيود" }, hexCode: "#EADDD7", inStock: true }
        ],
        inStock: true,
        stockQuantity: 100,
        sku: "HJ-003",
        tags: ["chiffon", "daily", "essentials"],
        rating: { average: 4.9, count: 156, reviews: [] },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        isBestseller: true
    },
    {
        id: "4",
        name: {
            en: "Pleated Maxi Skirt",
            ar: "تنورة ماكسي بطيات"
        },
        description: {
            en: "Elegant pleated maxi skirt suitable for formal occasions.",
            ar: "تنورة ماكسي بطيات أنيقة مناسبة للمناسبات الرسمية."
        },
        price: 65.50,
        compareAtPrice: 85.00,
        currency: "USD",
        images: [
            {
                id: "img4",
                url: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=2664&auto=format&fit=crop",
                alt: { en: "Pleated Skirt", ar: "تنورة بطيات" },
                isPrimary: true,
                order: 1
            }
        ],
        category: {
            id: "cat4",
            name: { en: "Skirts", ar: "تنانير" },
            slug: "skirts"
        },
        sizes: [
            { id: "s1", name: "Small", value: "S", inStock: false },
            { id: "s2", name: "Medium", value: "M", inStock: true },
            { id: "s3", name: "Large", value: "L", inStock: true }
        ],
        colors: [
            { id: "c5", name: { en: "Black", ar: "أسود" }, hexCode: "#000000", inStock: true }
        ],
        inStock: true,
        stockQuantity: 8,
        sku: "SK-004",
        tags: ["pleated", "formal", "modest"],
        rating: { average: 4.2, count: 12, reviews: [] },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];
