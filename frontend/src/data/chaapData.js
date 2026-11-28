export const CHAAP_JUNCTION_DATA = {
    
  id: "chaap-junction",
  name: "Chaap Junction",
  brandTitle: "DELHI'S SPECIAL CHAAP JUNCTION",
  tagline: "Family Restaurant • North Indian, Tandoori & Mughlai Specialists",
  theme: {
    primary: "text-red-500",
    bgGradient: "from-red-950 via-neutral-900 to-black",
    accentBg: "bg-red-600 hover:bg-red-500",
    accentBorder: "border-red-600",
    pillActive: "bg-gradient-to-r from-red-600 to-amber-600 text-white shadow-lg shadow-red-900/40",
    badge: "bg-red-950/80 text-red-300 border border-red-800/60",
    glow: "shadow-glow-red"
  },
  categories: [
    { id: "all", name: "All Items", icon: "Sparkles" },
    { id: "rumali-rolls", name: "Rumali Rolls", icon: "Utensils", subtitle: "Freshly rolled in warm rumali roti" },
    { id: "momos-spring-roll", name: "Momos & Spring Roll", icon: "Flame", subtitle: "Steamed, Tandoori & Crispy" },
    { id: "tandoori-chaap-snacks", name: "Tandoori Chaap & Snacks", icon: "Flame", subtitle: "Charcoal roasted clay oven delicacies" },
    { id: "gravy-chaap", name: "Gravy Chaap", icon: "Soup", subtitle: "Rich, aromatic slow-simmered gravies (500ml / 1000ml)" },
    { id: "main-course-paneer", name: "Main Course Paneer", icon: "Layers", subtitle: "Cottage cheese delights in royal gravies (500ml / 1000ml)" },
    { id: "dal-ka-kamaal", name: "Dal Ka Kamaal", icon: "Soup", subtitle: "Slow-cooked lentils & handi curries (500ml / 1000ml)" },
    { id: "gravy-mushroom", name: "Gravy Mushroom", icon: "Sparkles", subtitle: "Fresh button mushrooms in chef's curries (500ml / 1000ml)" },
    { id: "biryani-rice", name: "Biryani Rice", icon: "Wheat", subtitle: "Fragrant long-grain basmati preparations" },
    { id: "breads-roti", name: "Breads / Roti", icon: "CircleDot", subtitle: "Fresh tandoori & griddle breads" },
    { id: "naan", name: "Naan", icon: "CircleDot", subtitle: "Clay-oven baked fluffy tandoori naans" },
    { id: "paratha", name: "Paratha", icon: "CircleDot", subtitle: "Flaky & stuffed tandoori parathas" },
    { id: "salad-raita", name: "Salad / Raita", icon: "Salad", subtitle: "Cooling raitas, fresh salads & beverages" }
  ],
  items: [
    // Rumali Rolls (Half 2 Pcs, Full 4 Pcs)
    {
      id: "cj-1",
      name: "Afghani Chaap Roll",
      category: "rumali-rolls",
      pricing: { half: 170, full: 270, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Tender soya chaap in rich mild-spiced creamy marinade wrapped in fresh rumali roti.",
      tags: ["Creamy", "Popular"],
      isBestseller: true
    },
    {
      id: "cj-2",
      name: "Lemon Chaap Roll",
      category: "rumali-rolls",
      pricing: { half: 170, full: 270, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Zesty lemon-infused chaap pieces tossed with herbs and rolled in soft rumali.",
      tags: ["Tangy", "Zesty"]
    },
    {
      id: "cj-3",
      name: "Masala Chaap Roll",
      category: "rumali-rolls",
      pricing: { half: 170, full: 270, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Classic spicy tandoori chaap tossed with sliced onions and signature mint chutney.",
      tags: ["Spicy", "Classic"]
    },
    {
      id: "cj-4",
      name: "Achari Chaap Roll",
      category: "rumali-rolls",
      pricing: { half: 170, full: 270, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Tangy pickle-flavored chargrilled chaap rolled in warm delicate rumali roti.",
      tags: ["Tangy", "Spicy"]
    },
    {
      id: "cj-5",
      name: "Spl. Hyderabadi Chaap Roll",
      category: "rumali-rolls",
      pricing: { half: 170, full: 270, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Rich southern spiced aromatic chaap roll loaded with herbs and onion rings.",
      tags: ["Chef Special", "Spicy"]
    },
    {
      id: "cj-6",
      name: "Spl. Malai Chaap Roll",
      category: "rumali-rolls",
      pricing: { half: 180, full: 280, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Velvety cream, cashew paste and mild cheese flavored chaap wrapped to perfection.",
      tags: ["Chef Special", "Rich Malai"],
      isBestseller: true
    },
    {
      id: "cj-7",
      name: "Spl. Paneer Tikka Roll",
      category: "rumali-rolls",
      pricing: { half: 190, full: 290, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Smoky marinated cottage cheese cubes chargrilled and wrapped with spiced peppers.",
      tags: ["Chef Special", "Paneer"]
    },
    {
      id: "cj-8",
      name: "Mushroom Tikka Roll",
      category: "rumali-rolls",
      pricing: { half: 190, full: 290, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Juicy fresh button mushrooms marinated in tandoori spices and rolled in rumali.",
      tags: ["Mushroom", "Tandoori"]
    },
    {
      id: "cj-9",
      name: "Paneer Malai Tikka Roll",
      category: "rumali-rolls",
      pricing: { half: 200, full: 300, halfLabel: "Half (2 Pcs)", fullLabel: "Full (4 Pcs)" },
      description: "Melt-in-mouth malai paneer tikka wrapped with mild herbs, cashew cream and seasonings.",
      tags: ["Premium", "Mild"]
    },
    {
      id: "cj-10",
      name: "Roll Platter",
      category: "rumali-rolls",
      pricing: { full: 320, fullLabel: "Full Platter" },
      description: "Grand assortment of our finest signature rolls served with fresh dips and onion rings.",
      tags: ["Platter", "Shareable"],
      isBestseller: true
    },

    // Momos / Spring Roll
    {
      id: "cj-11",
      name: "Fried Momos",
      category: "momos-spring-roll",
      pricing: { full: 130, fullLabel: "Full" },
      description: "Crispy golden fried dumplings stuffed with spiced vegetables, served with red chutney.",
      tags: ["Crispy", "Popular"]
    },
    {
      id: "cj-12",
      name: "Kurkure Momos",
      category: "momos-spring-roll",
      pricing: { full: 190, fullLabel: "Full" },
      description: "Super crunchy coated fried momos dusted with secret house spices and herbs.",
      tags: ["Extra Crunchy", "Bestseller"],
      isBestseller: true
    },
    {
      id: "cj-13",
      name: "Tandoori Afghani Momos",
      category: "momos-spring-roll",
      pricing: { full: 160, fullLabel: "Full" },
      description: "Dumplings roasted in clay oven and basted with creamy afghani herbs and mild butter.",
      tags: ["Clay Oven", "Creamy"]
    },
    {
      id: "cj-14",
      name: "Tandoori Malai Momos",
      category: "momos-spring-roll",
      pricing: { full: 180, fullLabel: "Full" },
      description: "Tandoori momos glazed in rich cream, butter and mild aromatic royal seasonings.",
      tags: ["Rich", "Must Try"]
    },
    {
      id: "cj-15",
      name: "Tandoori Achari Momos",
      category: "momos-spring-roll",
      pricing: { full: 170, fullLabel: "Full" },
      description: "Clay-oven baked momos tossed in punchy mustard and pickle achari masala.",
      tags: ["Spicy", "Tangy"]
    },
    {
      id: "cj-16",
      name: "Momos Butter Masala (Gravy)",
      category: "momos-spring-roll",
      pricing: { half: 170, full: 270, halfLabel: "Half", fullLabel: "Full" },
      description: "Steamed dumplings simmered in rich creamy makhani tomato butter gravy.",
      tags: ["Gravy Momo", "Chef Special"]
    },
    {
      id: "cj-17",
      name: "Veg Spring Roll",
      category: "momos-spring-roll",
      pricing: { full: 120, fullLabel: "Full" },
      description: "Crisp golden fried rolls packed with shredded seasonal vegetables and noodles.",
      tags: ["Crispy", "Classic"]
    },

    // Tandoori Chaap / Snacks
    {
      id: "cj-18",
      name: "Afghani Chaap",
      category: "tandoori-chaap-snacks",
      pricing: { half: 150, full: 240, halfLabel: "Half", fullLabel: "Full" },
      description: "Creamy mild tandoori chaap marinated with cashew cream, cheese and mild white pepper.",
      tags: ["Creamy", "Popular"],
      isBestseller: true
    },
    {
      id: "cj-19",
      name: "Spl. Malai Chaap (Full Cream)",
      category: "tandoori-chaap-snacks",
      pricing: { half: 160, full: 260, halfLabel: "Half", fullLabel: "Full" },
      description: "House special chaap drenched in extra rich full-cream and signature spice blend.",
      tags: ["Full Cream", "Bestseller"],
      isBestseller: true
    },
    {
      id: "cj-20",
      name: "Masala Chaap",
      category: "tandoori-chaap-snacks",
      pricing: { half: 150, full: 240, halfLabel: "Half", fullLabel: "Full" },
      description: "Traditional spicy red marination grilled over glowing coals to charred perfection.",
      tags: ["Spicy", "Clay Oven"]
    },
    {
      id: "cj-21",
      name: "Achari Chaap",
      category: "tandoori-chaap-snacks",
      pricing: { half: 150, full: 240, halfLabel: "Half", fullLabel: "Full" },
      description: "Infused with Punjabi pickle spices and mustard seeds for a zesty tangy punch.",
      tags: ["Tangy", "Zesty"]
    },
    {
      id: "cj-22",
      name: "Spl. Chaap Hyderabadi",
      category: "tandoori-chaap-snacks",
      pricing: { half: 150, full: 240, halfLabel: "Half", fullLabel: "Full" },
      description: "Infused with green chili, mint and southern Hyderabadi spice blend.",
      tags: ["Spicy", "Herbal"]
    },
    {
      id: "cj-23",
      name: "Lemon Chaap",
      category: "tandoori-chaap-snacks",
      pricing: { half: 150, full: 240, halfLabel: "Half", fullLabel: "Full" },
      description: "Refreshing tangy lemon and cracked black pepper marinade roasted in tandoor.",
      tags: ["Citrus", "Zesty"]
    },
    {
      id: "cj-24",
      name: "Haryali Chaap",
      category: "tandoori-chaap-snacks",
      pricing: { half: 150, full: 240, halfLabel: "Half", fullLabel: "Full" },
      description: "Fresh coriander, garden mint, spinach and green chili herbal marinade.",
      tags: ["Green Herb", "Fresh"]
    },
    {
      id: "cj-25",
      name: "Stuffed Chaap",
      category: "tandoori-chaap-snacks",
      pricing: { half: 180, full: 280, halfLabel: "Half", fullLabel: "Full" },
      description: "Tandoori soya chaap stuffed with seasoned paneer, dry fruits and aromatic herbs.",
      tags: ["Stuffed", "Rich"]
    },
    {
      id: "cj-26",
      name: "Stuffed Chaap Malai",
      category: "tandoori-chaap-snacks",
      pricing: { half: 190, full: 290, halfLabel: "Half", fullLabel: "Full" },
      description: "Paneer-stuffed chaap glazed with velvety malai cream, cashew paste and butter.",
      tags: ["Chef Special", "Luxurious"],
      isBestseller: true
    },
    {
      id: "cj-27",
      name: "Diet Chaap (For Gym Freaks)",
      category: "tandoori-chaap-snacks",
      pricing: { half: 150, full: 240, halfLabel: "Half", fullLabel: "Full" },
      description: "High protein, minimal oil, roasted clean with lemon, rock salt and light seasonings.",
      tags: ["High Protein", "Fitness", "Low Oil"],
      isBestseller: true
    },
    {
      id: "cj-28",
      name: "Spl. Paneer Tikka",
      category: "tandoori-chaap-snacks",
      pricing: { half: 170, full: 270, halfLabel: "Half", fullLabel: "Full" },
      description: "Fresh paneer blocks marinated in ajwain, yogurt and Kashmiri tandoori spices.",
      tags: ["Paneer", "Classic"]
    },
    {
      id: "cj-29",
      name: "Paneer Tikka Achari",
      category: "tandoori-chaap-snacks",
      pricing: { half: 180, full: 280, halfLabel: "Half", fullLabel: "Full" },
      description: "Cottage cheese skewers seasoned with tangy pickling spices and charred onions.",
      tags: ["Tangy", "Paneer"]
    },
    {
      id: "cj-30",
      name: "Paneer Malai Tikka",
      category: "tandoori-chaap-snacks",
      pricing: { half: 190, full: 290, halfLabel: "Half", fullLabel: "Full" },
      description: "Creamy, mild and melt-in-the-mouth paneer cubes roasted with cardamom and cream.",
      tags: ["Melt-in-Mouth", "Mild"]
    },
    {
      id: "cj-31",
      name: "Mushroom Tikka",
      category: "tandoori-chaap-snacks",
      pricing: { half: 180, full: 270, halfLabel: "Half", fullLabel: "Full" },
      description: "Whole fresh button mushrooms roasted in clay oven with aromatic tandoori masala.",
      tags: ["Mushroom", "Tandoor"]
    },
    {
      id: "cj-32",
      name: "Mushroom Malai Tikka",
      category: "tandoori-chaap-snacks",
      pricing: { half: 190, full: 290, halfLabel: "Half", fullLabel: "Full" },
      description: "Juicy button mushrooms bathed in rich malai marinade with cheese and herbs.",
      tags: ["Creamy", "Mushroom"]
    },
    {
      id: "cj-33",
      name: "KFC Chaap",
      category: "tandoori-chaap-snacks",
      pricing: { half: 170, full: 270, halfLabel: "Half", fullLabel: "Full" },
      description: "Ultra-crispy fried crunchy-crust chaap served hot with special dipping sauce.",
      tags: ["Crispy", "Crunchy", "Must Try"],
      isBestseller: true
    },
    {
      id: "cj-34",
      name: "Tandoori Platter",
      category: "tandoori-chaap-snacks",
      pricing: { full: 300, fullLabel: "Full Platter" },
      description: "Grand combination of assorted chaaps, paneer tikka and mushrooms with mint chutney.",
      tags: ["Mega Platter", "Sharing"]
    },

    // Gravy Chaap (Half 500ml, Full 1000ml)
    {
      id: "cj-35",
      name: "Tawa Chaap Masala",
      category: "gravy-chaap",
      pricing: { half: 180, full: 280, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Sizzling iron-tawa roasted chaap simmered in thick spiced onion-tomato gravy.",
      tags: ["Tawa Special", "Medium Spicy"]
    },
    {
      id: "cj-36",
      name: "Lemon Chaap Curry",
      category: "gravy-chaap",
      pricing: { half: 190, full: 290, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Distinctive citrus gravy with cracked pepper and subtle warm ground spices.",
      tags: ["Citrus Curry", "Tangy"]
    },
    {
      id: "cj-37",
      name: "Tawa Chaap Mix",
      category: "gravy-chaap",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Assorted chaap cuts cooked on high heat tawa with tossed veggies and luscious gravy.",
      tags: ["Chef Special", "Tawa"]
    },
    {
      id: "cj-38",
      name: "Malai Chaap Curry",
      category: "gravy-chaap",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Rich, velvety white cashew cream gravy with tender chaap cuts and mild aromatics.",
      tags: ["White Gravy", "Rich Malai"],
      isBestseller: true
    },
    {
      id: "cj-39",
      name: "Spl. Chaap Lababdar",
      category: "gravy-chaap",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Creamy and spiced Mughlai gravy cooked with grated cottage cheese, cream and butter.",
      tags: ["Lababdar", "Chef Special"],
      isBestseller: true
    },
    {
      id: "cj-40",
      name: "Spl. Chaap Butter Masala",
      category: "gravy-chaap",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Silky smooth butter tomato gravy enriched with aromatic roasted fenugreek (kasuri methi).",
      tags: ["Butter Masala", "Popular"],
      isBestseller: true
    },
    {
      id: "cj-41",
      name: "Spl. Kadhai Chaap",
      category: "gravy-chaap",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Cooked with crushed coriander seeds, crunchy bell peppers, diced onions and kadhai spices.",
      tags: ["Kadhai", "Robust"]
    },
    {
      id: "cj-42",
      name: "Chaap Korma (Spicy)",
      category: "gravy-chaap",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Slow-simmered rich onion and curd gravy loaded with fiery royal korma spices.",
      tags: ["Spicy", "Royal Korma"]
    },
    {
      id: "cj-43",
      name: "Tawa Chaap Kali Mirch",
      category: "gravy-chaap",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Robust freshly cracked black pepper infused gravy tossed over a sizzling tawa.",
      tags: ["Black Pepper", "Aromatic"]
    },
    {
      id: "cj-44",
      name: "Chaap Keema",
      category: "gravy-chaap",
      pricing: { half: 210, full: 310, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Minced soya chaap slow-cooked with green peas, diced onions, ginger and rich Punjabi masala.",
      tags: ["Keema Style", "Must Try"],
      isBestseller: true
    },

    // Main Course Paneer (Half 500ml, Full 1000ml)
    {
      id: "cj-45",
      name: "Tawa Paneer",
      category: "main-course-paneer",
      pricing: { half: 200, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Paneer cubes tossed on hot griddle with diced onions, capsicum, tomatoes and spices.",
      tags: ["Tawa", "Popular"]
    },
    {
      id: "cj-46",
      name: "Shahi Paneer",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Sweet, rich and creamy royal tomato gravy cooked with tender fresh cottage cheese.",
      tags: ["Royal", "Mild Sweet", "Bestseller"],
      isBestseller: true
    },
    {
      id: "cj-47",
      name: "Spl. Kadhai Paneer",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Paneer tossed with freshly pounded kadhai spices, caramelized onions and crisp capsicum.",
      tags: ["Spicy Kadhai", "Popular"]
    },
    {
      id: "cj-48",
      name: "Paneer Tikka Curry",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Smoky clay-oven paneer tikka chunks simmered in a spiced tandoori masala gravy.",
      tags: ["Smoky", "Tandoori Gravy"]
    },
    {
      id: "cj-49",
      name: "Spl. Paneer Lababdar",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Rich, mildly sweet and savory gravy loaded with grated paneer, fresh cream and butter.",
      tags: ["Chef Special", "Luxurious"],
      isBestseller: true
    },
    {
      id: "cj-50",
      name: "Spl. Paneer Butter Masala",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Classic tomato butter makhani gravy enriched with fresh cream, kasuri methi and butter.",
      tags: ["Classic", "Bestseller"],
      isBestseller: true
    },
    {
      id: "cj-51",
      name: "Paneer Do Pyaza",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Paneer cooked with twice the onions - caramelized onion gravy and crunchy diced petals.",
      tags: ["Onion Rich", "Savory"]
    },
    {
      id: "cj-52",
      name: "Paneer Korma (Spicy)",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Spicy and opulent gravy infused with roasted whole spices and rich nut aromatics.",
      tags: ["Spicy", "Royal Korma"]
    },
    {
      id: "cj-53",
      name: "Malai Methi Paneer",
      category: "main-course-paneer",
      pricing: { half: 210, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Fragrant blend of fresh fenugreek leaves (methi) and tender paneer in creamy gravy.",
      tags: ["Methi Aroma", "Creamy"]
    },
    {
      id: "cj-54",
      name: "Paneer Bhurji",
      category: "main-course-paneer",
      pricing: { half: 270, full: 370, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Crumbled fresh cottage cheese tempered with cumin, green chilies, tomatoes and onions.",
      tags: ["Scrambled", "Desi Ghee", "High Protein"],
      isBestseller: true
    },

    // Dal Ka Kamaal (Half 500ml, Full 1000ml)
    {
      id: "cj-55",
      name: "Spl. Dal Makhni",
      category: "dal-ka-kamaal",
      pricing: { half: 160, full: 250, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Slow cooked black lentils simmered overnight on tandoor, finished with rich butter and cream.",
      tags: ["Slow Cooked", "All-Time Favorite"],
      isBestseller: true
    },
    {
      id: "cj-56",
      name: "Dal Handi",
      category: "dal-ka-kamaal",
      pricing: { half: 170, full: 270, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Yellow lentils tempered in desi ghee with garlic, hing, cumin and whole red chillies.",
      tags: ["Desi Tadka", "Homestyle"]
    },

    // Gravy Mushroom (Half 500ml, Full 1000ml)
    {
      id: "cj-57",
      name: "Mushroom Masala",
      category: "gravy-mushroom",
      pricing: { half: 190, full: 300, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Fresh button mushrooms cooked in an authentic spiced onion-tomato masala.",
      tags: ["Mushroom", "Medium Spicy"]
    },
    {
      id: "cj-58",
      name: "Spl. Mushroom Butter Masala",
      category: "gravy-mushroom",
      pricing: { half: 200, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Sliced mushrooms simmered in a luscious butter tomato cream gravy with kasuri methi.",
      tags: ["Butter Masala", "Creamy"],
      isBestseller: true
    },
    {
      id: "cj-59",
      name: "Spl. Kadhai Mushroom",
      category: "gravy-mushroom",
      pricing: { half: 200, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Mushrooms wok-tossed with capsicum, onion petals and freshly ground kadhai masala.",
      tags: ["Kadhai", "Capsicum"]
    },
    {
      id: "cj-60",
      name: "Spl. Mushroom Lababdar",
      category: "gravy-mushroom",
      pricing: { half: 200, full: 320, halfLabel: "Half 500ml", fullLabel: "Full 1000ml" },
      description: "Velvety lababdar gravy infused with herbs, butter, grated paneer and tender mushrooms.",
      tags: ["Chef Special", "Luxurious"]
    },

    // Biryani Rice
    {
      id: "cj-61",
      name: "Plain Rice",
      category: "biryani-rice",
      pricing: { full: 90, fullLabel: "Full Portion" },
      description: "Steamed long grain aromatic basmati rice.",
      tags: ["Basmati", "Steam Rice"]
    },
    {
      id: "cj-62",
      name: "Jeera Rice",
      category: "biryani-rice",
      pricing: { full: 110, fullLabel: "Full Portion" },
      description: "Fragrant basmati rice tempered with roasted cumin seeds and fresh coriander.",
      tags: ["Cumin Spiced", "Basmati"]
    },
    {
      id: "cj-63",
      name: "Chaap Biryani",
      category: "biryani-rice",
      pricing: { full: 200, fullLabel: "Full Dum Handi" },
      description: "Layered dum basmati biryani with spiced chaap pieces, caramelized onions, mint and saffron.",
      tags: ["Dum Biryani", "Specialty"],
      isBestseller: true
    },

    // Breads / Roti
    {
      id: "cj-64",
      name: "Plain Roti",
      category: "breads-roti",
      pricing: { full: 15, fullLabel: "Per Pc" },
      description: "Traditional whole wheat roti freshly baked in clay tandoor.",
      tags: ["Whole Wheat"]
    },
    {
      id: "cj-65",
      name: "Butter Roti",
      category: "breads-roti",
      pricing: { full: 20, fullLabel: "Per Pc" },
      description: "Crispy tandoori roti brushed generously with melted butter.",
      tags: ["Butter"]
    },
    {
      id: "cj-66",
      name: "Rumali Roti",
      category: "breads-roti",
      pricing: { full: 20, fullLabel: "Per Pc" },
      description: "Handkerchief-thin, ultra-soft bread cooked over inverted wok.",
      tags: ["Super Soft", "Popular"]
    },
    {
      id: "cj-67",
      name: "Onion Roti",
      category: "breads-roti",
      pricing: { full: 35, fullLabel: "Per Pc" },
      description: "Tandoori roti studded with chopped onions and coriander seeds.",
      tags: ["Onion"]
    },
    {
      id: "cj-68",
      name: "Spl. Masala Onion Roti",
      category: "breads-roti",
      pricing: { full: 35, fullLabel: "Per Pc" },
      description: "Infused with spicy onion mix, carom seeds and green chilies.",
      tags: ["Masala Spiced"]
    },
    {
      id: "cj-69",
      name: "Missi Roti",
      category: "breads-roti",
      pricing: { full: 40, fullLabel: "Per Pc" },
      description: "Gram flour (besan) and wheat bread spiced with ajwain and turmeric.",
      tags: ["Besan", "Crisp"]
    },
    {
      id: "cj-70",
      name: "Missi Onion Roti",
      category: "breads-roti",
      pricing: { full: 45, fullLabel: "Per Pc" },
      description: "Spiced besan roti embedded with chopped onions and green chillies.",
      tags: ["Spiced Onion"]
    },
    {
      id: "cj-71",
      name: "Ajwain Roti",
      category: "breads-roti",
      pricing: { full: 25, fullLabel: "Per Pc" },
      description: "Tandoori roti infused with aromatic digestive carom seeds.",
      tags: ["Ajwain"]
    },
    {
      id: "cj-72",
      name: "Garlic Roti",
      category: "breads-roti",
      pricing: { full: 30, fullLabel: "Per Pc" },
      description: "Whole wheat bread garnished with minced garlic and roasted in tandoor.",
      tags: ["Garlic"]
    },
    {
      id: "cj-73",
      name: "Onion Garlic Roti",
      category: "breads-roti",
      pricing: { full: 50, fullLabel: "Per Pc" },
      description: "Double topping of roasted garlic and golden chopped onions.",
      tags: ["Garlic & Onion"]
    },

    // Naan
    {
      id: "cj-74",
      name: "Plain Naan",
      category: "naan",
      pricing: { full: 40, fullLabel: "Per Pc" },
      description: "Soft leavened refined flour bread baked inside the tandoor.",
      tags: ["Tandoori"]
    },
    {
      id: "cj-75",
      name: "Butter Naan",
      category: "naan",
      pricing: { full: 50, fullLabel: "Per Pc" },
      description: "Classic layered naan generously brushed with melted butter.",
      tags: ["Butter", "Favorite"],
      isBestseller: true
    },
    {
      id: "cj-76",
      name: "Onion Naan",
      category: "naan",
      pricing: { full: 60, fullLabel: "Per Pc" },
      description: "Naan topped with spiced chopped onions and herbs.",
      tags: ["Onion"]
    },
    {
      id: "cj-77",
      name: "Garlic Naan",
      category: "naan",
      pricing: { full: 70, fullLabel: "Per Pc" },
      description: "Topped with fragrant minced garlic, fresh coriander and butter.",
      tags: ["Garlic Butter", "Must Try"],
      isBestseller: true
    },
    {
      id: "cj-78",
      name: "Aloo Naan",
      category: "naan",
      pricing: { full: 70, fullLabel: "Per Pc" },
      description: "Stuffed with spiced mashed potato filling.",
      tags: ["Stuffed Aloo"]
    },
    {
      id: "cj-79",
      name: "Stuff Naan",
      category: "naan",
      pricing: { full: 90, fullLabel: "Per Pc" },
      description: "Loaded with seasoned mixed vegetables, paneer and house spices.",
      tags: ["Mixed Stuffing"]
    },
    {
      id: "cj-80",
      name: "Paneer Naan",
      category: "naan",
      pricing: { full: 90, fullLabel: "Per Pc" },
      description: "Stuffed generously with spiced grated cottage cheese and herbs.",
      tags: ["Paneer Stuffed", "Rich"]
    },

    // Paratha
    {
      id: "cj-81",
      name: "Onion Paratha",
      category: "paratha",
      pricing: { full: 50, fullLabel: "Per Pc" },
      description: "Multi-layered flaky tandoori paratha with seasoned onions.",
      tags: ["Flaky", "Onion"]
    },
    {
      id: "cj-82",
      name: "Lachha Paratha",
      category: "paratha",
      pricing: { full: 50, fullLabel: "Per Pc" },
      description: "Classic multi-layered crispy and flaky North Indian bread brushed with butter.",
      tags: ["Layered", "Crispy"]
    },
    {
      id: "cj-83",
      name: "Aloo Paratha",
      category: "paratha",
      pricing: { full: 70, fullLabel: "Per Pc" },
      description: "Stuffed with traditional spiced potato masala and tandoor roasted.",
      tags: ["Aloo Stuffed"]
    },
    {
      id: "cj-84",
      name: "Stuff Paratha",
      category: "paratha",
      pricing: { full: 90, fullLabel: "Per Pc" },
      description: "Filled with a rich combination of seasonal vegetables and herbs.",
      tags: ["Mixed Veg"]
    },
    {
      id: "cj-85",
      name: "Paneer Paratha",
      category: "paratha",
      pricing: { full: 90, fullLabel: "Per Pc" },
      description: "Stuffed with fresh grated spiced paneer and butter.",
      tags: ["Paneer Rich", "Bestseller"]
    },

    // Salad / Raita
    {
      id: "cj-86",
      name: "Cream Salad",
      category: "salad-raita",
      pricing: { full: 30, fullLabel: "Portion" },
      description: "Fresh diced garden greens tossed in a light creamy dressing.",
      tags: ["Salad"]
    },
    {
      id: "cj-87",
      name: "Masala Onion",
      category: "salad-raita",
      pricing: { full: 20, fullLabel: "Portion" },
      description: "Crispy onion rings tossed with lemon juice, chaat masala and red chili.",
      tags: ["Spiced Onion"]
    },
    {
      id: "cj-88",
      name: "Plain Dahi",
      category: "salad-raita",
      pricing: { full: 70, fullLabel: "Portion" },
      description: "Fresh set creamy curd.",
      tags: ["Curd"]
    },
    {
      id: "cj-89",
      name: "Mix Veg. Raita",
      category: "salad-raita",
      pricing: { full: 90, fullLabel: "Portion" },
      description: "Chilled whipped yogurt with diced cucumbers, tomatoes, onions and roasted cumin.",
      tags: ["Cooling", "Raita"]
    },
    {
      id: "cj-90",
      name: "Tandoori Salad",
      category: "salad-raita",
      pricing: { full: 100, fullLabel: "Portion" },
      description: "Charred marinated capsicum, onions and tomatoes with tangy dressing.",
      tags: ["Smoky Salad"]
    },
    {
      id: "cj-91",
      name: "Peanut Masala",
      category: "salad-raita",
      pricing: { full: 100, fullLabel: "Portion" },
      description: "Roasted crunchy peanuts tossed with onions, green chilies, tomatoes and fresh lime.",
      tags: ["Crunchy Snack", "Chaat"]
    },
    {
      id: "cj-92",
      name: "Cold Drink (750 ml)",
      category: "salad-raita",
      pricing: { full: 50, fullLabel: "750 ml Bottle" },
      description: "Chilled bottled soft drink (Coke / Sprite / Fanta / Mountain Dew).",
      tags: ["Chilled", "Beverage"]
    },
    {
      id: "cj-93",
      name: "Mineral Water",
      category: "salad-raita",
      pricing: { full: 20, fullLabel: "Packaged Bottle" },
      description: "Packaged purified drinking water.",
      tags: ["Beverage"]
    }
  ]
};