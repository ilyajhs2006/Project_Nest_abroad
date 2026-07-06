// Unsplash photo sets per accommodation type/country
const photoSets = {
  // USA
  1: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800'],
  2: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'],
  3: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800'],
  4: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800','https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
  // UK
  5: ['https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800','https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'],
  6: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800'],
  7: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
  8: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800','https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800','https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800'],
  // Canada
  9: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800'],
  10: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
  11: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
  12: ['https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'],
  // Australia
  13: ['https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800','https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800','https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800'],
  14: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800','https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'],
  15: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800','https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800'],
  16: ['https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800'],
  // Germany
  17: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800'],
  18: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
  19: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800','https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800'],
  // France
  20: ['https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'],
  21: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800','https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
  22: ['https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800','https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800'],
  // Singapore
  23: ['https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800'],
  24: ['https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800','https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
  25: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'],
  // UAE
  26: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
  27: ['https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800','https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800','https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800'],
  28: ['https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'],
  // New Zealand
  29: ['https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800','https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800'],
  30: ['https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800','https://images.unsplash.com/photo-1631049552057-403cdb8f0658?w=800','https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800','https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800'],
  // Netherlands
  31: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800','https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800','https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800','https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800'],
  32: ['https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800','https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800','https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'],
};

const descTemplates = {
  dorm: (name, city) => `${name} is a modern university-affiliated dormitory situated in the heart of ${city}. Designed specifically for international students, it offers a safe, structured, and community-focused living environment. All rooms are furnished and include access to shared study halls, laundry facilities, and 24/7 support staff.`,
  hostel: (name, city) => `${name} is a vibrant student hostel in ${city}, popular among Indian students for its welcoming atmosphere and unbeatable location. Dormitory and private room options available. The common kitchen, lounge, and regular cultural events make it easy to meet fellow students from around the world.`,
  stay: (name, city) => `${name} is a fully furnished private accommodation in ${city}, ideal for students seeking comfort and privacy. The property features modern interiors, high-speed WiFi, and is within easy commute distance of major universities and city transit. Bills included in rent.`,
  pg: (name, city) => `${name} is a homely PG accommodation in ${city} with a special focus on Indian students. Enjoy home-cooked Indian meals, a warm community, and support from fellow Indians already settled in the city. The owner is always available to help you settle in.`,
};

const accommodations = [
  // USA
  { id:1, country:'usa', countryName:'United States', flag:'🇺🇸', city:'New York, NY', name:'Manhattan Student Commons', type:'dorm', owner:'James McCarthy', email:'james.mccarthy@mscnyc.edu', price:'mid', amenities:['WiFi','Laundry','Study Room','24/7 Desk','Common Kitchen'], verified:true, bg:'linear-gradient(135deg,#1a2a6c,#b21f1f,#fdbb2d)' },
  { id:2, country:'usa', countryName:'United States', flag:'🇺🇸', city:'Boston, MA', name:'Beacon Hill Hostel', type:'hostel', owner:'Sarah Lin', email:'sarah@beaconhostel.com', price:'budget', amenities:['WiFi','Kitchen','Locker','Events','Common Area'], verified:true, bg:'linear-gradient(135deg,#134e5e,#71b280)' },
  { id:3, country:'usa', countryName:'United States', flag:'🇺🇸', city:'San Francisco, CA', name:'Bay Area International Stay', type:'stay', owner:'Ravi Menon', email:'ravi.menon@baihouse.com', price:'premium', amenities:['WiFi','AC','Gym','Indian Kitchen','Bills Incl.'], verified:true, bg:'linear-gradient(135deg,#f7971e,#ffd200)' },
  { id:4, country:'usa', countryName:'United States', flag:'🇺🇸', city:'Chicago, IL', name:'Lakeview PG for Students', type:'pg', owner:'Anjali Bose', email:'anjali.bose@lakeviewpg.org', price:'budget', amenities:['WiFi','Meals','AC','Indian Food','Veg Options'], verified:false, bg:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)' },
  // UK
  { id:5, country:'uk', countryName:'United Kingdom', flag:'🇬🇧', city:'London', name:'King\'s Cross Student House', type:'stay', owner:'Oliver Bennett', email:'oliver@kxshouse.co.uk', price:'mid', amenities:['WiFi','Bills Incl.','Tube Access','Furnished','Washing Machine'], verified:true, bg:'linear-gradient(135deg,#c94b4b,#4b134f)' },
  { id:6, country:'uk', countryName:'United Kingdom', flag:'🇬🇧', city:'Manchester', name:'Northern Quarter Hostel', type:'hostel', owner:'Emily Clarke', email:'emily.clarke@nqhostel.co.uk', price:'budget', amenities:['WiFi','Common Area','Locker','Kitchen','Free Breakfast'], verified:true, bg:'linear-gradient(135deg,#2c3e50,#3498db)' },
  { id:7, country:'uk', countryName:'United Kingdom', flag:'🇬🇧', city:'Edinburgh', name:'Old Town Scholar Dorms', type:'dorm', owner:'Hamish Murray', email:'h.murray@otsedorms.ac.uk', price:'budget', amenities:['WiFi','Laundry','24/7 Desk','Study Hall','Gym'], verified:true, bg:'linear-gradient(135deg,#1d2b64,#f8cdda)' },
  { id:8, country:'uk', countryName:'United Kingdom', flag:'🇬🇧', city:'Birmingham', name:'Desi PG — Indian Meals', type:'pg', owner:'Sunita Patel', email:'sunita@desipg-bham.co.uk', price:'budget', amenities:['Indian Food','WiFi','AC','Veg Meals','Temple Near'], verified:true, bg:'linear-gradient(135deg,#11998e,#38ef7d)' },
  // Canada
  { id:9, country:'canada', countryName:'Canada', flag:'🇨🇦', city:'Toronto, ON', name:'Maple Leaf Student Suites', type:'stay', owner:'Marie Tremblay', email:'marie@mapleleafsuites.ca', price:'mid', amenities:['WiFi','Gym','Bike Storage','Furnished','Bills Incl.'], verified:true, bg:'linear-gradient(135deg,#e52d27,#b31217)' },
  { id:10, country:'canada', countryName:'Canada', flag:'🇨🇦', city:'Vancouver, BC', name:'Pacific Rim Dorms', type:'dorm', owner:'Kevin Nguyen', email:'kevin.n@pacificrimdorms.ca', price:'mid', amenities:['WiFi','Laundry','Study Hall','Cafeteria','Security'], verified:true, bg:'linear-gradient(135deg,#56ccf2,#2f80ed)' },
  { id:11, country:'canada', countryName:'Canada', flag:'🇨🇦', city:'Montreal, QC', name:'Plateau Hostel Montréal', type:'hostel', owner:'Sophie Bouchard', email:'sophie@plateauhostel.ca', price:'budget', amenities:['WiFi','Kitchen','Events','Locker','Common Room'], verified:false, bg:'linear-gradient(135deg,#fcc200,#f7400d)' },
  { id:12, country:'canada', countryName:'Canada', flag:'🇨🇦', city:'Calgary, AB', name:'Prairies Indian PG', type:'pg', owner:'Gurpreet Singh', email:'gurpreet@prairiespg.ca', price:'budget', amenities:['Indian Meals','WiFi','Gurdwara Nearby','Parking','AC'], verified:true, bg:'linear-gradient(135deg,#ff6e7f,#bfe9ff)' },
  // Australia
  { id:13, country:'australia', countryName:'Australia', flag:'🇦🇺', city:'Sydney, NSW', name:'Harbour Bridge Student Lodge', type:'stay', owner:'Luke Patterson', email:'luke@hbstudentlodge.com.au', price:'mid', amenities:['WiFi','Balcony','Pool','Gym','Bills Incl.'], verified:true, bg:'linear-gradient(135deg,#f46b45,#eea849)' },
  { id:14, country:'australia', countryName:'Australia', flag:'🇦🇺', city:'Melbourne, VIC', name:'Carlton Hostel Melbourne', type:'hostel', owner:'Jessica Wong', email:'jessica@carltonhostel.com.au', price:'budget', amenities:['WiFi','Kitchen','Tram Pass','Locker','Events'], verified:true, bg:'linear-gradient(135deg,#42275a,#734b6d)' },
  { id:15, country:'australia', countryName:'Australia', flag:'🇦🇺', city:'Brisbane, QLD', name:'Sunshine State Dorms', type:'dorm', owner:'Michael O\'Brien', email:'m.obrien@sunshinedorms.edu.au', price:'mid', amenities:['WiFi','AC','Sport Facility','Study Hall','Laundry'], verified:true, bg:'linear-gradient(135deg,#1fa2ff,#12d8fa,#a6ffcb)' },
  { id:16, country:'australia', countryName:'Australia', flag:'🇦🇺', city:'Adelaide, SA', name:'Desi Hub Adelaide', type:'pg', owner:'Kavya Reddy', email:'kavya.reddy@desihub-adl.com', price:'budget', amenities:['Indian Kitchen','WiFi','Prayer Room','Veg Meals','AC'], verified:true, bg:'linear-gradient(135deg,#cc2b5e,#753a88)' },
  // Germany
  { id:17, country:'germany', countryName:'Germany', flag:'🇩🇪', city:'Berlin', name:'Berlin Mitte Student Haus', type:'dorm', owner:'Lukas Becker', email:'lukas.becker@bmsthaus.de', price:'budget', amenities:['WiFi','Bike Room','U-Bahn Close','Laundry','Study Lounge'], verified:true, bg:'linear-gradient(135deg,#373b44,#4286f4)' },
  { id:18, country:'germany', countryName:'Germany', flag:'🇩🇪', city:'Munich', name:'Oktoberfest District Stay', type:'stay', owner:'Hannah Schmidt', email:'hannah.schmidt@odstay.de', price:'mid', amenities:['WiFi','German Classes','Gym','Furnished','Bills Incl.'], verified:true, bg:'linear-gradient(135deg,#0052d4,#4364f7,#6fb1fc)' },
  { id:19, country:'germany', countryName:'Germany', flag:'🇩🇪', city:'Hamburg', name:'Harbour Hostel HH', type:'hostel', owner:'Nina Weber', email:'nina@harbourhostelhh.de', price:'budget', amenities:['WiFi','Locker','Events','Kitchen','Common Room'], verified:false, bg:'linear-gradient(135deg,#e44d26,#f16529)' },
  // France
  { id:20, country:'france', countryName:'France', flag:'🇫🇷', city:'Paris', name:'Marais International Hostel', type:'hostel', owner:'Claire Dubois', email:'claire@marais-hostel.fr', price:'budget', amenities:['WiFi','Metro Card','Café','Locker','Kitchen'], verified:true, bg:'linear-gradient(135deg,#3a7bd5,#3a6073)' },
  { id:21, country:'france', countryName:'France', flag:'🇫🇷', city:'Lyon', name:'Presqu\'île Student Rooms', type:'stay', owner:'Étienne Moreau', email:'etienne@presquile-rooms.fr', price:'mid', amenities:['WiFi','Kitchen','Bills Incl.','Furnished','Quiet Area'], verified:true, bg:'linear-gradient(135deg,#e96c4b,#f7d270)' },
  { id:22, country:'france', countryName:'France', flag:'🇫🇷', city:'Bordeaux', name:'Wine Capital PG', type:'pg', owner:'Preethi Nair', email:'preethi.nair@bordeauxpg.fr', price:'budget', amenities:['Indian Cooking','WiFi','French Classes','Veg Meals','AC'], verified:true, bg:'linear-gradient(135deg,#834d9b,#d04ed6)' },
  // Singapore
  { id:23, country:'singapore', countryName:'Singapore', flag:'🇸🇬', city:'Clementi', name:'NUS Student Lodge', type:'dorm', owner:'Wei Lin Tan', email:'weilin@nuslodge.edu.sg', price:'budget', amenities:['WiFi','AC','24/7 Security','Study Hall','Cafeteria'], verified:true, bg:'linear-gradient(135deg,#da1212,#d44000)' },
  { id:24, country:'singapore', countryName:'Singapore', flag:'🇸🇬', city:'Little India', name:'Little India PG — Desi Comfort', type:'pg', owner:'Rajesh Kumar', email:'rajesh@littleindiapg.sg', price:'budget', amenities:['Indian Food','WiFi','MRT Near','Temple Near','AC'], verified:true, bg:'linear-gradient(135deg,#ff9a44,#fc6076)' },
  { id:25, country:'singapore', countryName:'Singapore', flag:'🇸🇬', city:'Bugis', name:'Bugis Heritage Hostel', type:'hostel', owner:'Faizal Rahman', email:'faizal@bugishostel.sg', price:'budget', amenities:['WiFi','Locker','City View','Kitchen','Events'], verified:true, bg:'linear-gradient(135deg,#0099f7,#f11712)' },
  // UAE
  { id:26, country:'uae', countryName:'UAE', flag:'🇦🇪', city:'Dubai', name:'Dubai Knowledge Village Stay', type:'stay', owner:'Omar Al-Rashidi', email:'omar@dkvstay.ae', price:'premium', amenities:['WiFi','AC','Pool','Gym','Concierge'], verified:true, bg:'linear-gradient(135deg,#c94b4b,#4b134f)' },
  { id:27, country:'uae', countryName:'UAE', flag:'🇦🇪', city:'Abu Dhabi', name:'Khalifa City Dorm Complex', type:'dorm', owner:'Aisha Mohammed', email:'aisha@khalifadorms.ae', price:'mid', amenities:['WiFi','AC','Security','Cafeteria','Gym'], verified:true, bg:'linear-gradient(135deg,#00c6ff,#0072ff)' },
  { id:28, country:'uae', countryName:'UAE', flag:'🇦🇪', city:'Sharjah', name:'Indian Student PG Sharjah', type:'pg', owner:'Dinesh Kapoor', email:'dinesh@indiapg-shj.ae', price:'budget', amenities:['Indian Food','WiFi','AC','Veg Meals','Parking'], verified:true, bg:'linear-gradient(135deg,#f7971e,#ffd200)' },
  // New Zealand
  { id:29, country:'newzealand', countryName:'New Zealand', flag:'🇳🇿', city:'Auckland', name:'Sky Tower Backpackers', type:'hostel', owner:'Jack Reynolds', email:'jack@skytowerbackpackers.co.nz', price:'budget', amenities:['WiFi','Kitchen','Locker','Events','City View'], verified:true, bg:'linear-gradient(135deg,#134e5e,#71b280)' },
  { id:30, country:'newzealand', countryName:'New Zealand', flag:'🇳🇿', city:'Wellington', name:'Windswept Student Residency', type:'dorm', owner:'Aroha Ngata', email:'aroha@windsweptres.co.nz', price:'budget', amenities:['WiFi','Laundry','Study Room','Common Kitchen','24/7 Desk'], verified:true, bg:'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)' },
  // Netherlands
  { id:31, country:'netherlands', countryName:'Netherlands', flag:'🇳🇱', city:'Amsterdam', name:'Canal House International Rooms', type:'stay', owner:'Lotte van der Berg', email:'lotte@canalhouse-ams.nl', price:'premium', amenities:['WiFi','Bike Incl.','Canal View','Bills Incl.','Furnished'], verified:true, bg:'linear-gradient(135deg,#f12711,#f5af19)' },
  { id:32, country:'netherlands', countryName:'Netherlands', flag:'🇳🇱', city:'Delft', name:'Delft Dorms — TU Affiliated', type:'dorm', owner:'Pieter de Vries', email:'pieter@delftdorms.nl', price:'budget', amenities:['WiFi','Lab Access','Lounge','Laundry','Study Hall'], verified:true, bg:'linear-gradient(135deg,#0052d4,#65c7f7,#9cecfb)' },
];

const avatarColors = ['#f5a623','#e85d75','#4ecdc4','#9b59b6','#2ecc71','#e74c3c','#3498db','#f39c12'];
let activeBudget = '';
let currentSlide = 0;
let currentPhotos = [];
let currentAccom = null;

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
}

