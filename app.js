const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
// Leaflet (map library) served from node_modules, so the map works without a CDN
app.use("/vendor/leaflet", express.static(path.join(__dirname, "node_modules/leaflet/dist")));
app.use(express.urlencoded({ extended: true }));

// All KNUST halls, colleges, libraries, landmarks and hostels (one shared list)
const KNUST_LOCATIONS = require("./data/knust-locations");
// Verified drop-off points with map coordinates and opening hours
const DROP_OFFS = require("./data/drop-off-points");
// The drop-off point an item's "held at" text refers to (first match wins), or null
const dropOffIdFor = (text = "") =>
  DROP_OFFS.points.find((p) => p.match.some((word) => text.toLowerCase().includes(word.toLowerCase())))?.id || null;
// Landing search dropdown: { "Group": [[matchWord, name], ...] }
const searchLocations = Object.fromEntries(
  KNUST_LOCATIONS.map((g) => [g.group, g.places.map((p) => [p.match, p.name])])
);
// Browse filter: [{ label, options: [[id, name], ...] }]
const campusZones = KNUST_LOCATIONS.map((g) => ({
  label: g.group,
  options: g.places.map((p) => [p.id, p.name]),
}));

// Landing page (TekFind design). Demo data until the database is wired up.
const landingData = {
  totals: { found: 48, lost: 23 },
  categories: [
    { value: "IDs & Cards", label: "IDs & Cards", icon: "badge", count: 18 },
    { value: "Phones & Laptops", label: "Phones & Electronics", icon: "smartphone", count: 12 },
    { value: "Bags & Wallets", label: "Bags & Wallets", icon: "backpack", count: 9 },
    { value: "Keys", label: "Keys & Lanyards", icon: "key", count: 14 },
    { value: "Calculators & Books", label: "Books & Calculators", icon: "calculate", count: 7 },
    { value: "Accessories", label: "Bottles & Wearables", icon: "headphones", count: 11 },
  ],
  locations: searchLocations,
  foundItems: [
    { category: "Phones & Laptops", image: "/images/tekfind/dell-charger.jpg", alt: "Black Dell Laptop Charger", title: "Black Dell Laptop Charger (65W)", when: "18 mins ago", place: "Prempeh II Library (Ground Floor)", custody: "Held at Library Security Desk" },
    { category: "IDs & Cards", image: "/images/tekfind/student-id.jpg", alt: "Blurred KNUST Student ID", blurred: true, title: "KNUST Student ID (Kwame O. • 2091****)", when: "42 mins ago", place: "Unity Hall (Conti) Porter's Lodge", custody: "Held at Conti Porter's Lodge" },
    { category: "Calculators & Books", image: "/images/tekfind/casio-calc.jpg", alt: "Blue Casio fx-991EX Calculator", title: "Blue Casio fx-991EX Calculator", when: "1 hr ago", place: "College of Engineering Auditorium", custody: "Verified Finder" },
    { category: "Keys", image: "/images/tekfind/toyota-keys.jpg", alt: "Bunch of 3 Keys with Toyota Tag", title: "Bunch of 3 Keys with Toyota Tag", when: "2 hrs ago", place: "Commercial Area Shuttle Stop", custody: "Held at Campus Security Post" },
    { category: "Bags & Wallets", image: "/images/tekfind/leather-wallet.jpg", alt: "Brown Leather Wallet", title: "Brown Leather Wallet", when: "3 hrs ago", place: "Republic Hall Forecourt", custody: "Held at Republic Porter's Lodge" },
    { category: "Accessories", image: "/images/tekfind/airpods-case.jpg", alt: "AirPods Pro Case", title: "AirPods Pro Case", when: "4 hrs ago", place: "College of Science (Casely-Hayford)", custody: "Verified Finder" },
    { category: "Phones & Laptops", image: "/images/tekfind/samsung-phone.jpg", alt: "Samsung Galaxy A54", title: "Samsung Galaxy A54 (Cracked Screen Protector)", when: "5 hrs ago", place: "Brunei Complex Shuttle Stop", custody: "Held at Brunei Security Desk" },
    { category: "Bags & Wallets", image: "/images/tekfind/gym-bag.jpg", alt: "Red Drawstring Gym Bag", title: "Red Drawstring Gym Bag", when: "Yesterday", place: "Paa Joe Sports Complex", custody: "Held at Paa Joe Gate Office" },
  ],
  lostAlerts: [
    { title: "Space Grey MacBook Air M2", when: "35 mins ago", note: "Last seen near CoHSS Lecture Block B. Reward offered for safe return." },
    { title: "Black HP Backpack with Lab Coat", when: "2 hrs ago", note: "Left on campus shuttle between Commercial Area and Hall 7." },
  ],
};
app.get("/", (req, res) => res.render("student/landing", landingData));

