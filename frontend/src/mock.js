// Mock data for Chicken Coma restaurant

export const restaurantInfo = {
  name: "Chicken Coma",
  rating: 4.7,
  reviewCount: 241,
  priceRange: "€10-20",
  location: "Prenzlauer Berg, Berlin",
  address: "Wichertstraße 18, 10439 Berlin",
  phone: "+49 30 1234 5678",
  email: "hello@chickencoma.berlin",
  hours: "Wednesday to Sunday: 12:00 - 21:30",
  hoursClosed: "Closed Monday & Tuesday",
  description: "Authentic Korean fried chicken with thin, crispy coating. All boneless, no greasy hands, no hassle."
};

export const socialMedia = {
  tiktok: "https://www.tiktok.com/@chickencoma",
  instagram: "https://www.instagram.com/chickencoma",
  facebook: "https://www.facebook.com/chickencoma"
};

export const deliveryPlatforms = [
  { name: "Uber Eats", url: "https://www.ubereats.com/de-en/store/chicken-coma/eTTTkf9QWHiB-RgipQlFjQ", icon: "UtensilsCrossed" },
  { name: "Lieferando", url: "https://www.lieferando.de/en/menu/chicken-coma", icon: "Bike" },
  { name: "Wolt", url: "https://wolt.com/en/deu/berlin/restaurant/chicken-coma", icon: "ShoppingBag" }
];

