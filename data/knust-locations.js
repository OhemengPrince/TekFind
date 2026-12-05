// KNUST campus locations used across TekFind:
// the hero search dropdown, the Browse "KNUST Campus Zone" filter, and later the report forms.
//
// id    : unique value stored with each item (used by the Browse filters)
// name  : what students see
// match : short word that appears in an item's place text (used by the landing-page search)

module.exports = [
  {
    group: "Traditional Halls",
    places: [
      { id: "university-hall", name: "University Hall (Katanga)", match: "Katanga" },
      { id: "unity-hall", name: "Unity Hall (Conti)", match: "Conti" },
      { id: "independence-hall", name: "Independence Hall (Indece)", match: "Independence" },
      { id: "republic-hall", name: "Republic Hall (Repu)", match: "Republic" },
      { id: "queens-hall", name: "Queen Elizabeth II Hall (Queens)", match: "Queen" },
      { id: "africa-hall", name: "Africa Hall", match: "Africa Hall" },
    ],
  },
  {
    group: "Colleges",
    places: [
      { id: "college-canr", name: "College of Agriculture and Natural Resources (CANR)", match: "Agriculture" },
      { id: "college-cabe", name: "College of Art and Built Environment (CABE)", match: "Built Environment" },
      { id: "college-of-engineering", name: "College of Engineering (CoE)", match: "Engineering" },
      { id: "college-chs", name: "College of Health Sciences (CHS)", match: "Health Sciences" },
      { id: "college-cohss", name: "College of Humanities and Social Sciences (CoHSS)", match: "CoHSS" },
      { id: "college-of-science", name: "College of Science (CoS)", match: "College of Science" },
    ],
  },
  {
    group: "Libraries",
    places: [
      { id: "prempeh-ii-library", name: "Prempeh II Library (Main Library)", match: "Prempeh II" },
      { id: "library-canr", name: "CANR College Library", match: "CANR Library" },
      { id: "library-cabe", name: "CABE College Library", match: "CABE Library" },
      { id: "library-coe", name: "Engineering College Library", match: "Engineering Library" },
      { id: "library-chs", name: "Health Sciences College Library", match: "Health Sciences Library" },
      { id: "library-cohss", name: "CoHSS College Library", match: "CoHSS Library" },
      { id: "library-cos", name: "Science College Library", match: "Science Library" },
      { id: "library-mall", name: "KNUST Library Mall", match: "Library Mall" },
    ],
  },
  {
    group: "Landmarks",
    places: [
      { id: "great-hall", name: "Great Hall", match: "Great Hall" },
      { id: "main-administration", name: "Main Administration Block", match: "Administration" },
      { id: "commercial-area", name: "Commercial Area", match: "Commercial Area" },
      { id: "jubilee-mall", name: "Jubilee Mall", match: "Jubilee Mall" },
      { id: "paa-joe-stadium", name: "Paa Joe Stadium", match: "Paa Joe" },
      { id: "royal-parade-ground", name: "Royal Parade Ground", match: "Parade Ground" },
      { id: "opoku-ware-museum", name: "Opoku Ware II Museum", match: "Museum" },
      { id: "university-hospital", name: "University Hospital", match: "University Hospital" },
      { id: "students-clinic", name: "Students' Clinic", match: "Clinic" },
      { id: "tech-junction", name: "Tech Junction (Main Gate)", match: "Tech Junction" },
      { id: "ayeduase-gate", name: "Ayeduase Gate", match: "Ayeduase Gate" },
      { id: "shuttle-stops", name: "Campus Shuttle Stops", match: "Shuttle" },
    ],
  },
  {
    group: "Hostels on Campus",
    places: [
      { id: "brunei", name: "Brunei Hostels", match: "Brunei" },
      { id: "hall-7", name: "Hall 7", match: "Hall 7" },
      { id: "src-hostel", name: "SRC Hostel", match: "SRC Hostel" },
      { id: "gusss-hostel", name: "GUSSS Hostel", match: "GUSSS" },
      { id: "credit-union-hostel", name: "Credit Union Hostel", match: "Credit Union" },
      { id: "graduate-hostel", name: "Graduate Students' Hostel", match: "Graduate" },
      { id: "ghana-hostels", name: "Ghana Hostels", match: "Ghana Hostels" },
    ],
  },
  {
    group: "Hostels Around Campus",
    places: [
      { id: "ayeduase", name: "Ayeduase (area)", match: "Ayeduase" },
      { id: "kotei", name: "Kotei (area)", match: "Kotei" },
      { id: "bomso", name: "Bomso (area)", match: "Bomso" },
      { id: "gaza", name: "Gaza (area)", match: "Gaza" },
      { id: "ayigya", name: "Ayigya (area)", match: "Ayigya" },
      { id: "evandy-hostel", name: "Evandy (Ultimate) Hostel, Bomso", match: "Evandy" },
      { id: "georgia-hostel", name: "Georgia Hostel, Gaza", match: "Georgia" },
      { id: "beacon-hostel", name: "Beacon Hostel, Ayeduase", match: "Beacon" },
      { id: "amandah-hostel", name: "Amandah Hostel, Ayeduase", match: "Amandah" },
      { id: "outlook-hostel", name: "Outlook Hostel, Ayeduase New Site", match: "Outlook" },
      { id: "long-island-hostel", name: "Long Island Hostel, Ayeduase–Kotei", match: "Long Island" },
      { id: "canam-hall", name: "Canam Hall, Kotei", match: "Canam" },
      { id: "prestige-hostel", name: "Prestige Hostel, Kotei", match: "Prestige" },
    ],
  },
];