// Browse Items (TekFind "Explore & Filter Campus Feed" design). Demo data for now.
const browseData = {
  totals: landingData.totals,
  categories: landingData.categories,
  zones: campusZones,
  // hoursAgo drives the date filter and "Most Recent" sort; atDropOff drives the drop-off filter.
  items: [
    { status: "found", category: "IDs & Cards", zone: "prempeh-ii-library", hoursAgo: 0.25, atDropOff: true, image: "/images/tekfind/student-id.jpg", alt: "Blurred KNUST Student ID", blurred: true, title: "KNUST Student ID (Abena M. • 2094****)", when: "14 mins ago", place: "Prempeh II Library (2nd Floor)", tag: "At Prempeh II Library Desk" },
    { status: "found", category: "Phones & Laptops", zone: "college-of-engineering", hoursAgo: 1, atDropOff: true, image: "/images/tekfind/dell-charger.jpg", alt: "Dell 65W USB-C Laptop Charger", title: "Dell 65W USB-C Laptop Charger", when: "1 hr ago", place: "College of Engineering Auditorium", tag: "At Unity Hall (Conti) Porter's Lodge" },
    { status: "lost", category: "Phones & Laptops", zone: "commercial-area", hoursAgo: 2, atDropOff: false, icon: "smartphone", title: "Lost: Silver iPhone 13 (Blue Case)", when: "2 hrs ago", place: "Commercial Area → Brunei Shuttle", tag: "Reward / Urgent" },
    { status: "found", category: "Calculators & Books", zone: "college-of-science", hoursAgo: 3, atDropOff: false, image: "/images/tekfind/casio-calc.jpg", alt: "Casio fx-991EX Scientific Calculator", title: "Casio fx-991EX Scientific Calculator", when: "3 hrs ago", place: "Cosmo / Science Lecture Block", tag: "With Verified Finder" },
    { status: "found", category: "IDs & Cards", zone: "republic-hall", hoursAgo: 5, atDropOff: true, image: "/images/tekfind/id-card-placeholder.jpg", alt: "Blurred Ghana Card", blurred: true, title: "Ghana Card (Kwaku B. • GHA-724****)", when: "5 hrs ago", place: "Republic Hall (Repu) Car Park", tag: "At Republic Hall Porter's Lodge" },
    { status: "lost", category: "Bags & Wallets", zone: "paa-joe-stadium", hoursAgo: 26, atDropOff: false, icon: "backpack", title: "Lost: Black HP Backpack + Lab Coat", when: "Yesterday", place: "Central Lab / Paa Joe", tag: "Active Search" },
  ],
};
app.get("/browse", (req, res) => res.render("student/browse", browseData));

// Item detail and ownership check (TekFind "Item Detail & Ownership Verification" design).
// Demo reference IDs, given by position: keep the lists above in the same order.
browseData.items.filter((it) => it.status === "found").forEach((it, i) => (it.id = `TF-${2048 + i}`));
landingData.foundItems.forEach((it, i) => (it.id = `TF-${2101 + i}`));
const foundCatalog = [...browseData.items.filter((it) => it.status === "found"), ...landingData.foundItems];

