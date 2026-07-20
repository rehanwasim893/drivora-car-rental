/* =========================================================
   DRIVORA™ — cars.js
   Central car inventory data + small helper utilities.
   This file is loaded on every page BEFORE app.js / filters.js
   ========================================================= */

// Base path helper so images/links resolve correctly whether the
// current page lives at the project root ("index.html") or inside
// the "/pages/" folder ("/pages/cars.html").
const ROOT = location.pathname.includes('/pages/') ? '../' : '';

/* Master inventory --------------------------------------------------- */
const CARS = [
  {
    id: 1,
    brand: "BMW",
    name: "BMW M4 Competition",
    category: "Sports",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    price: 420,
    rating: 4.8,
    reviews: 132,
    available: true,
    year: 2024,
    location: "Los Angeles, CA",
    images: [
      "https://images.pexels.com/photos/30166138/pexels-photo-30166138.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/12066287/pexels-photo-12066287.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/28380935/pexels-photo-28380935.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "The BMW M4 Competition delivers razor-sharp handling and a twin-turbo inline-six that redefines what a modern grand tourer should feel like. Engineered for drivers who refuse to compromise between everyday comfort and track-bred performance.",
    specs: { engine: "3.0L Twin-Turbo Inline-6", power: "503 hp", accel: "3.5s 0-60mph", topSpeed: "180 mph", drivetrain: "RWD", luggage: "2 bags" },
    features: ["Carbon Ceramic Brakes", "Adaptive M Suspension", "Harman Kardon Sound", "Head-Up Display", "Keyless Entry", "Sport Exhaust"]
  },
  {
    id: 2,
    brand: "Mercedes-Benz",
    name: "Mercedes-AMG GT",
    category: "Coupe",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 2,
    price: 480,
    rating: 4.9,
    reviews: 98,
    available: true,
    year: 2024,
    location: "Miami, FL",
    images: [
      "https://images.pexels.com/photos/16511358/pexels-photo-16511358.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/7662147/pexels-photo-7662147.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/5050535/pexels-photo-5050535.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "A front mid-engine masterpiece, the AMG GT blends handcrafted luxury with a thunderous V8 soundtrack. Every panel is sculpted for aerodynamic precision, making it as breathtaking to look at as it is to drive.",
    specs: { engine: "4.0L Twin-Turbo V8", power: "523 hp", accel: "3.7s 0-60mph", topSpeed: "194 mph", drivetrain: "RWD", luggage: "2 bags" },
    features: ["AMG Ride Control", "Burmester Surround Sound", "Carbon Fiber Trim", "Sport Exhaust", "Heated Seats", "360° Camera"]
  },
  {
    id: 3,
    brand: "Audi",
    name: "Audi RS7 Sportback",
    category: "Sedan",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 5,
    price: 390,
    rating: 4.7,
    reviews: 156,
    available: true,
    year: 2023,
    location: "New York, NY",
    images: [
      "https://images.pexels.com/photos/33983091/pexels-photo-33983091.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/37441237/pexels-photo-37441237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "The RS7 Sportback is a five-seat rocket disguised as an executive liftback. Quattro all-wheel drive and a snarling V8 make it equally at home devouring highway miles or carving mountain roads.",
    specs: { engine: "4.0L Twin-Turbo V8", power: "591 hp", accel: "3.5s 0-60mph", topSpeed: "190 mph", drivetrain: "AWD", luggage: "4 bags" },
    features: ["Quattro AWD", "Matrix LED Headlights", "Bang & Olufsen Audio", "Panoramic Sunroof", "Ventilated Seats", "Adaptive Air Suspension"]
  },
  {
    id: 4,
    brand: "Porsche",
    name: "Porsche 911 Carrera",
    category: "Sports",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    price: 450,
    rating: 4.9,
    reviews: 210,
    available: true,
    year: 2024,
    location: "San Francisco, CA",
    images: [
      "https://images.pexels.com/photos/35849576/pexels-photo-35849576.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/35831596/pexels-photo-35831596.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/5050535/pexels-photo-5050535.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "An icon refined over six decades. The 911 Carrera remains the benchmark sports car — instantly responsive, endlessly capable, and just as composed on a daily commute as it is on a closed circuit.",
    specs: { engine: "3.0L Twin-Turbo Flat-6", power: "379 hp", accel: "4.0s 0-60mph", topSpeed: "182 mph", drivetrain: "RWD", luggage: "2 bags" },
    features: ["Sport Chrono Package", "PASM Suspension", "Bose Surround Sound", "Sport Exhaust", "Lane Keep Assist", "Rear Axle Steering"]
  },
  {
    id: 5,
    brand: "Range Rover",
    name: "Range Rover Sport",
    category: "SUV",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: 5,
    price: 380,
    rating: 4.6,
    reviews: 174,
    available: true,
    year: 2023,
    location: "Chicago, IL",
    images: [
      "https://images.pexels.com/photos/28496683/pexels-photo-28496683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/13256678/pexels-photo-13256678.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/28380935/pexels-photo-28380935.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "Commanding and refined, the Range Rover Sport pairs off-road capability with cabin luxury that rivals any flagship sedan. Air suspension irons out any surface, from cobblestone streets to gravel trails.",
    specs: { engine: "3.0L Turbo-Diesel I6", power: "355 hp", accel: "5.9s 0-60mph", topSpeed: "150 mph", drivetrain: "AWD", luggage: "5 bags" },
    features: ["Air Suspension", "Terrain Response 2", "Meridian Sound System", "Panoramic Roof", "Massage Seats", "Night Vision Camera"]
  },
  {
    id: 6,
    brand: "Tesla",
    name: "Tesla Model S Plaid",
    category: "Electric",
    transmission: "Automatic",
    fuel: "Electric",
    seats: 5,
    price: 350,
    rating: 4.8,
    reviews: 245,
    available: true,
    year: 2024,
    location: "Austin, TX",
    images: [
      "https://images.pexels.com/photos/35736778/pexels-photo-35736778.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/35736773/pexels-photo-35736773.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/33268786/pexels-photo-33268786.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "The fastest accelerating production sedan on earth. Tri-motor architecture and a 396-mile range make the Model S Plaid the ultimate statement in performance without a drop of gasoline.",
    specs: { engine: "Tri-Motor Electric", power: "1,020 hp", accel: "1.99s 0-60mph", topSpeed: "200 mph", drivetrain: "AWD", luggage: "3 bags" },
    features: ["Autopilot", "17\" Cinematic Display", "Yoke Steering", "Premium Audio", "Glass Roof", "Bioweapon Defense Mode"]
  },
  {
    id: 7,
    brand: "Bentley",
    name: "Bentley Continental GT",
    category: "Luxury",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 4,
    price: 650,
    rating: 4.9,
    reviews: 87,
    available: false,
    year: 2023,
    location: "Beverly Hills, CA",
    images: [
      "https://images.pexels.com/photos/17338596/pexels-photo-17338596.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/17338594/pexels-photo-17338594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/28380935/pexels-photo-28380935.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "Hand-stitched leather, painstakingly polished wood veneers, and a W12 engine that whispers at idle and roars on demand. The Continental GT is the definition of understated opulence.",
    specs: { engine: "6.0L Twin-Turbo W12", power: "650 hp", accel: "3.6s 0-60mph", topSpeed: "207 mph", drivetrain: "AWD", luggage: "4 bags" },
    features: ["Rotating Display", "Naim Audio System", "Diamond-Quilted Leather", "Massage Seats", "Mood Lighting", "Adaptive Cruise Control"]
  },
  {
    id: 8,
    brand: "Lamborghini",
    name: "Lamborghini Huracán EVO",
    category: "Supercar",
    transmission: "Automatic",
    fuel: "Petrol",
    seats: 2,
    price: 890,
    rating: 4.9,
    reviews: 64,
    available: true,
    year: 2024,
    location: "Las Vegas, NV",
    images: [
      "https://images.pexels.com/photos/5288701/pexels-photo-5288701.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/22775674/pexels-photo-22775674.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280",
      "https://images.pexels.com/photos/5050535/pexels-photo-5050535.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1280"
    ],
    description: "A naturally-aspirated V10 screaming to 8,500 rpm, all-wheel drive traction, and styling straight from a wind tunnel. The Huracán EVO is the purest expression of Italian excess.",
    specs: { engine: "5.2L Naturally-Aspirated V10", power: "631 hp", accel: "2.9s 0-60mph", topSpeed: "202 mph", drivetrain: "AWD", luggage: "1 bag" },
    features: ["Lamborghini Dinamica Veicolo", "Carbon Fiber Body Kit", "Alcantara Interior", "Launch Control", "Sport Exhaust", "Magnetic Dampers"]
  }
];

/* Brand metadata used on Home > Popular Brands section --------------- */
const BRANDS = [
  { name: "BMW", icon: "circle-dot" },
  { name: "Mercedes-Benz", icon: "gem" },
  { name: "Audi", icon: "shield" },
  { name: "Porsche", icon: "zap" },
  { name: "Range Rover", icon: "mountain" },
  { name: "Tesla", icon: "battery-charging" },
  { name: "Bentley", icon: "crown" },
  { name: "Lamborghini", icon: "flame" }
];

/* -------------------------- Helper Utilities ------------------------ */

// Format a number as USD currency, e.g. 420 -> "$420"
function formatPrice(value) {
  return "$" + value.toLocaleString("en-US");
}

// Build a star-rating markup string (Lucide icons) for a given rating.
function buildStarRating(rating) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.5;
  let html = "";
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      html += `<i data-lucide="star" class="star star--full"></i>`;
    } else if (i === full && hasHalf) {
      html += `<i data-lucide="star-half" class="star star--full"></i>`;
    } else {
      html += `<i data-lucide="star" class="star"></i>`;
    }
  }
  return html;
}

// Retrieve a car by its numeric id.
function getCarById(id) {
  return CARS.find(car => car.id === Number(id));
}

// Simple slugify used for URL-friendly params (not strictly required but tidy).
function slugify(text) {
  return text.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/* --------------------------- Wishlist Storage ------------------------ */
const WISHLIST_KEY = "drivora_wishlist";

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
}

function isWishlisted(id) {
  return getWishlist().includes(Number(id));
}

function toggleWishlist(id) {
  id = Number(id);
  let list = getWishlist();
  let added;
  if (list.includes(id)) {
    list = list.filter(item => item !== id);
    added = false;
  } else {
    list.push(id);
    added = true;
  }
  saveWishlist(list);
  return added;
}
