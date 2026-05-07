export const INITIAL_HOUSES = [
  {
    id: "a1",
    name: "The Obsidian Suite",
    description: "A masterclass in dark minimalism. This two-bedroom sanctuary features floor-to-ceiling glass, matte black finishes, and a sprawling terrace overlooking the skyline. Perfectly balanced for urban living.",
    price: 600,
    location: "Downtown Manhattan",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=2070",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600585154340-be6199f7d009?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&q=80&w=2070"
    ],
    isAvailable: true,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1850,
    amenities: ["Valet Parking", "Smart Glass", "Private Terrace", "Chef's Kitchen", "Climate Control"]
  },
  {
    id: "a2",
    name: "The Ivory Loft",
    description: "Spacious and light-filled, this two-bedroom loft redefines airy elegance. With white oak flooring and an open-concept living area, it provides the ultimate canvas for modern living.",
    price: 550,
    location: "Kensington, London",
    imageUrl: "https://images.unsplash.com/photo-1502672023488-70e25813ef6e?auto=format&fit=crop&q=80&w=2070",
    images: [
      "https://images.unsplash.com/photo-1502672023488-70e25813ef6e?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=2071",
      "https://images.unsplash.com/photo-1556912177-c54857056a42?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=2070"
    ],
    isAvailable: true,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1600,
    amenities: ["Light Studio", "Oak Finishes", "Library Nook", "Heated Bathrooms", "Concierge"]
  },
  {
    id: "a3",
    name: "Studio Zen",
    description: "A compact one-bedroom retreat designed with Japanese precision. Every square inch is optimized for tranquility, featuring hidden storage and a traditional soaking tub.",
    price: 350,
    location: "Shibuya, Tokyo",
    imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=2070",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600585152220-9014357ef638?auto=format&fit=crop&q=80&w=2070"
    ],
    isAvailable: false,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 800,
    amenities: ["Soaking Tub", "Shoji Screens", "Hidden Storage", "Zen Garden Access", "High-Sync Tech"]
  },
  {
    id: "a4",
    name: "The Monolith Studio",
    description: "Bold concrete aesthetics in a one-bedroom format. This space uses raw textures and dramatic lighting to create a sanctuary of strength and silence in the busy city.",
    price: 400,
    location: "Mitte, Berlin",
    imageUrl: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=2070",
    images: [
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600566752355-35792bed65ee?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1600585154542-49da5998dae4?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=2070"
    ],
    isAvailable: true,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 950,
    amenities: ["Raw Concrete", "Gallery Lighting", "Soundproof Walls", "Urban Balcony", "Smart Hub"]
  },
  {
    id: "a5",
    name: "Skyview One",
    description: "An intimate one-bedroom suite with a focus on external views. Wide-angle windows frame the city as art, while the interior remains minimal and unobtrusive.",
    price: 450,
    location: "Sydney Harbour",
    imageUrl: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=2074",
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=2074",
      "https://images.unsplash.com/photo-1556911229-2d274e17be7c?auto=format&fit=crop&q=80&w=2070",
      "https://images.unsplash.com/photo-1505692433770-3d5a2ece6d77?auto=format&fit=crop&q=80&w=2069",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=2071",
      "https://images.unsplash.com/photo-1502672023488-70e25813ef6e?auto=format&fit=crop&q=80&w=2070"
    ],
    isAvailable: true,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 1050,
    amenities: ["Harbour Views", "Marble Wet Bar", "Automated Blinds", "Guest Pass", "Gym Access"]
  }
];
