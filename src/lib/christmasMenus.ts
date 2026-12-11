export const christmasMenuPath = "/christmas-menu";
export const christmasMenuDates = {
  en: "25–30 December 2026",
  nl: "25–30 december 2026",
};

export const christmasReservationDateKeys = [
  "2026-12-25",
  "2026-12-26",
  "2026-12-27",
  "2026-12-28",
  "2026-12-29",
  "2026-12-30",
] as const;

export const christmasFullyReservedDateKeys: readonly string[] = ["2026-12-25"];

const dishes = {
  "Samundri King Prawn": {
    name: "Samundri King Prawn",
    en: "Shelled king prawns marinated with garlic, onion, coriander, salt and pepper, then fried in butter.",
    nl: "Gepelde gamba’s gemarineerd met knoflook, ui, koriander, zout en peper, gebakken in boter.",
  },
  "Tandoori Moghlai Chap": {
    name: "Tandoori Moghlai Chap",
    en: "Lamb marinated with yoghurt, cream, garlic and salt, grilled in the clay oven.",
    nl: "Lamsvlees gemarineerd met yoghurt, room, knoflook en zout, gegrild in de kleioven.",
  },
  "Chicken Chat": {
    name: "Chicken Chat",
    en: "Finely cut chicken fillet with ground Indian spices, fresh mint and lemon juice.",
    nl: "Fijngesneden kipfilet met gemalen Indiase kruiden, verse munt en citroensap.",
  },
  "Paneer Pakora 1": {
    name: "Paneer Pakora",
    en: "Fresh paneer with mint, coriander and Indian spices, coated in egg and chickpea flour and deep-fried.",
    nl: "Verse paneer met munt, koriander en Indiase kruiden, met een laagje ei en kikkererwtenmeel gefrituurd.",
  },
  "Sagar Fish Do Piaza": {
    name: "Sagar Fish Do Piaza",
    en: "Salmon in an Indian curry sauce with onion rings, butter and tomato.",
    nl: "Zalm in Indiase currysaus met uienringen, boter en tomaat.",
  },
  "Lamb Pasanda": {
    name: "Lamb Pasanda",
    en: "Sautéed lamb with yoghurt, tomatoes, coriander, pepper and Indian spices.",
    nl: "Gebakken lamsvlees met yoghurt, tomaten, koriander, peper en Indiase kruiden.",
  },
  "Chicken Koppta Kurma": {
    name: "Chicken Koppta Kurma",
    en: "Fried minced chicken with pepper, onion, green chilli and coriander in a sauce with cashews, white pepper and Indian spices.",
    nl: "Gefrituurde kipgehaktballetjes met peper, ui, groene chilipeper en koriander in een saus met cashewnoten, witte peper en Indiase kruiden.",
  },
  "Navrathan Vegetable Curry": {
    name: "Navrathan Vegetable Curry",
    en: "Nine vegetables cooked with tomato, coriander, pepper and Indian spices, garnished with fresh fruit.",
    nl: "Negen groenten met tomaat, koriander, peper en Indiase kruiden, gegarneerd met vers fruit.",
  },
  "Kashmiri Pilau": {
    name: "Kashmiri Pilau",
    en: "Basmati rice with dried fruit, butter, yoghurt, garam masala, tomato and onion.",
    nl: "Basmatirijst met gedroogd fruit, boter, yoghurt, garam masala, tomaat en ui.",
  },
  "Paneer Kulcha": {
    name: "Paneer Kulcha",
    en: "Clay-oven bread filled with paneer, coriander, green chilli and onion.",
    nl: "Brood uit de kleioven, gevuld met paneer, koriander, groene chilipeper en ui.",
  },
  "Kilonginan": {
    name: "Kilonginan",
    en: "Bread made with maize flour, yoghurt and cream.",
    nl: "Brood van maïsmeel, yoghurt en room.",
  },
  "Nan 1": {
    name: "Nan",
    en: "Bread made with flour, egg and salt.",
    nl: "Brood van meel, ei en zout.",
  },
  "Fancy Rolls": {
    name: "Fancy Rolls",
    en: "Fried Indian croquettes of mashed potato, green chilli, ginger, Indian spices and cashews.",
    nl: "Gefrituurde Indiase kroketjes van aardappelpuree met groene chilipeper, gember, Indiase kruiden en cashewnoten.",
  },
  "Paneer Pakora 2": {
    name: "Paneer Pakora",
    en: "Fresh paneer with mint, coriander and Indian spices, coated in chickpea flour and deep-fried.",
    nl: "Verse paneer met munt, koriander en Indiase kruiden, met een laagje kikkererwtenmeel gefrituurd.",
  },
  "Bombay Wada": {
    name: "Bombay Wada",
    en: "Mashed potato with green chilli, coriander, garam masala and Indian spices, coated in chickpea flour and deep-fried.",
    nl: "Aardappelpuree met groene chilipeper, koriander, garam masala en Indiase kruiden, met een laagje kikkererwtenmeel gefrituurd.",
  },
  "Vegetable Tikka": {
    name: "Vegetable Tikka",
    en: "Mashed potato and peas with green chilli, coriander, onion, spices and cumin, breaded and deep-fried.",
    nl: "Aardappelpuree en doperwten met groene chilipeper, koriander, ui, kruiden en komijn, gepaneerd en gefrituurd.",
  },
  "Paneer Kurma": {
    name: "Paneer Kurma",
    en: "Paneer in a creamy sauce with onion, tomato, butter, pepper and fresh coriander.",
    nl: "Paneer in een romige saus met ui, tomaat, boter, peper en verse koriander.",
  },
  "Dhum Alu Kashmiri": {
    name: "Dhum Alu Kashmiri",
    en: "Potato stuffed with paneer, coriander, green chilli, cashews and Indian spices, cooked in sauce.",
    nl: "Aardappel gevuld met paneer, koriander, groene chilipeper, cashewnoten en Indiase kruiden, gegaard in saus.",
  },
  "Malai Kofta": {
    name: "Malai Kofta",
    en: "Mixed vegetables, cashews, ginger, tomato and onion in a special curry sauce.",
    nl: "Gemengde groenten, cashewnoten, gember, tomaat en ui in een speciale currysaus.",
  },
  "Nan 2": {
    name: "Nan",
    en: "Bread made with flour, salt and sesame seeds.",
    nl: "Brood van meel, zout en sesamzaad.",
  },
  "Tandoori Chicken Tangiri": {
    name: "Tandoori Chicken Tangiri",
    en: "Chicken fillet marinated in yoghurt and Indian spices, grilled in a clay oven.",
    nl: "Kipfilet gemarineerd in yoghurt en Indiase kruiden, gegrild in een kleioven.",
  },
  "Vegetable Pakora": {
    name: "Vegetable Pakora",
    en: "Spinach, potato, cauliflower, green chilli and coriander in chickpea flour, deep-fried.",
    nl: "Spinazie, aardappel, bloemkool, groene chilipeper en koriander, gefrituurd in kikkererwtenbeslag.",
  },
  "Lamb Dhansak": {
    name: "Lamb Dhansak",
    en: "Lamb cooked with lentils, onion, ginger, garlic, butter, cream and Indian spices.",
    nl: "Lamsvlees met linzen, ui, gember, knoflook, boter, room en Indiase kruiden.",
  },
  "Murg Kadai": {
    name: "Murg Kadai",
    en: "Chicken fillet with cashew paste, red chilli, tomato and Indian spices.",
    nl: "Kipfilet met cashewpasta, rode chilipeper, tomaat en Indiase kruiden.",
  },
  "Methi Roti and Nan": {
    name: "Methi Roti and Nan",
    en: "Two Indian breads served with dinner.",
    nl: "Twee Indiase broodsoorten bij het diner.",
  },
};