export const menuCategories = [
  {
    id: "fried-chicken-no-sauce",
    title: "Fried Chicken - Without Sauces",
    description: "Crispy, golden perfection. Our signature thin coating.",
    items: [
      {
        id: 1,
        name: "Korean Fried Chicken",
        allergens: "A,G",
        description: "Crispy Korean Fried Chicken with our signature thin coating",
        price: 11.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800",
        hasVariants: true,
        variants: [
          { value: "thighs", label: "Thighs (boneless) - 400g" },
          { value: "wings", label: "Wings (with bones) - 400g" },
          { value: "mix", label: "Mix (Thighs & Wings) - 400g" }
        ]
      },
      {
        id: 5,
        name: "Plant Based Chicken",
        allergens: "A,F,J",
        description: "Soy-based vegan fried chicken with mushrooms (200g)",
        price: 11.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800",
        vegan: true
      }
    ]
  },
  {
    id: "fried-chicken-with-sauce",
    title: "Fried Chicken - With Sauces",
    description: "Choose between Korean Fried Chicken and Plant Based Chicken. All sauces can be prepared separately.",
    note: "Available with your choice of: Thighs (boneless), Wings (with bones), Mix (Thighs & Wings), or Plant Based",
    items: [
      {
        id: 6,
        name: "Yang Nyum Chicken",
        allergens: "A,C,F,G,K",
        description: "Ketchup-based sweet and sour sauce, mildly spicy",
        price: 13.00,
        spicyLevel: 1,
        vegan: true,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
      },
      {
        id: 7,
        name: "Hot King Chicken",
        allergens: "A,C,F,G,K",
        description: "Very spicy sauce made with fresh chillies",
        price: 13.00,
        spicyLevel: 3,
        vegan: true,
        image: "https://images.unsplash.com/photo-1562967916-7a8d2f6de51b?w=800"
      },
      {
        id: 8,
        name: "Gangjang Chicken",
        allergens: "A,F,K",
        description: "Soy sauce-based sweet and sour sauce",
        price: 13.00,
        spicyLevel: 0,
        vegan: true,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
      },
      {
        id: 9,
        name: "Smoky Bulgogi Chicken",
        allergens: "A,F,G,K",
        description: "Savory and sweet traditional Korean marinade",
        price: 13.00,
        spicyLevel: 0,
        vegan: true,
        image: "https://images.unsplash.com/photo-1606505407097-36084b8c2b87?w=800"
      },
      {
        id: 10,
        name: "Dong Po Rou Chicken",
        allergens: "A,F,K",
        description: "Soy sauce-based aromatic, sweet and savory sauce",
        price: 13.00,
        spicyLevel: 0,
        vegan: true,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
      },
      {
        id: 11,
        name: "Honey Butter Chicken",
        allergens: "A,G",
        description: "Smooth honey-garlic butter glaze sauce",
        price: 13.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800"
      },
      {
        id: 12,
        name: "Cream & Sprinkle Chicken",
        allergens: "A,G",
        description: "Creamy, savory sauce with grilled cheese",
        price: 13.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
      }
    ]
  },
  {
    id: "combo-menu",
    title: "Combo Menu",
    description: "Choose from: Thighs (250g), Wings (250g), Mix (Thighs & Wings 240g), Plant Based (200g). Served with potato fries or rice.",
    items: [
      {
        id: 13,
        name: "Combo Without Sauce",
        allergens: "A,G",
        description: "Your choice of chicken + fries or rice",
        price: 11.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
      },
      {
        id: 14,
        name: "Combo With Sauce",
        allergens: "A,C,F,G,K",
        description: "Your choice of chicken with sauce + fries or rice",
        price: 13.00,
        spicyLevel: 0,
        note: "Allergens vary by sauce: A,G for Honey Butter, A,F,K for soy-based sauces",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800"
      }
    ]
  },
  {
    id: "rice-dishes",
    title: "Rice Dishes",
    description: "Plant-based option available.",
    items: [
      {
        id: 15,
        name: "Chi Bap",
        allergens: "A,C,F,G,K",
        description: "Crispy fried chicken rice bowl with veg strips, sweet-marinated onions, corn, and sauce",
        price: 13.00,
        spicyLevel: 3,
        image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800"
      },
      {
        id: 16,
        name: "Dak Galbi",
        allergens: "A,F,K",
        description: "Pan-fried chicken, marinated in a savory-sweet bulgogi sauce, with onion cabbage, spring onions, and sesame",
        price: 13.00,
        spicyLevel: 2,
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800"
      },
      {
        id: 17,
        name: "Dak Bulgogi",
        allergens: "A,F,K",
        description: "Pan-fried chicken, marinated in a savory-sweet bulgogi sauce, with green pepper, served with dipping sauce of your choice",
        price: 13.00,
        spicyLevel: 2,
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800"
      }
    ]
  },
  {
    id: "salads",
    title: "Salads",
    description: "Plant-based option available.",
    items: [
      {
        id: 18,
        name: "Chico Salad",
        allergens: "A,J",
        description: "Fried chicken with fresh green salad, cherry tomatoes, and honey mustard dressing",
        price: 10.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
      },
      {
        id: 19,
        name: "Yuzu Salad",
        allergens: "A,I",
        description: "Fried chicken with fresh green salad, cherry tomatoes, and sweet-citrusy yuzu dressing",
        price: 10.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
      },
      {
        id: 20,
        name: "Mini Salad",
        allergens: "A,J",
        description: "Fresh green side salad with cherry tomatoes. Choice of Chico dressing or Yuzu dressing",
        price: 4.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800"
      }
    ]
  },
  {
    id: "sides",
    title: "Sides",
    description: "Perfect accompaniments to your chicken.",
    items: [
      {
        id: 21,
        name: "Potato Fries",
        allergens: "",
        description: "",
        price: 3.80,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800"
      },
      {
        id: 22,
        name: "Fried Veggie Mandu",
        allergens: "A,F",
        description: "(15 St.) Korean-style dumplings",
        price: 7.20,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800"
      },
      {
        id: 23,
        name: "Vegetable Pickles",
        allergens: "",
        description: "",
        price: 2.20,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800"
      },
      {
        id: 24,
        name: "Kimchi",
        allergens: "A,F,K",
        description: "Vegan",
        price: 2.50,
        spicyLevel: 0,
        vegan: true,
        image: "https://images.unsplash.com/photo-1568209865332-a15790aed756?w=800"
      },
      {
        id: 25,
        name: "Coleslaw",
        allergens: "C,J",
        description: "",
        price: 2.50,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1588347818036-e971315c8ae4?w=800"
      },
      {
        id: 26,
        name: "Edamame",
        allergens: "F",
        description: "",
        price: 2.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1583897386663-0c83c1e16424?w=800"
      },
      {
        id: 27,
        name: "Rice",
        allergens: "",
        description: "",
        price: 2.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800"
      }
    ]
  },
  {
    id: "drinks",
    title: "Drinks",
    description: "Refresh yourself with our selection of beverages.",
    subcategories: ["Non-Alcoholic", "Tea", "Alcoholic"],
    items: [
      {
        id: 28,
        name: "Matcha Tiramisu",
        allergens: "A,C,G",
        description: "Smooth and creamy (without alcohol)",
        price: 3.50,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800"
      },
      {
        id: 29,
        name: "SpreeQuell Mineralwasser",
        allergens: "",
        description: "Still / Sparkling (0.3l)",
        price: 2.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 30,
        name: "Coca-Cola",
        allergens: "",
        description: "(0.2l)",
        price: 2.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 31,
        name: "Coca-Cola Zero",
        allergens: "",
        description: "(0.2l)",
        price: 2.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 32,
        name: "Sprite",
        allergens: "",
        description: "(0.2l)",
        price: 2.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 33,
        name: "Fanta Orange",
        allergens: "",
        description: "(0.2l)",
        price: 2.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 34,
        name: "Bauer Apfelschorle",
        allergens: "",
        description: "(0.33l)",
        price: 3.60,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 35,
        name: "LemonAid Ice Tea",
        allergens: "",
        description: "Peach / Mango & Pineapple (0.33l)",
        price: 3.60,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 36,
        name: "Yuzu Fizz",
        allergens: "",
        description: "Carbonated with honey-yuzu and ice (0.2l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 37,
        name: "Ginger Fizz",
        allergens: "",
        description: "Carbonated with honey-ginger and ice (0.2l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 38,
        name: "Plum Fizz",
        allergens: "",
        description: "Sweet and slightly sour with green plums and ice (0.2l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Non-Alcoholic",
        image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800"
      },
      {
        id: 39,
        name: "Ginger Honey Tea",
        allergens: "",
        description: "Aromatic, soothing Korean honey-ginger tea (0.2l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Tea",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800"
      },
      {
        id: 40,
        name: "Yuzu Honey Tea",
        allergens: "",
        description: "Citrusy honey-yuzu tea (0.2l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Tea",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800"
      },
      {
        id: 41,
        name: "Plum Tea",
        allergens: "",
        description: "Sweet and slightly sour with green plums tea (0.2l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Tea",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800"
      },
      {
        id: 42,
        name: "Warsteiner Pilsner",
        allergens: "",
        description: "(0.33l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Alcoholic",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800"
      },
      {
        id: 43,
        name: "Oettinger Hell",
        allergens: "",
        description: "(0.33l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Alcoholic",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800"
      },
      {
        id: 44,
        name: "König Ludwig Weißbier",
        allergens: "",
        description: "(0.5l)",
        price: 4.00,
        spicyLevel: 0,
        subcategory: "Alcoholic",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800"
      },
      {
        id: 45,
        name: "Warsteiner Naturradler",
        allergens: "",
        description: "(0.33l)",
        price: 3.60,
        spicyLevel: 0,
        subcategory: "Alcoholic",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800"
      },
      {
        id: 46,
        name: "Warsteiner Alkoholfrei",
        allergens: "",
        description: "(0.33l)",
        price: 3.60,
        spicyLevel: 0,
        subcategory: "Alcoholic",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800"
      },
      {
        id: 47,
        name: "Aperol Spritz",
        allergens: "",
        description: "(0.2l)",
        price: 7.00,
        spicyLevel: 0,
        subcategory: "Alcoholic",
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800"
      }
    ]
  },
  {
    id: "soju-makgeolli",
    title: "Soju & Makgeolli",
    description: "Traditional Korean alcoholic beverages.",
    items: [
      {
        id: 48,
        name: "Soju",
        allergens: "",
        description: "(360 ml, 0.2l)",
        price: 11.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=800"
      },
      {
        id: 49,
        name: "Fruit Soju",
        allergens: "",
        description: "Grapefruit / Peach (360 ml, 0.2l)",
        price: 11.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=800"
      },
      {
        id: 50,
        name: "Makgeolli",
        allergens: "",
        description: "Korean rice wine (750 ml, 0.75l)",
        price: 11.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1589919151583-d4fcb0d0c00c?w=800"
      }
    ]
  },
  {
    id: "sauces",
    title: "Dipping Sauces",
    description: "Extra sauces to customize your meal.",
    items: [
      {
        id: 51,
        name: "Chili Mayo",
        allergens: "C",
        description: "",
        price: 2.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=800"
      },
      {
        id: 52,
        name: "Onion Mayo",
        allergens: "C",
        description: "",
        price: 2.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=800"
      },
      {
        id: 53,
        name: "Jalapeño Mayo",
        allergens: "C",
        description: "",
        price: 2.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=800"
      },
      {
        id: 54,
        name: "Creamy Yogurt",
        allergens: "C,G",
        description: "",
        price: 2.00,
        spicyLevel: 0,
        image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=800"
      }
    ]
  }
];