// The question the finder asks a claimant, and an example answer, per category.
const CLAIM_QUESTIONS = {
  "IDs & Cards": ["What are the last 4 digits of your Student Reference Number, and what color/design is on the back of the card holder?", "e.g., 4829, has a small Kumasi sticker..."],
  "Phones & Laptops": ["Describe the lock screen wallpaper, or any sticker, case or scratch on it.", "e.g., blue case, small crack in the top-left corner..."],
  "Calculators & Books": ["What name or mark is written on it, and where?", "e.g., initials K.A. on the back in black marker..."],
  "Keys": ["How many keys are on the ring, and what else is attached to it?", "e.g., 3 keys, a Toyota tag and a red bead..."],
  "Bags & Wallets": ["Name two things that were inside it, and any mark on the outside.", "e.g., a blue pen and a lecture timetable..."],
  "Accessories": ["Describe any engraving, sticker, colour or scratch on it.", "e.g., small 'KB' engraved on the case..."],
};
// Extra details for items that have them (TF-2048 is the item shown in the Stitch design).
const ITEM_DETAILS = {
  "TF-2048": {
    categoryDetail: "IDs & Cards • KNUST Student ID",
    place: "Prempeh II Library (2nd Floor, Silent Reading Zone)",
    description: "Found lying near the charging sockets on the 2nd floor of Prempeh II Library. Card is inside a clear plastic holder with a green lanyard.",
    holder: "Prempeh II Library Security & Help Desk",
    backNote: "Back view — clear plastic holder with green lanyard",
  },
};

function itemDetail(it) {
  const custody = it.tag || it.custody || "";
  const [question, answerHint] = CLAIM_QUESTIONS[it.category] || CLAIM_QUESTIONS.Accessories;
  const detail = {
    categoryDetail: it.category,
    description: "Reported by a campus finder. More details are shared once ownership is confirmed.",
    backNote: "Back view stays hidden until ownership is confirmed",
    question,
    answerHint,
    ...it,
    atDropOff: it.atDropOff ?? !/verified finder/i.test(custody),
    holder: custody.replace(/^(Held at|At|With)\s+/i, ""),
    ...ITEM_DETAILS[it.id],
  };
  // Which map pin the item is held at, for "View Desk Location & Hours" links
  detail.dropOffId = detail.atDropOff ? dropOffIdFor(detail.holder) : null;
  return detail;
}

// "Near" means the same campus zone, or a place starting with the same two words.
const placeKey = (place) => place.toLowerCase().split(/\s+/).slice(0, 2).join(" ");
function similarItems(item) {
  const others = foundCatalog.filter((o) => o.id !== item.id);
  const near = others.filter((o) => (item.zone && o.zone === item.zone) || placeKey(o.place) === placeKey(item.place));
  const area = item.place.replace(/\s*\(.*\)$/, "");
  // Items near this one first, then everything else recently found
  const rest = others.filter((o) => !near.includes(o));
  return near.length
    ? { similar: [...near, ...rest], similarHeading: `Not yours? Items found near ${area} and around campus` }
    : { similar: others, similarHeading: "Not yours? Other recently found items" };
}

function renderItem(req, res, extra = {}) {
  const raw = foundCatalog.find((it) => it.id === String(req.params.id).toUpperCase());
  if (!raw) {
    return res.status(404).send('<p style="font-family:sans-serif">That item could not be found. <a href="/browse">Browse items</a></p>');
  }
  const item = itemDetail(raw);
  res.render("student/item", {
    item,
    ...similarItems(item),
    claimed: false,
    pickupCode: "",
    error: "",
    values: { answer: "", name: "", contact: "" },
    ...extra,
  });
}

app.get("/items/:id", (req, res) => renderItem(req, res));

// Frontend only for now: nothing is saved and the answer is not checked yet.
app.post("/items/:id/claim", (req, res) => {
  const values = {
    answer: String(req.body.answer || "").trim(),
    name: String(req.body.name || "").trim(),
    contact: String(req.body.contact || "").trim(),
  };
  if (!values.answer || !values.name || !values.contact) {
    return renderItem(req, res, { values, error: "Please answer the question and fill in your name and contact." });
  }
  renderItem(req, res, { claimed: true, pickupCode: `TF-${Math.floor(1000 + Math.random() * 9000)}` });
});

// Lost alert detail and "I found this" response (TekFind "Lost Alert Detail & Match" design).
// Demo reference IDs, given by position like the found items above.
browseData.items.filter((it) => it.status === "lost").forEach((it, i) => (it.id = `LA-${1092 + i}`));
landingData.lostAlerts.forEach((it, i) => (it.id = `LA-${1101 + i}`));
const lostCatalog = [...browseData.items.filter((it) => it.status === "lost"), ...landingData.lostAlerts];

