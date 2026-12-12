// Sample boarding house data for Mati City, Davao Oriental
const BOARDING_HOUSES = [
  {
    id: 1,
    name: "Casa Verde Boarding House",
    location: "Brgy. Central, Mati City",
    near: ["DOrSU", "Mati City Hall"],
    price: 2500,
    roomType: "Double",
    gender: "Female",
    slots: 3,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "A cozy and secure boarding house perfect for female students. Located just a 5-minute walk from DOrSU. Clean rooms, friendly landlady, and a quiet study-friendly environment.",
    rules: ["No male visitors inside rooms", "Curfew at 10:00 PM", "No smoking", "Keep common areas clean"],
    landlord: { name: "Maria Santos", phone: "0917-234-5678", email: "maria.santos@email.com" },
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Central, Mati City, Davao Oriental"
  },
  {
    id: 2,
    name: "Mati StayHub",
    location: "Brgy. Dahican, Mati City",
    near: ["Mati Polytechnic College", "Gaisano Grand Mati"],
    price: 1800,
    roomType: "Bedspace",
    gender: "Mixed",
    slots: 6,
    amenities: ["WiFi", "Water", "Electricity", "CR"],
    description: "Affordable bedspace for working students. Near Mati Polytechnic College and Gaisano Grand Mati. Free water and electricity included in the monthly rate.",
    rules: ["No loud music after 9:00 PM", "No smoking", "Visitors allowed until 8:00 PM"],
    landlord: { name: "Jun Dela Cruz", phone: "0928-555-1122", email: "jundc.mati@email.com" },
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Dahican, Mati City, Davao Oriental"
  },
  {
    id: 3,
    name: "Ma'am Liza's Dormitory",
    location: "Brgy. Matiao, Mati City",
    near: ["DOrSU", "Mati Public Market"],
    price: 3200,
    roomType: "Single",
    gender: "Female",
    slots: 2,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "Private single rooms for students who value privacy and focus. Walking distance to DOrSU and the public market. Spacious rooms with own study table.",
    rules: ["No overnight visitors", "Curfew at 10:30 PM", "No pets", "Respect quiet hours"],
    landlord: { name: "Liza Manalo", phone: "0916-888-3344", email: "liza.dorm@email.com" },
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Matiao, Mati City, Davao Oriental"
  },
  {
    id: 4,
    name: "Blue Roof Boarding House",
    location: "Brgy. Sainz, Mati City",
    near: ["Mati Polytechnic College"],
    price: 1500,
    roomType: "Bedspace",
    gender: "Male",
    slots: 8,
    amenities: ["Water", "Electricity", "CR", "Kitchen"],
    description: "Budget-friendly bedspace for male students near Mati Polytechnic College. Simple, clean, and safe. Managed by the owner who lives on-site.",
    rules: ["No drinking inside", "No smoking", "Lights off at 11:00 PM in common areas"],
    landlord: { name: "Ramon Villanueva", phone: "0945-321-7788", email: "ramonblue@email.com" },
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Sainz, Mati City, Davao Oriental"
  },
  {
    id: 5,
    name: "GreenLeaf Residences",
    location: "Brgy. Don Martin Marundan, Mati City",
    near: ["DOrSU", "Davao Oriental State University (DOrSU)"],
    price: 4000,
    roomType: "Single",
    gender: "Mixed",
    slots: 4,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "Modern and well-maintained residence with spacious single rooms. Fast WiFi, 24/7 CCTV, and a shared kitchen. Ideal for serious students.",
    rules: ["No parties", "Curfew at 11:00 PM", "No smoking", "Visitors in lounge area only"],
    landlord: { name: "Engr. Paolo Reyes", phone: "0998-765-4321", email: "greenleaf.mati@email.com" },
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Don Martin Marundan, Mati City, Davao Oriental"
  },
  {
    id: 6,
    name: "Ate Rose Boarding House",
    location: "Brgy. Badas, Mati City",
    near: ["Mati National Comprehensive High School", "Mati City Terminal"],
    price: 2000,
    roomType: "Double",
    gender: "Female",
    slots: 4,
    amenities: ["WiFi", "Water", "Electricity", "CR", "Kitchen"],
    description: "Homey boarding house run by Ate Rose. Delicious home-cooked meals available upon request. Safe neighborhood near the Mati City Terminal.",
    rules: ["Curfew at 9:30 PM", "No male visitors upstairs", "Keep room tidy"],
    landlord: { name: "Rosemarie Tan", phone: "0912-345-6789", email: "aterose.bh@email.com" },
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Badas, Mati City, Davao Oriental"
  },
  {
    id: 7,
    name: "SunnySide Boarding House",
    location: "Brgy. Tagabakid, Mati City",
    near: ["Mati Polytechnic College", "Tagabakid Covered Court"],
    price: 2200,
    roomType: "Double",
    gender: "Male",
    slots: 5,
    amenities: ["WiFi", "Water", "Electricity", "CR"],
    description: "Bright and airy rooms for male students. Just a short tricycle ride to Mati Polytechnic College. Water and strong WiFi included.",
    rules: ["No gambling", "No smoking inside rooms", "Respect other boarders"],
    landlord: { name: "Carlos Mendoza", phone: "0935-222-1100", email: "sunnyside.mati@email.com" },
    images: [
      "https://images.unsplash.com/photo-1499916078039-922301b0eb9b?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486304873000-235643847519?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Tagabakid, Mati City, Davao Oriental"
  },
  {
    id: 8,
    name: "Narra Homes Dormitel",
    location: "Brgy. Central (Poblacion), Mati City",
    near: ["DOrSU", "Mati Provincial Hospital"],
    price: 4500,
    roomType: "Single",
    gender: "Mixed",
    slots: 2,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "Premium dormitel with hotel-like comfort. Fully furnished single rooms with aircon-ready setup, own CR, and fast fiber WiFi. Perfect for board exam reviewers and professionals.",
    rules: ["No smoking", "No pets", "Visitors until 8:00 PM only", "Maintain cleanliness"],
    landlord: { name: "Dra. Helen Uy", phone: "0917-999-0001", email: "narrahomes@email.com" },
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Central, Mati City, Davao Oriental"
  },
  {
    id: 9,
    name: "Tita Bebot's Bedspace",
    location: "Brgy. Mayo, Mati City",
    near: ["Mati Polytechnic College", "Mayo Bay"],
    price: 1600,
    roomType: "Bedspace",
    gender: "Female",
    slots: 5,
    amenities: ["Water", "Electricity", "CR", "Kitchen"],
    description: "Very affordable bedspace for female students. Tita Bebot treats boarders like family. Safe and quiet neighborhood.",
    rules: ["Curfew at 9:00 PM", "No visitors inside bedroom", "Help maintain cleanliness"],
    landlord: { name: "Bebot Alvarado", phone: "0948-111-2233", email: "titabebot@email.com" },
    images: [
      "https://images.unsplash.com/photo-1464890100898-a385f744067f?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Mayo, Mati City, Davao Oriental"
  },
  {
    id: 10,
    name: "MetroMati Boarding House",
    location: "Brgy. Matiao, Mati City",
    near: ["Gaisano Grand Mati", "Mati City Hall"],
    price: 2800,
    roomType: "Double",
    gender: "Mixed",
    slots: 3,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "Conveniently located near the city center. Easy access to transport, malls, and schools. Well-ventilated rooms with cabinets.",
    rules: ["No smoking", "Curfew at 10:00 PM", "No loud noise after 9:00 PM"],
    landlord: { name: "Marites Gomez", phone: "0927-654-8899", email: "MetroMati.bh@email.com" },
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Matiao, Mati City, Davao Oriental"
  },
  {
    id: 11,
    name: "Kubo Stay Student Lodge",
    location: "Brgy. Madang, Mati City",
    near: ["Mati Doctors College", "Mati Mati City Terminal"],
    price: 2000,
    roomType: "Bedspace",
    gender: "Male",
    slots: 10,
    amenities: ["WiFi", "Water", "Electricity", "CR", "Kitchen"],
    description: "Spacious lodge with a native-inspired vibe. Large common area for group study. Popular among Maryknoll students.",
    rules: ["No alcohol", "No smoking", "Keep common areas clean", "Gate closes at 10:00 PM"],
    landlord: { name: "Jojo Ramos", phone: "0966-440-5588", email: "kubostay@email.com" },
    images: [
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Madang, Mati City, Davao Oriental"
  },
  {
    id: 12,
    name: "Casa Amara Ladies Dorm",
    location: "Brgy. Don Salvador Lopez, Mati City",
    near: ["DOrSU", "Don Salvador Lopez Barangay Hall"],
    price: 3500,
    roomType: "Single",
    gender: "Female",
    slots: 1,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "Exclusive ladies dorm with a peaceful atmosphere. Each room has its own cabinet and study desk. Very near DOrSU campus.",
    rules: ["Strictly no male visitors", "Curfew at 9:30 PM", "No smoking", "No pets"],
    landlord: { name: "Amara Villocino", phone: "0918-700-1234", email: "casaamara@email.com" },
    images: [
      "https://images.unsplash.com/photo-1501183638710-841dd1904471?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Don Salvador Lopez, Mati City, Davao Oriental"
  },
  {
    id: 13,
    name: "Dahican Surfside Stay",
    location: "Brgy. Dahican, Mati City",
    near: ["DOrSU", "Dahican Beach"],
    price: 3000,
    roomType: "Double",
    gender: "Mixed",
    slots: 4,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR"],
    description: "Relaxed boarding house near Dahican Beach. Great for students who want a calm, breezy environment after class. Shared kitchen and strong WiFi for online classes.",
    rules: ["No smoking inside rooms", "Keep sand off the rooms", "Curfew at 10:00 PM", "Respect other boarders"],
    landlord: { name: "Lando Pascual", phone: "0920-334-8891", email: "dahicansurfside@email.com" },
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Dahican, Mati City, Davao Oriental"
  },
  {
    id: 14,
    name: "Poblacion Budget Rooms",
    location: "Brgy. Central (Poblacion), Mati City",
    near: ["Mati Doctors College", "Mati City Hall", "Mati Public Market"],
    price: 1500,
    roomType: "Bedspace",
    gender: "Female",
    slots: 7,
    amenities: ["Water", "Electricity", "CR", "Kitchen"],
    description: "Super affordable bedspace right in the heart of Mati. Walking distance to the market, terminal, and Mati Doctors College. Safe and managed by the owner.",
    rules: ["Curfew at 9:00 PM", "No male visitors inside rooms", "No loud music"],
    landlord: { name: "Nena Castillo", phone: "0936-110-2456", email: "poblacionrooms@email.com" },
    images: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1464890100898-a385f744067f?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Central, Mati City, Davao Oriental"
  },
  {
    id: 15,
    name: "Baywalk View Boarding House",
    location: "Brgy. Matiao, Mati City",
    near: ["DOrSU", "Mati Baywalk"],
    price: 3800,
    roomType: "Single",
    gender: "Male",
    slots: 2,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "Clean single rooms with a view of the bay breeze. Quiet neighborhood ideal for studying. Includes CCTV, fast WiFi, and a shared kitchen.",
    rules: ["No smoking", "No drinking inside", "Visitors until 8:00 PM only"],
    landlord: { name: "Roberto Lim", phone: "0917-555-9080", email: "baywalkview@email.com" },
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Matiao, Mati City, Davao Oriental"
  },
  {
    id: 16,
    name: "Sainz Student Haven",
    location: "Brgy. Sainz, Mati City",
    near: ["Mati Polytechnic College", "Mati National Comprehensive High School"],
    price: 2000,
    roomType: "Double",
    gender: "Female",
    slots: 4,
    amenities: ["WiFi", "Water", "Electricity", "CR", "Kitchen"],
    description: "Friendly and secure boarding house for female students near Mati Polytechnic College. Spacious double rooms with cabinets and study area.",
    rules: ["Curfew at 9:30 PM", "No male visitors in rooms", "Keep rooms clean"],
    landlord: { name: "Gloria Bautista", phone: "0945-670-1234", email: "sainzhaven@email.com" },
    images: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Sainz, Mati City, Davao Oriental"
  },
  {
    id: 17,
    name: "Madang Cozy Dorm",
    location: "Brgy. Madang, Mati City",
    near: ["Mati Doctors College", "Mati City Terminal"],
    price: 1800,
    roomType: "Bedspace",
    gender: "Male",
    slots: 6,
    amenities: ["WiFi", "Water", "Electricity", "CR"],
    description: "Simple and affordable bedspace for male students. Close to the terminal for easy commuting. Free WiFi and water included.",
    rules: ["No gambling", "No smoking inside", "Lights off at 10:30 PM in common areas"],
    landlord: { name: "Eddie Soriano", phone: "0999-221-4567", email: "madangcozy@email.com" },
    images: [
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1499916078039-922301b0eb9b?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Madang, Mati City, Davao Oriental"
  },
  {
    id: 18,
    name: "Mayo Breeze Residences",
    location: "Brgy. Mayo, Mati City",
    near: ["Mati Polytechnic College", "Mayo Bay"],
    price: 4200,
    roomType: "Single",
    gender: "Mixed",
    slots: 3,
    amenities: ["WiFi", "Water", "Electricity", "Kitchen", "CR", "CCTV"],
    description: "Premium single rooms in a quiet area of Mayo. Fully furnished with bed, cabinet, and study desk. Ideal for students who want privacy and comfort.",
    rules: ["No parties", "No smoking", "Visitors in common area only", "Curfew at 10:00 PM"],
    landlord: { name: "Teresa Aquino", phone: "0916-443-7788", email: "mayobreeze@email.com" },
    images: [
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486304873000-235643847519?w=1200&q=80&auto=format&fit=crop"
    ],
    mapQuery: "Mayo, Mati City, Davao Oriental"
  }
];

// Merge in any landlord-added listings from localStorage
function getAllListings() {
  const custom = JSON.parse(localStorage.getItem('boardmate_custom_listings') || '[]');
  const deleted = JSON.parse(localStorage.getItem('boardmate_deleted_ids') || '[]');
  const base = BOARDING_HOUSES.filter(h => !deleted.includes(h.id));
  // custom items override base with same id
  const merged = [...base];
  custom.forEach(c => {
    const idx = merged.findIndex(m => m.id === c.id);
    if (idx >= 0) merged[idx] = c;
    else merged.push(c);
  });
  return merged;
}

function getListingById(id) {
  return getAllListings().find(h => h.id === Number(id));
}

function saveCustomListings(list) {
  localStorage.setItem('boardmate_custom_listings', JSON.stringify(list));
}

function getCustomListings() {
  return JSON.parse(localStorage.getItem('boardmate_custom_listings') || '[]');
}

function getDeletedIds() {
  return JSON.parse(localStorage.getItem('boardmate_deleted_ids') || '[]');
}

function nextListingId() {
  const all = getAllListings();
  return all.reduce((max, h) => Math.max(max, h.id), 0) + 1;
}

// --- Supabase Cloud Sync ---
let cloudCache = null;

async function fetchCloudListings() {
  try {
    if (!window.supabaseClient) return [];
    const { data, error } = await window.supabaseClient.from('listings').select('*');
    if (error) throw error;
    return (data || []).map(r => r.data);
  } catch (e) {
    console.warn('Cloud load failed, using local only', e);
    return [];
  }
}

async function getAllListingsAsync() {
  const local = getAllListings();
  const cloud = await fetchCloudListings();
  const merged = [...local];
  cloud.forEach(c => {
    const idx = merged.findIndex(m => String(m.id) === String(c.id));
    if (idx >= 0) merged[idx] = c;
    else merged.push(c);
  });
  return merged;
}

async function syncListingToCloud(listing) {
  try {
    if (!window.supabaseClient) return;
    await window.supabaseClient.from('listings').upsert({
      id: String(listing.id),
      data: listing
    });
  } catch (e) { console.warn('Cloud save failed', e); }
}

async function deleteListingFromCloud(id) {
  try {
    if (!window.supabaseClient) return;
    await window.supabaseClient.from('listings').delete().eq('id', String(id));
  } catch (e) { console.warn('Cloud delete failed', e); }
}