// Allergen Legend
export const allergenLegend = {
  main: [
    { code: "A", name: "Glutenhaltiges Getreide" },
    { code: "B", name: "Krebstiere" },
    { code: "C", name: "Eier" },
    { code: "D", name: "Fisch" },
    { code: "E", name: "Erdnüsse" },
    { code: "F", name: "Soja" },
    { code: "G", name: "Milch" },
    { code: "H", name: "Schalenfrüchte" },
    { code: "I", name: "Sellerie" },
    { code: "J", name: "Senf" },
    { code: "K", name: "Sesamsamen" },
    { code: "L", name: "Schwefeldioxid und Sulfite" }
  ],
  additives: [
    { code: "M-1", name: "Konservierungsmittel" },
    { code: "M-2", name: "Farbstoff" },
    { code: "M-3", name: "Antioxidationsmittel" },
    { code: "N-1", name: "Süßungsmittel" },
    { code: "N-2", name: "Phosphat" },
    { code: "N-3", name: "Koffeinhaltig" },
    { code: "N-4", name: "Chininhaltig" },
    { code: "N-5", name: "Geschmacksverstärker" }
  ]
};

// Spicy level legend
export const spicyLegend = [
  { level: 0, label: "Not Spicy", icon: "" },
  { level: 1, label: "Mild", icon: "🌶️" },
  { level: 2, label: "Medium", icon: "🌶️🌶️" },
  { level: 3, label: "Very Spicy", icon: "🌶️🌶️🌶️" }
];