// Owner details for each demo alert (LA-1092 is the alert shown in the Stitch design).
const LOST_DETAILS = {
  "LA-1092": {
    owner: "Kwabena T.",
    area: "Commercial Area",
    fullTitle: "Lost: Silver iPhone 13 (128GB) in Navy Blue Silicone Case",
    image: "/images/tekfind/iphone13-navy.jpg",
    alt: "Reference photo of silver iPhone 13 in navy blue silicone case",
    lastSeen: "Commercial Area Shuttle Stop → Brunei Hostel Route",
    lostAt: "Today, around 12:30 PM",
    categoryDetail: "Phones & Electronics • Apple",
    marks: "Small hairline crack on bottom-left screen protector; lockscreen has a photo of Asante Kotoko crest.",
    message: "Please if anyone picks this up around Comm Area or inside the Brunei shuttle, reach out or drop it at New Brunei Porter's Lodge. All my project notes are on it. Thank you!",
  },
  "LA-1093": {
    owner: "Esi A.",
    area: "Paa Joe",
    lastSeen: "Central Lab → Paa Joe Sports Complex",
    lostAt: "Yesterday, around 4:00 PM",
    categoryDetail: "Bags & Wallets • HP",
    marks: "Black HP backpack with a white lab coat inside; “E. Asante” written on the coat collar.",
    message: "My lab coat and practical manual are in the bag and I have a practical on Friday. Please drop it at any Porter's Lodge. Thank you!",
  },
  "LA-1101": {
    owner: "Yaw D.",
    area: "CoHSS",
    category: "Phones & Laptops",
    icon: "laptop_mac",
    lastSeen: "CoHSS Lecture Block B",
    lostAt: "Today, around 1:45 PM",
    categoryDetail: "Phones & Electronics • Apple",
    marks: "Space grey, KNUST SRC sticker on the lid and a small dent on one corner.",
  },
  "LA-1102": {
    owner: "Kojo M.",
    area: "Commercial Area",
    category: "Bags & Wallets",
    icon: "backpack",
    lastSeen: "Campus shuttle: Commercial Area → Hall 7",
    lostAt: "Today, around 12:00 PM",
    categoryDetail: "Bags & Wallets • HP",
    marks: "Black HP backpack with a white lab coat folded inside.",
  },
};

// Verified drop-off points a finder can choose (from the design).
const DROP_OFF_POINTS = {
  Hostels: ["New Brunei Hostel Porter's Lodge", "Old Brunei Porter's Lodge", "Hall 7 / SRC Hostel Desk"],
  "Halls & Landmarks": ["Prempeh II Library Security Desk", "Unity Hall (Conti) Porter's Lodge", "Commercial Area Security Post"],
};
const ALL_DROP_OFF_POINTS = Object.values(DROP_OFF_POINTS).flat();

function lostDetail(it) {
  const merged = { icon: "help", marks: "Not given", message: it.note || "", ...it, ...LOST_DETAILS[it.id] };
  const label = landingData.categories.find((c) => c.value === merged.category)?.label || merged.category || "Other";
  return {
    owner: "A KNUST student",
    fullTitle: merged.title,
    lastSeen: merged.place || "Not given",
    lostAt: merged.when,
    categoryDetail: label,
    ...merged,
    categoryLabel: label,
    ownerFirst: (merged.owner || "the owner").split(" ")[0],
  };
}

// Other alerts: the same area first, then the most recent ones.
function otherAlerts(alert) {
  const rest = lostCatalog.filter((o) => o.id !== alert.id).map(lostDetail);
  const near = rest.filter((o) => alert.area && o.area === alert.area);
  const others = [...near, ...rest.filter((o) => !near.includes(o))].slice(0, 3);
  const allNear = near.length && others.every((o) => near.includes(o));
  return {
    others,
    othersHeading: allNear
      ? `Keep an eye out — Other recent lost alerts near ${alert.area}`
      : "Keep an eye out — Other recent lost alerts on campus",
  };
}

