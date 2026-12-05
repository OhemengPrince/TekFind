// Verified campus drop-off points shown on the Campus Drop-Off Points map.
// Coordinates come from OpenStreetMap (checked December 2026).
//
// id      : used in links, e.g. /drop-off-points#prempeh
// zone    : filter group: "academic", "halls" or "security"
// hours   : opening hours in Ghana time (GMT); open24 means always open
// match   : words that appear in an item's "held at" text, to link items to their point

module.exports = {
  // Where directions start when the browser can't share the student's location.
  hub: { name: "The Great Hall (Campus Hub)", lat: 6.6747, lng: -1.57341 },

  points: [
    {
      id: "prempeh",
      name: "Prempeh II Library Security & Help Desk",
      short: "Prempeh II Library",
      zone: "academic",
      icon: "local_library",
      cue: "Main library entrance, off Prempeh II Link",
      hours: { open: "07:00", close: "22:00" },
      lat: 6.67514,
      lng: -1.573,
      match: ["Prempeh", "Library"],
    },
    {
      id: "unity",
      name: "Unity Hall (Conti) Porter's Lodge",
      short: "Unity Hall (Conti)",
      zone: "halls",
      icon: "apartment",
      cue: "Main porter's lodge at the Unity Hall entrance",
      hours: { open: "06:00", close: "22:00" },
      lat: 6.67953,
      lng: -1.57186,
      match: ["Unity", "Conti"],
    },
    {
      id: "katanga",
      name: "University Hall (Katanga) Porter's Lodge",
      short: "University Hall (Katanga)",
      zone: "halls",
      icon: "apartment",
      cue: "Katanga front desk at the main hall entrance",
      hours: { open: "06:00", close: "22:00" },
      lat: 6.67265,
      lng: -1.57247,
      match: ["Katanga", "University Hall"],
    },
    {
      id: "republic",
      name: "Republic Hall Porter's Lodge",
      short: "Republic Hall (Repu)",
      zone: "halls",
      icon: "apartment",
      cue: "Porter's lodge beside the Republic Hall car park",
      hours: { open: "06:00", close: "22:00" },
      lat: 6.67817,
      lng: -1.5736,
      match: ["Republic", "Repu"],
    },
    {
      id: "brunei",
      name: "Brunei Complex Porter's Lodge",
      short: "Brunei Hostels",
      zone: "halls",
      icon: "hotel",
      cue: "24/7 hostel reception by the Brunei bus stop",
      open24: true,
      lat: 6.67046,
      lng: -1.57413,
      match: ["Brunei"],
    },
    {
      id: "coe",
      name: "College of Engineering Porter / Security Desk",
      short: "College of Engineering",
      zone: "academic",
      icon: "engineering",
      cue: "CoE front desk beside the College of Engineering Library",
      hours: { open: "08:00", close: "17:00", weekdaysOnly: true },
      lat: 6.67329,
      lng: -1.56553,
      match: ["Engineering", "CoE"],
    },
    {
      id: "security",
      name: "Main Campus Security Post",
      short: "Campus Security (Main Gate)",
      zone: "security",
      icon: "local_police",
      cue: "Security checkpoint at the main campus entrance",
      open24: true,
      lat: 6.68523,
      lng: -1.57504,
      match: ["Security Post", "Campus Security", "Security Desk"],
    },
  ],
};