export const featuredItems = [
  {
    id: 6,
    name: "Yang Nyum Chicken",
    description: "Our signature ketchup-based sweet & sour, spicy glaze",
    price: 13,
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800",
    badge: "Bestseller"
  },
  {
    id: 11,
    name: "Honey Butter Chicken",
    description: "Smooth honey-garlic butter glaze",
    price: 13,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800",
    badge: "Customer Favorite"
  },
  {
    id: 5,
    name: "Plant Based Chicken",
    description: "Vegan option with the same crispy coating",
    price: 11,
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800",
    badge: "Vegan"
  }
];

export const reviews = [
  {
    id: 1,
    author: "Sarah M.",
    rating: 5,
    text: "Best Food, Best Service, would eat here every day if I could.",
    date: "2 weeks ago"
  },
  {
    id: 2,
    author: "Marcus L.",
    rating: 5,
    text: "Chicken's got a thin, crispy coating, all boneless no greasy hands, no hassle.",
    date: "1 month ago"
  },
  {
    id: 3,
    author: "Julia K.",
    rating: 5,
    text: "For this price, the portion is insane. One of the few spots in Berlin that actually delivers.",
    date: "3 weeks ago"
  },
  {
    id: 4,
    author: "Tim B.",
    rating: 4,
    text: "Amazing Korean fried chicken! The crispy coating is perfection. Generous portions too.",
    date: "1 week ago"
  },
  {
    id: 5,
    author: "Anna S.",
    rating: 5,
    text: "The vegan chicken option is incredible! Can't believe it's not meat. Will definitely come back.",
    date: "2 days ago"
  }
];

export const galleryImages = [
  { id: 1, url: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800", alt: "Korean Fried Chicken" },
  { id: 2, url: "https://images.unsplash.com/photo-1562967916-7a8d2f6de51b?w=800", alt: "Spicy Chicken" },
  { id: 3, url: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800", alt: "Honey Butter Chicken" },
  { id: 4, url: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800", alt: "Rice Bowl" },
  { id: 5, url: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800", alt: "Dak Galbi" },
  { id: 6, url: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=800", alt: "Korean Dumplings" },
  { id: 7, url: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800", alt: "Pickled Vegetables" },
  { id: 8, url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800", alt: "Crispy Fries" }
];