function renderLost(req, res, extra = {}) {
  const raw = lostCatalog.find((it) => it.id === String(req.params.id).toUpperCase());
  if (!raw) {
    return res.status(404).send('<p style="font-family:sans-serif">That lost alert could not be found. <a href="/browse">Browse items</a></p>');
  }
  const alert = lostDetail(raw);
  res.render("student/lost", {
    alert,
    ...otherAlerts(alert),
    dropOffPoints: DROP_OFF_POINTS,
    notified: false,
    error: "",
    values: { spot: "", handover: "drop", dropoff: ALL_DROP_OFF_POINTS[0], contact: "" },
    ...extra,
  });
}

app.get("/lost/:id", (req, res) => renderLost(req, res));

// Frontend only for now: nothing is saved and the owner is not actually messaged yet.
app.post("/lost/:id/found", (req, res) => {
  const values = {
    spot: String(req.body.spot || "").trim(),
    handover: req.body.handover === "self" ? "self" : "drop",
    dropoff: ALL_DROP_OFF_POINTS.includes(req.body.dropoff) ? req.body.dropoff : ALL_DROP_OFF_POINTS[0],
    contact: String(req.body.contact || "").trim(),
  };
  if (!values.spot || !values.contact) {
    return renderLost(req, res, { values, error: "Please say where you found it and how the owner can reach you." });
  }
  renderLost(req, res, { values, notified: true });
});

// Report Found Item wizard (TekFind "Report Found Item Wizard" design: step 3;
// steps 1 and 2 follow the step names in its progress bar).
const SAFE_POINTS = [
  "College of Engineering Porter / Security Desk",
  "Unity Hall (Conti) Porter's Lodge",
  "University Hall (Katanga) Porter's Lodge",
  "Prempeh II Library Security Desk",
  "Brunei Complex Porter's Lodge",
];
const LOCATION_IDS = new Set(KNUST_LOCATIONS.flatMap((g) => g.places.map((p) => p.id)));
const CATEGORY_VALUES = new Set(landingData.categories.map((c) => c.value));
const suggestedQuestions = {
  ...Object.fromEntries(Object.entries(CLAIM_QUESTIONS).map(([cat, [question]]) => [cat, question])),
  default: "Describe something about this item that only the owner would know.",
};
const todayISO = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in server time

function renderReportFound(res, extra = {}) {
  res.render("student/report-found", {
    categories: landingData.categories,
    locationGroups: KNUST_LOCATIONS,
    safePoints: SAFE_POINTS,
    suggestedQuestions,
    today: todayISO(),
    published: false,
    error: "",
    errorStep: 0,
    values: {
      category: "", itemName: "", description: "",
      location: "", spot: "", date: todayISO(), time: "",
      mask: true, question: "", answer: "", custody: "safepoint", safepoint: SAFE_POINTS[0],
      finderName: "", contact: "",
    },
    ...extra,
  });
}

app.get("/report/found", (req, res) => renderReportFound(res));

// Frontend only for now: nothing is saved and the photo is not uploaded yet.
app.post("/report/found", (req, res) => {
  const text = (name, max) => String(req.body[name] || "").trim().slice(0, max);
  const values = {
    category: text("category", 40),
    itemName: text("itemName", 80),
    description: text("description", 400),
    location: text("location", 60),
    spot: text("spot", 120),
    date: text("date", 10),
    time: text("time", 5),
    mask: req.body.mask === "on",
    question: text("question", 200),
    answer: text("answer", 120),
    custody: req.body.custody === "self" ? "self" : "safepoint",
    safepoint: SAFE_POINTS.includes(req.body.safepoint) ? req.body.safepoint : SAFE_POINTS[0],
    finderName: text("finderName", 80),
    contact: text("contact", 120),
  };
  const checks = [
    [1, CATEGORY_VALUES.has(values.category), "Please choose a category."],
    [1, values.itemName, "Please say what the item is."],
    [2, LOCATION_IDS.has(values.location), "Please choose the KNUST location where you found it."],
    [2, /^\d{4}-\d{2}-\d{2}$/.test(values.date) && values.date <= todayISO(), "Please give the date you found it (not in the future)."],
    [3, values.question, "Please set an ownership question for claimants."],
    [3, values.finderName && values.contact, "Please add your name and a KNUST email or phone number."],
  ];
  const failed = checks.find(([, ok]) => !ok);
  if (failed) {
    return renderReportFound(res, { values, error: failed[2], errorStep: failed[0] });
  }
  renderReportFound(res, { values, published: true });
});

