export const stays = [
  {
    id: 1,
    title: "Velaa Private Island Resort",
    location: "Maldives, South Ari Atoll",
    price: "$1,240",
    rating: "4.98",
    reviews: 186,
    badge: "Resort",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?w=800&q=85",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=85",
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=800&q=85",
      "https://images.unsplash.com/photo-1512918728675-ed7a9c797da7?w=800&q=85"
    ],
    description: "Velaa Private Island is an ultra-luxurious private island resort in the Noonu Atoll, Maldives. Designed by award-winning Czech architect Petr Kolar, the resort is a fusion of Maldivian culture and contemporary luxury. Each villa is built from local materials and offers absolute privacy and stunning ocean views.",
    amenities: ["Private Pool", "Spa & Wellness", "Personal Butler", "Water Sports", "Gourmet Dining"],
    host: { name: "Velaa Hospitality", rating: 4.9 },
    details: { guests: 2, bedrooms: 1, beds: 1, baths: 1.5 },
    rooms: [
      { id: 'v1-std', title: "Overwater Standard Villa", price: "$1,240", description: "Panoramic ocean views with a private sundeck.", image: "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?w=400&q=85" },
      { id: 'v1-dlx', title: "Deluxe Ocean Suite", price: "$1,560", description: "Extended living area and personal glass-bottom floor.", image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=400&q=85" },
      { id: 'v1-prm', title: "Velaa Private Residence", price: "$2,400", description: "Ultimate privacy with 4 bedrooms and a massive pool.", image: "https://images.unsplash.com/photo-1512918728675-ed7a9c797da7?w=400&q=85" }
    ]
  },
  {
    id: 2,
    title: "The Alpine Grand Chalet",
    location: "Switzerland, Zermatt",
    price: "$890",
    rating: "4.95",
    reviews: 243,
    badge: "Chalet",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=85",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=85",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=85",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=85"
    ],
    description: "Experience the ultimate mountain retreat in the heart of the Swiss Alps. The Alpine Grand Chalet offers breathtaking views of the Matterhorn, contemporary wooden interiors, and a state-of-the-art spa. Perfect for winter enthusiasts and summer hikers alike.",
    amenities: ["Fireplace", "Ski-in Access", "Hot Tub", "Mountain Tours", "Chef on Call"],
    host: { name: "Zermatt Escapes", rating: 4.8 },
    details: { guests: 6, bedrooms: 3, beds: 4, baths: 2 },
    rooms: [
      { id: 'a2-std', title: "Classic Alpine Room", price: "$890", description: "Cozy wood-paneled room with Matterhorn views.", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&q=85" },
      { id: 'a2-dlx', title: "Grand Matterhorn Suite", price: "$1,320", description: "Private balcony and a marble fireplace.", image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400&q=85" }
    ]
  },
  {
    id: 3,
    title: "Sayan Terrace Jungle Villa",
    location: "Bali, Ubud",
    price: "$560",
    rating: "4.96",
    reviews: 318,
    badge: "Villa",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=85",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=85",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=85",
      "https://images.unsplash.com/photo-1554992257-22123537e2ff?w=800&q=85"
    ],
    description: "Nestled in the lush jungles of Ubud, the Sayan Terrace offers panoramic views of the Ayung River valley. Each villa features an infinity pool, Balinese teak furnishings, and open-air living spaces that seamlessly blend with nature.",
    amenities: ["Infinity Pool", "Yoga Shala", "Jungle Trekking", "Organic Kitchen", "Shuttle to Ubud"],
    host: { name: "Adnan & Family", rating: 4.95 },
    details: { guests: 2, bedrooms: 1, beds: 1, baths: 1 },
    rooms: [
      { id: 'b3-std', title: "One-Bedroom Jungle Villa", price: "$560", description: "Infinity pool with views of the Ayung River.", image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400&q=85" },
      { id: 'b3-prm', title: "Presidential Jungle Estate", price: "$920", description: "Massive open-air living space and spa pavilion.", image: "https://images.unsplash.com/photo-1554992257-22123537e2ff?w=400&q=85" }
    ]
  },
  {
    id: 4,
    title: "Scarabeo Camp Sahara",
    location: "Morocco, Sahara Desert",
    price: "$720",
    rating: "4.93",
    reviews: 127,
    badge: "Retreat",
    image: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=85",
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&q=85",
      "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?w=800&q=85",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=85"
    ],
    description: "Scarabeo Camp is a luxury desert camp located in the Agafay Stone Desert, just outside Marrakesh. The camp offers a unique 'glamping' experience with spacious tents, authentic Moroccan cuisine, and star-gazing sessions under clear desert skies.",
    amenities: ["Star Gazing", "Traditional Tents", "Camel Rides", "Morocco Cuisine", "Live Music"],
    host: { name: "Scarabeo Camps", rating: 4.7 },
    details: { guests: 4, bedrooms: 2, beds: 2, baths: 1 },
    rooms: [
      { id: 's4-std', title: "Nomadic Luxury Tent", price: "$720", description: "Authentic design with modern luxury bedding.", image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=400&q=85" },
      { id: 's4-dlx', title: "Starlight Suite Tent", price: "$1,050", description: "Transparent roof section for star gazing.", image: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=400&q=85" }
    ]
  },
  {
    id: 5,
    title: "Canaves Oia Suites",
    location: "Greece, Santorini",
    price: "$1,080",
    rating: "4.97",
    reviews: 412,
    badge: "Hotel",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1515404929826-76fade6fef6c?w=800&q=85",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=85",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=85",
      "https://images.unsplash.com/photo-1551882547-ff43c63be532?w=800&q=85"
    ],
    description: "Canaves Oia Suites is carved into the volcanic rock of Santorini's Caldera. Offering iconic views of the Aegean Sea and white-washed Cycladic architecture, this boutique hotel is the definition of Mediterranean luxury and romance.",
    amenities: ["Caldera View", "Cave Suites", "Wine Tasting", "Yacht Tours", "Limousine Service"],
    host: { name: "The Canaves Team", rating: 4.98 },
    details: { guests: 2, bedrooms: 1, beds: 1, baths: 1 },
    rooms: [
      { id: 'g5-std', title: "Junior Caldera Suite", price: "$1,080", description: "Private plunge pool with sunset views.", image: "https://images.unsplash.com/photo-1515404929826-76fade6fef6c?w=400&q=85" },
      { id: 'g5-dlx', title: "Honeymoon River Suite", price: "$1,640", description: "Indoor/Outdoor river pool experience.", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400&q=85" }
    ]
  },
  {
    id: 6,
    title: "Hapuku Lodge Treehouses",
    location: "New Zealand, Queenstown",
    price: "$680",
    rating: "4.94",
    reviews: 209,
    badge: "Unique",
    image: "https://images.unsplash.com/photo-1439130490301-25e322d88054?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=85",
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?w=800&q=85",
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=85",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=85"
    ],
    description: "Hapuku Lodge offers a unique stay in luxury treehouses suspended amidst a native Manuka grove. Overlooking the New Zealand coastline and the Kaikoura mountains, this eco-resort provides unparalleled proximity to wildlife and nature.",
    amenities: ["Treehouse View", "Whale Watching", "Mountain Biking", "Farm-to-Table", "Fire Pit"],
    host: { name: "The Hapuku Lodge", rating: 4.9 },
    details: { guests: 2, bedrooms: 1, beds: 1, baths: 1 },
    rooms: [
      { id: 'nz6-std', title: "Upper Branch Treehouse", price: "$680", description: "Sweeping views of the mountains and ocean.", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=85" },
      { id: 'nz6-dlx', title: "Master Grove Suite", price: "$940", description: "Two-story suite with personal observation deck.", image: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?w=400&q=85" }
    ]
  }
];