function getAvatarColor(name) {
  let hash = 0;
  for(let c of name) hash += c.charCodeAt(0);
  return avatarColors[hash % avatarColors.length];
}

function typeClass(type) {
  return { dorm:'type-dorm', hostel:'type-hostel', stay:'type-stay', pg:'type-pg' }[type] || 'type-hostel';
}

function typeLabel(type) {
  return { dorm:'🏛 Uni Dorm', hostel:'🏠 Hostel', stay:'🛏 Private Stay', pg:'👥 PG / Shared' }[type] || type;
}

function priceLabel(price) {
  return { budget:'Budget Friendly', mid:'Mid Range', premium:'Premium' }[price] || price;
}

function applyFilters() {
  const country = document.getElementById('countryFilter').value;
  const type = document.getElementById('typeFilter').value;
  const name = document.getElementById('nameSearch').value.toLowerCase();
  const filtered = accommodations.filter(a => {
    if(country && a.country !== country) return false;
    if(type && a.type !== type) return false;
    if(name && !a.name.toLowerCase().includes(name) && !a.city.toLowerCase().includes(name)) return false;
    if(activeBudget && a.price !== activeBudget) return false;
    return true;
  });
  renderListings(filtered);
}

function setBudget(btn, budget) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  activeBudget = budget;
  applyFilters();
}