// Post Lost Item Alert (TekFind "Post Lost Item Alert" design).
const LOCATION_NAMES = new Map(KNUST_LOCATIONS.flatMap((g) => g.places.map((p) => [p.id, p.name])));

function renderReportLost(res, extra = {}) {
  res.render("student/report-lost", {
    categories: landingData.categories,
    locationGroups: KNUST_LOCATIONS,
    today: todayISO(),
    published: false,
    error: "",
    locationName: "",
    values: {
      category: "", itemName: "", location: "", date: todayISO(), time: "",
      marks: "", ownerName: "", contact: "", notify: true,
    },
    ...extra,
  });
}

app.get("/report/lost", (req, res) => renderReportLost(res));

// Frontend only for now: nothing is saved, no alerts are sent and the photo is not uploaded yet.
app.post("/report/lost", (req, res) => {
  const text = (name, max) => String(req.body[name] || "").trim().slice(0, max);
  const values = {
    category: text("category", 40),
    itemName: text("itemName", 80),
    location: text("location", 60),
    date: text("date", 10),
    time: text("time", 5),
    marks: text("marks", 400),
    ownerName: text("ownerName", 80),
    contact: text("contact", 120),
    notify: req.body.notify === "on",
  };
  const checks = [
    [CATEGORY_VALUES.has(values.category), "Please choose an item category."],
    [values.itemName, "Please say what you lost."],
    [LOCATION_IDS.has(values.location), "Please choose where on campus you last had it."],
    [/^\d{4}-\d{2}-\d{2}$/.test(values.date) && values.date <= todayISO(), "Please give the date you noticed it missing (not in the future)."],
    [values.marks, "Please describe any unique marks, stickers or contents."],
    [values.ownerName && values.contact, "Please add your name and a KNUST email or WhatsApp number."],
  ];
  const failed = checks.find(([ok]) => !ok);
  if (failed) return renderReportLost(res, { values, error: failed[1] });
  renderReportLost(res, { values, published: true, locationName: LOCATION_NAMES.get(values.location) });
});

// My Activity & Handover Tracker (TekFind design). Demo data until accounts and the database exist;
// it points at real demo items and alerts so every link opens a page.
// Campus Drop-Off Points & Live Directions (TekFind design), with a real map.
const fmt12 = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const hoursText = (p) =>
  p.open24 ? "Open 24 hours, every day"
    : `${fmt12(p.hours.open)} – ${fmt12(p.hours.close)}, ${p.hours.weekdaysOnly ? "Mon–Fri" : "every day"}`;

app.get("/drop-off-points", (req, res) => {
  res.render("student/drop-off-points", {
    hub: DROP_OFFS.hub,
    points: DROP_OFFS.points.map(({ match, ...p }) => ({ ...p, hoursText: hoursText(p) })),
  });
});

const findItem = (id) => itemDetail(foundCatalog.find((it) => it.id === id));
app.get("/activity", (req, res) => {
  res.render("student/activity", {
    claims: [
      { status: "ready", item: findItem("TF-2048"), time: "Approved 18 mins ago", pickupCode: "TF-4829" },
      { status: "pending", item: findItem("TF-2049"), time: "Submitted 1 hour ago", answer: "Has a small green tape wrap near the USB-C tip and initials K.O. scratched faintly on the brick." },
    ],
    foundReviews: [
      { item: findItem("TF-2050"), time: "Answered 25 mins ago", answer: "My initials E.B. are written inside the battery cover." },
    ],
    myLostAlerts: [lostDetail(lostCatalog.find((it) => it.id === "LA-1092"))],
    history: [
      { icon: "badge", title: "Ghana Card (Ama K.)", detail: "Handed over at Unity Hall (Conti) Porter's Lodge", role: "You found it", when: "Nov 28" },
      { icon: "key", title: "Room keys with KNUST lanyard", detail: "Collected from Prempeh II Library Security Desk", role: "You got it back", when: "Nov 14" },
      { icon: "calculate", title: "Casio fx-570ES Calculator", detail: "Met the owner at the Commercial Area shuttle stop", role: "You found it", when: "Oct 30" },
    ],
  });
});