export const christmasMenus = [
  {
    number: 1,
    price: 55,
    courses: [
      { course: "Starters", dishes: [dishes["Samundri King Prawn"], dishes["Tandoori Moghlai Chap"], dishes["Chicken Chat"], dishes["Paneer Pakora 1"]] },
      { course: "Mains", dishes: [dishes["Sagar Fish Do Piaza"], dishes["Lamb Pasanda"], dishes["Chicken Koppta Kurma"], dishes["Navrathan Vegetable Curry"]] },
      { course: "Sides", dishes: [dishes["Kashmiri Pilau"], dishes["Paneer Kulcha"], dishes["Kilonginan"], dishes["Nan 1"]] },
    ],
  },
  {
    number: 2,
    price: 47,
    courses: [
      { course: "Starters", dishes: [dishes["Fancy Rolls"], dishes["Paneer Pakora 2"], dishes["Bombay Wada"], dishes["Vegetable Tikka"]] },
      { course: "Mains", dishes: [dishes["Paneer Kurma"], dishes["Dhum Alu Kashmiri"], dishes["Navrathan Vegetable Curry"], dishes["Malai Kofta"]] },
      { course: "Sides", dishes: [dishes["Kashmiri Pilau"], dishes["Paneer Kulcha"], dishes["Kilonginan"], dishes["Nan 2"]] },
    ],
  },
  {
    number: 3,
    price: 37.5,
    courses: [
      { course: "Starters", dishes: [dishes["Tandoori Chicken Tangiri"], dishes["Bombay Wada"], dishes["Vegetable Pakora"]] },
      { course: "Mains", dishes: [dishes["Lamb Dhansak"], dishes["Murg Kadai"], dishes["Dhum Alu Kashmiri"], dishes["Malai Kofta"]] },
      { course: "Sides", dishes: [dishes["Kashmiri Pilau"], dishes["Methi Roti and Nan"]] },
    ],
  },
] as const;