function renderListings(data) {
  const container = document.getElementById('listingsContainer');
  const noResults = document.getElementById('noResults');
  if(!data.length) { container.innerHTML = ''; noResults.style.display = 'block'; return; }
  noResults.style.display = 'none';
  const grouped = {};
  data.forEach(a => {
    if(!grouped[a.country]) grouped[a.country] = { name: a.countryName, flag: a.flag, items: [] };
    grouped[a.country].items.push(a);
  });
  let html = '';
  Object.values(grouped).forEach(group => {
    html += `
      <div class="country-header">
        <span class="country-flag-emoji">${group.flag}</span>
        <span class="country-name">${group.name}</span>
        <span class="country-count">${group.items.length} listing${group.items.length>1?'s':''}</span>
      </div>
      <div class="cards-grid">${group.items.map(a => renderCard(a)).join('')}</div>
    `;
  });
  container.innerHTML = html;
}

function renderCard(a) {
  const color = getAvatarColor(a.owner);
  const chips = a.amenities.slice(0,3).map(am => `<span class="meta-chip">${am}</span>`).join('');
  const verifiedBadge = a.verified ? '<span class="meta-chip green">✓ Verified</span>' : '';
  const photos = photoSets[a.id] || [];
  const thumbSrc = photos[0] || '';
  return `
    <div class="card" onclick="openModal(${a.id})">
      <div class="card-header">
        <div class="card-bg" style="${thumbSrc ? `background-image:url('${thumbSrc}');background-size:cover;background-position:center;` : `background:${a.bg}`}"></div>
        <span class="type-badge ${typeClass(a.type)}">${typeLabel(a.type)}</span>
        ${photos.length > 1 ? `<span style="position:absolute;bottom:12px;right:12px;z-index:1;background:rgba(0,0,0,0.6);border-radius:12px;padding:3px 9px;font-size:0.7rem;color:#fff;backdrop-filter:blur(4px)">📷 ${photos.length} photos</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-name">${a.name}</div>
        <div class="card-location">📍 ${a.city}</div>
        <div class="card-divider"></div>
        <div class="owner-info">
          <div class="owner-avatar" style="background:${color}20;color:${color};border:2px solid ${color}40">${getInitials(a.owner)}</div>
          <div class="owner-details">
            <div class="owner-name">${a.owner}</div>
            <div class="owner-label">Property Owner</div>
          </div>
        </div>
        <div class="email-row">
          <span class="email-icon">✉</span>
          <span class="email-text">${a.email}</span>
          <button class="copy-btn" onclick="copyEmail(event,'${a.email}')">Copy</button>
        </div>
        <div class="card-meta">
          ${verifiedBadge}
          <span class="meta-chip orange">💰 ${priceLabel(a.price)}</span>
          ${chips}
        </div>
      </div>
    </div>
  `;
}

function copyEmail(e, email) {
  e.stopPropagation();
  navigator.clipboard.writeText(email).then(() => showToast('✅ Email copied: ' + email));
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function openModal(id) {
  currentAccom = accommodations.find(a => a.id == id);
  if(!currentAccom) return;
  currentPhotos = photoSets[id] || [];
  currentSlide = 0;

  // Build gallery slides
  const slidesEl = document.getElementById('gallerySlides');
  const thumbsEl = document.getElementById('galleryThumbs');
  slidesEl.innerHTML = currentPhotos.map(src => `
    <div class="gallery-slide">
      <img src="${src}" alt="Property photo" loading="lazy" onerror="this.parentElement.style.background='var(--surface)'">
    </div>
  `).join('');
  thumbsEl.innerHTML = currentPhotos.map((src, i) => `
    <div class="gallery-thumb ${i===0?'active':''}" onclick="goToSlide(${i})">
      <img src="${src}" alt="thumb" loading="lazy">
    </div>
  `).join('');
  updateGalleryUI();

  // Fill info
  const color = getAvatarColor(currentAccom.owner);
  document.getElementById('modalTitle').textContent = currentAccom.name;
  document.getElementById('modalLocation').textContent = '📍 ' + currentAccom.city + ', ' + currentAccom.countryName + ' ' + currentAccom.flag;

  const typeBadge = document.getElementById('modalTypeBadge');
  typeBadge.textContent = typeLabel(currentAccom.type);
  typeBadge.className = 'modal-type-badge ' + typeClass(currentAccom.type);

  document.getElementById('modalAmenities').innerHTML = currentAccom.amenities.map(a => `<span class="modal-amenity">${a}</span>`).join('');

  const desc = descTemplates[currentAccom.type] ? descTemplates[currentAccom.type](currentAccom.name, currentAccom.city) : '';
  document.getElementById('modalDesc').textContent = desc;

  const avatar = document.getElementById('modalAvatar');
  avatar.textContent = getInitials(currentAccom.owner);
  avatar.style.background = color + '20';
  avatar.style.color = color;
  avatar.style.border = '2px solid ' + color + '40';

  document.getElementById('modalOwnerName').textContent = currentAccom.owner;
  document.getElementById('modalEmail').textContent = currentAccom.email;
  document.getElementById('modalCopyBtn').onclick = () => {
    navigator.clipboard.writeText(currentAccom.email).then(() => showToast('✅ Email copied: ' + currentAccom.email));
  };

  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateGalleryUI() {
  document.getElementById('gallerySlides').style.transform = `translateX(-${currentSlide * 100}%)`;
  document.getElementById('galleryCounter').textContent = `${currentSlide + 1} / ${currentPhotos.length}`;
  document.querySelectorAll('.gallery-thumb').forEach((t, i) => t.classList.toggle('active', i === currentSlide));
}

function slideGallery(dir) {
  currentSlide = (currentSlide + dir + currentPhotos.length) % currentPhotos.length;
  updateGalleryUI();
}

function goToSlide(i) {
  currentSlide = i;
  updateGalleryUI();
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

function sendMessage() {
  closeModal();
  showToast('📬 Enquiry sent to ' + (currentAccom?.owner || 'owner') + '!');
}

document.getElementById('modal').addEventListener('click', function(e) {
  if(e.target === this) closeModal();
});

// Keyboard navigation for gallery
document.addEventListener('keydown', function(e) {
  if(!document.getElementById('modal').classList.contains('open')) return;
  if(e.key === 'ArrowLeft') slideGallery(-1);
  if(e.key === 'ArrowRight') slideGallery(1);
  if(e.key === 'Escape') closeModal();
});

renderListings(accommodations);
  