// S09 Admin Dashboard (staff help desk). Demo data until the database and staff login are wired up.
const ADMIN_SEMESTERS = {
  "2026-1": { label: "First Semester 2026/27", reported: 146, waiting: 18, returned: 128, avgHours: 18 },
  "2025-2": { label: "Second Semester 2025/26", reported: 211, waiting: 0, returned: 197, avgHours: 22 },
};
const CURRENT_SEMESTER = "2026-1";
// Items held at a desk for 30+ days. daysAgo keeps the "found on" date moving with today's date.
const UNCLAIMED = [
  { id: "TF-1987", name: "Kofi Asante", department: "Mechanical Engineering", item: "KNUST Student ID", deskId: "prempeh", daysAgo: 33 },
  { id: "TF-1979", name: "Abena Owusu", department: "Civil Engineering", item: "KNUST Student ID", deskId: "katanga", daysAgo: 36 },
];
const sentToIdOffice = new Set(); // ids of unclaimed cards staff have sent on
const shortDate = (d) => d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });

app.get("/admin", (req, res) => {
  const semKey = ADMIN_SEMESTERS[req.query.semester] ? req.query.semester : CURRENT_SEMESTER;
  const isCurrent = semKey === CURRENT_SEMESTER;
  const sem = ADMIN_SEMESTERS[semKey];
  const unclaimed = isCurrent
    ? UNCLAIMED.map((u) => ({
        ...u,
        desk: DROP_OFFS.points.find((p) => p.id === u.deskId)?.short || "Help desk",
        foundOn: shortDate(new Date(Date.now() - u.daysAgo * 864e5)),
        sent: sentToIdOffice.has(u.id),
      }))
    : [];
  const stats = { ...sem, waiting: isCurrent ? sem.waiting - sentToIdOffice.size : sem.waiting };

  // Recent activity comes from the live demo items, newest first
  const recent = isCurrent
    ? [
        ...landingData.foundItems.slice(0, 3).map((raw) => {
          const it = itemDetail(raw);
          return { href: `/items/${it.id}`, title: it.title, detail: `${it.atDropOff ? it.holder : "With a verified finder"} · ${it.when}`, status: it.atDropOff ? "waiting" : "open" };
        }),
        { href: "/items/TF-2049", title: findItem("TF-2049").title, detail: "Ownership answer to review · 1 hour ago", status: "matched" },
        { href: null, title: "Ghana Card (Ama K.)", detail: "Verified & handed over at Unity Hall (Conti) · Nov 28", status: "returned" },
      ]
    : [];

  res.render("admin/dashboard", {
    semesters: Object.entries(ADMIN_SEMESTERS).map(([key, s]) => ({ key, label: s.label })),
    semKey, isCurrent, stats, unclaimed, recent,
    staff: { name: "Akosua Mensah", initials: "AM", role: "Help desk staff", desk: "Prempeh II Library help desk" },
    sent: req.query.sent || "",
  });
});

// "Send to ID office": takes the card off the pickup list (it becomes Expired)
app.post("/admin/unclaimed/:id/send", (req, res) => {
  const card = UNCLAIMED.find((u) => u.id === req.params.id);
  if (card) sentToIdOffice.add(card.id);
  res.redirect(card ? `/admin?sent=${card.id}#unclaimed` : "/admin");
});

// Old setup test page, kept for reference.
app.get("/home", (req, res) => res.render("student/home", { name: "Priya" }));

// S01 Login (frontend only: no email is sent yet, the demo code is 123456)
const DEMO_CODE = "123456";
const renderLogin = (res, { step = "email", email = "", error = "" } = {}) =>
  res.render("student/login", { step, email, error });

app.get("/login", (req, res) => renderLogin(res));

app.post("/login/send-code", (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const domain = String(process.env.COLLEGE_DOMAIN || "").trim().toLowerCase();
  if (!domain || !email.endsWith("@" + domain) || email.length <= domain.length + 1) {
    return renderLogin(res, {
      email,
      error: "Only campus members can sign in. Use your college email.",
    });
  }
  renderLogin(res, { step: "code", email });
});

app.post("/login/verify", (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const code = [].concat(req.body.code || []).join("").trim();
  if (code !== DEMO_CODE) {
    return renderLogin(res, { step: "code", email, error: "That code is wrong or has expired." });
  }
  res.redirect("/");
});

app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));
