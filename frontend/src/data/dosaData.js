export const DOSA_JUNCTION_DATA = {
  id: "dosa-junction",
  name: "Dosa Junction",
  brandTitle: "DOSA JUNCTION BY CHAAP JUNCTION",
  tagline: "Authentic South Indian & Quick Bites • Pure Veg Delights",
  theme: {
    primary: "text-emerald-500",
    bgGradient: "from-emerald-950 via-neutral-900 to-black",
    accentBg: "bg-emerald-600 hover:bg-emerald-500",
    accentBorder: "border-emerald-600",
    pillActive: "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-900/40",
    badge: "bg-emerald-950/80 text-emerald-300 border border-emerald-800/60",
    glow: "shadow-glow-green"
  },
  categories: [
    { id: "all", name: "All Items", icon: "Sparkles" },
    { id: "dosa", name: "Dosa", icon: "Utensils", subtitle: "Golden crispy crepes served with sambar & chutneys" },
    { id: "idli-vada", name: "Idli & Vada", icon: "Soup", subtitle: "Steamed fluffy idlis & crispy medu vadas" },
    { id: "uttappams", name: "Uttappam's", icon: "Layers", subtitle: "Thick savory South Indian pancakes" },
    { id: "pav-bhaji-bhature", name: "Pav Bhaji / Bhature", icon: "Flame", subtitle: "Mumbai Pav Bhaji, Chhole Bhature & Kulche" },
    { id: "maggi", name: "Maggi", icon: "Wheat", subtitle: "Hot comfort noodles with vegetables & butter" },
    { id: "cold-drinks", name: "Cold Drinks", icon: "Sparkles", subtitle: "Chilled beverages & packaged water" }
  ],
  items: [
    // Dosa
    {
      id: "dj-1",
      name: "Plain Dosa",
      category: "dosa",
      pricing: { full: 100, fullLabel: "Full" },
      description: "Golden crispy fermented rice and lentil crepe served with aromatic sambar and fresh coconut chutney.",
      tags: ["Crispy", "Traditional"],
      isBestseller: true
    },
    {
      id: "dj-2",
      name: "Masala Dosa",
      category: "dosa",
      pricing: { full: 110, fullLabel: "Full" },
      description: "Crisp golden crepe stuffed with classic tempered mustard seed and potato onion masala.",
      tags: ["Classic", "Favorite"],
      isBestseller: true
    },
    {
      id: "dj-3",
      name: "Mysor Masala Dosa",
      category: "dosa",
      pricing: { full: 160, fullLabel: "Full" },
      description: "Smothered inside with spicy red garlic chili chutney and filled with flavorful aloo masala.",
      tags: ["Mysore Special", "Spicy Red Chutney"],
      isBestseller: true
    },
    {
      id: "dj-4",
      name: "Spl. Butter Masala Dosa (Amul)",
      category: "dosa",
      pricing: { full: 120, fullLabel: "Full" },
      description: "Roasted to a golden crisp with pure Amul butter and filled with spiced potato masala.",
      tags: ["Amul Butter", "Rich Crisp"],
      isBestseller: true
    },
    {
      id: "dj-5",
      name: "Spl. Onion Butter Masala Dosa (Amul)",
      category: "dosa",
      pricing: { full: 140, fullLabel: "Full" },
      description: "Loaded with chopped sweet onions, Amul butter and savoury seasoned potato filling.",
      tags: ["Onion Crunch", "Amul Butter"]
    },
    {
      id: "dj-6",
      name: "Spl. Paneer Butter Masala Dosa",
      category: "dosa",
      pricing: { full: 180, fullLabel: "Full" },
      description: "Generously stuffed with spiced paneer crumble, onions, coriander and rich butter.",
      tags: ["Paneer Loaded", "Chef Special"],
      isBestseller: true
    },
    {
      id: "dj-7",
      name: "Spl. Rava Masala Dosa (Amul)",
      category: "dosa",
      pricing: { full: 170, fullLabel: "Full" },
      description: "Crispy lacy semolina crepe tempered with black peppercorns, cumin, ginger and potato masala.",
      tags: ["Lacy Crisp", "Rava Special"]
    },
    {
      id: "dj-8",
      name: "Spl. Rava Onion Masala Dosa (Amul)",
      category: "dosa",
      pricing: { full: 180, fullLabel: "Full" },
      description: "Signature semolina dosa infused with roasted onions, green chilies and savory aloo filling.",
      tags: ["Rava Onion", "Amul Butter"]
    },

    // Idli & Vada
    {
      id: "dj-9",
      name: "Idli Sambar (2 Pcs.)",
      category: "idli-vada",
      pricing: { full: 90, fullLabel: "2 Pcs" },
      description: "Fluffy, cloud-soft steamed savory rice-lentil cakes served hot with drumstick sambar and chutneys.",
      tags: ["Steamed", "Healthy", "Light"],
      isBestseller: true
    },
    {
      id: "dj-10",
      name: "Vada Sambar (2 Pcs.)",
      category: "idli-vada",
      pricing: { full: 90, fullLabel: "2 Pcs" },
      description: "Crispy golden medu vadas with a tender soft interior, dunked in fragrant piping hot sambar.",
      tags: ["Crispy", "Traditional"]
    },
    {
      id: "dj-11",
      name: "Spl. Butter Fry Masala Idli",
      category: "idli-vada",
      pricing: { full: 150, fullLabel: "Full" },
      description: "Idli cubes pan-fried in Amul butter with southern podi masala, mustard seeds and curry leaves.",
      tags: ["Butter Fried", "Podi Masala"],
      isBestseller: true
    },
    {
      id: "dj-12",
      name: "Spl. Paneer Butter Fry Masala Idli (Amul)",
      category: "idli-vada",
      pricing: { full: 170, fullLabel: "Full" },
      description: "Tossed with fresh paneer cubes, pure Amul butter, onions and punchy South Indian spice blend.",
      tags: ["Paneer & Idli", "Chef Special"]
    },

    // Uttappam's
    {
      id: "dj-13",
      name: "Onion Uttappam",
      category: "uttappams",
      pricing: { full: 150, fullLabel: "Full" },
      description: "Thick savory fermented pancake topped with caramelized chopped onions and fresh green chillies.",
      tags: ["Caramelized Onion", "Soft Base"]
    },
    {
      id: "dj-14",
      name: "Spl. Mix Veg. Uttappam (Amul)",
      category: "uttappams",
      pricing: { full: 170, fullLabel: "Full" },
      description: "Soft thick pancake studded with colorful bell peppers, tomatoes, onions, carrots and Amul butter.",
      tags: ["Veggie Loaded", "Amul Butter"],
      isBestseller: true
    },
    {
      id: "dj-15",
      name: "Spl. Paneer Mix Veg. Uttappam (Amul)",
      category: "uttappams",
      pricing: { full: 200, fullLabel: "Full" },
      description: "Topped with grated cottage cheese, garden fresh vegetables and generous melted Amul butter.",
      tags: ["Paneer Rich", "Chef Special"]
    },

    // Pav Bhaji / Bhature
    {
      id: "dj-16",
      name: "Pav Bhaji",
      category: "pav-bhaji-bhature",
      pricing: { full: 100, fullLabel: "Full" },
      description: "Mashed vegetable curry cooked with Mumbai spices and butter, served with 2 golden toasted pavs.",
      tags: ["Mumbai Style", "Butter Pav"],
      isBestseller: true
    },
    {
      id: "dj-17",
      name: "Extra Pav",
      category: "pav-bhaji-bhature",
      pricing: { full: 20, fullLabel: "Per Pc" },
      description: "Warm butter-toasted soft pav.",
      tags: ["Add-on"]
    },
    {
      id: "dj-18",
      name: "Chhole Bhature (2 Pcs.)",
      category: "pav-bhaji-bhature",
      pricing: { full: 100, fullLabel: "2 Bhature" },
      description: "Puffed golden bhature served with authentic spiced pindi chhole, pickled onions and green chillies.",
      tags: ["Delhi Style", "Puffed Bhature", "Bestseller"],
      isBestseller: true
    },
    {
      id: "dj-19",
      name: "Chhole Kulche (3 Pcs.)",
      category: "pav-bhaji-bhature",
      pricing: { full: 100, fullLabel: "3 Kulche" },
      description: "Authentic Delhi street style spicy tangy chhole served with 3 soft toasted kulchas.",
      tags: ["Delhi Special", "3 Kulche"]
    },

    // Maggi
    {
      id: "dj-20",
      name: "Maggi Plain",
      category: "maggi",
      pricing: { full: 70, fullLabel: "Portion" },
      description: "Classic comfort noodles prepared with signature masala broth.",
      tags: ["Classic Comfort"]
    },
    {
      id: "dj-21",
      name: "Maggi Butter Masala (Mix Veg.)",
      category: "maggi",
      pricing: { full: 100, fullLabel: "Portion" },
      description: "Street-style Maggi loaded with crunchy vegetables, extra butter dollop and special spice mix.",
      tags: ["Butter Masala", "Veggie Rich"],
      isBestseller: true
    },

    // Cold Drinks
    {
      id: "dj-22",
      name: "Cold Drinks (750 ml.)",
      category: "cold-drinks",
      pricing: { full: 50, fullLabel: "750 ml Bottle" },
      description: "Chilled bottled soft drink (Coke, Sprite, Fanta, Mountain Dew).",
      tags: ["Chilled"]
    },
    {
      id: "dj-23",
      name: "Water Bottle",
      category: "cold-drinks",
      pricing: { full: 20, fullLabel: "Packaged Bottle" },
      description: "Pure packaged drinking water.",
      tags: ["Mineral Water"]
    }
  ]
};

