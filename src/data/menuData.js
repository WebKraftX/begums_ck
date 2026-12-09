export const WHATSAPP_NUMBER = '919916578655';
export const PHONE_DISPLAY = '+91 99165 78655';

export const MENU_SECTIONS = [
  {
    id: 'shuruaat',
    flourish: 'Murgh & Gosht · Shuruaat',
    label: 'STARTERS',
    subtitle: 'Where the daawat begins — fire, smoke and spice',
    bannerImage: '/images/fire-and-flavour.jpg',
    unCroppedBanner: true,
    items: [
      {
        id: 'chicken-kebab',
        name: 'Chicken Kebab',
        price: 1600,
        description:
          'Tender chicken steeped overnight in saffron and royal spices, flame-grilled over charcoal.',
        story: 'Marinated 12 hours in saffron & curd',
        badge: 'House Special',
        image: '/images/chicken-kebab.jpg',
        protein: 'Chicken',
      },
      {
        id: 'chilli-chicken-dry',
        name: 'Chilli Chicken Dry',
        price: 1600,
        description:
          'Wok-tossed in bold Hyderabadi peppers and aromatic spices, finished with a smoky char.',
        story: 'Finished with a charcoal smoke dab',
        badge: 'Spicy Delight',
        image: '/images/chilli-chicken-dry.jpg',
        protein: 'Chicken',
      },
      {
        id: 'pepper-mutton-chops',
        name: 'Pepper Mutton Chops',
        price: 2900,
        description:
          'Crushed black pepper and smoked spices slow-roasted into prime chops.',
        story: 'Roasted on the bone, Nizami style',
        badge: "Chef's Crown",
        image: '/images/pepper-mutton-chops.jpg',
        protein: 'Mutton',
      },
      {
        id: 'boneless-palwa-chosh',
        name: 'Boneless Palwa Chosh',
        price: 2900,
        description:
          'A rare Nizami heirloom — tender boneless mutton seared in ghee with cracked pepper and royal spices.',
        story: 'Once served only in the royal zenana',
        badge: 'Nizami Heirloom',
        image: '/images/boneless-palwa-chosh.jpg',
        protein: 'Mutton',
      },
    ],
  },
  {
    id: 'qorma-o-salan',
    flourish: 'Murgh & Gosht · Qorma-o-Salan',
    label: 'GRAVIES',
    subtitle: 'Slow-simmered gravies, stirred by patience',
    bannerImage: '/images/mutton-nihari.jpg',
    items: [
      {
        id: 'butter-chicken',
        name: 'Butter Chicken',
        price: 1900,
        description:
          'Velvety makhani gravy, tandoor-smoked chicken, cream and kasuri methi.',
        story: 'Makhani gravy stirred for 40 minutes',
        image: '/images/butter-chicken.jpg',
        protein: 'Chicken',
      },
      {
        id: 'chicken-hyderabadi-koorma',
        name: 'Chicken Hyderabadi Koorma',
        price: 1900,
        description:
          'Fried onions, yogurt and whole garam masala, finished on slow dum.',
        story: 'The wedding-handi classic',
        image: '/images/chicken-koorma.jpg',
        protein: 'Chicken',
      },
      {
        id: 'mutton-nihari',
        name: 'Mutton Nihari',
        price: 3500,
        description:
          'Overnight-simmered marrow-rich stew touched with saffron and mace.',
        story: 'Simmered overnight, served by morning',
        badge: 'Royal Signature',
        image: '/images/mutton-nihari.jpg',
        protein: 'Mutton',
      },
      {
        id: 'mutton-pasinpey',
        name: 'Mutton Pasinpey',
        price: 3500,
        description:
          'A deep-flavoured, slow-cooked Nizami delicacy for true connoisseurs.',
        story: "A grandfather's recipe, unchanged",
        image: '/images/mutton-pasinpey.jpg',
        protein: 'Mutton',
      },
      {
        id: 'mutton-maragh',
        name: 'Mutton Maragh',
        price: 3500,
        description:
          'Silky, peppery Hyderabadi marag — warm, comforting and restorative.',
        story: "Hyderabad's legendary comfort in a bowl",
        image: '/images/maragh-mutton.jpg',
        protein: 'Mutton',
      },
    ],
  },
  {
    id: 'biryan-e-shahi',
    flourish: 'Murgh & Gosht · Biryan-e-Shahi',
    label: 'BIRYANI',
    subtitle: 'Sealed with dough, opened to applause',
    bannerImage: '/images/mutton-biryani.jpg',
    sectionNote:
      'Every kg accompanied by Raita · Mirchi ka Salan · Zafrani Kheer',
    items: [
      {
        id: 'chicken-dum-biryani',
        name: 'Chicken Dum Biryani (Basmati Rice)',
        price: 1200,
        description:
          'Saffron basmati & chicken on slow dum. Served with raita, mirchi salan & zafrani keer.',
        story: 'Dough-sealed, opened at your table',
        badge: 'Feast Favourite',
        image: '/images/chicken-biryani.jpg',
        protein: 'Chicken',
      },
      {
        id: 'mutton-dum-biryani',
        name: 'Mutton Dum Biryani (Basmati Rice)',
        price: 2700,
        description:
          'Prime mutton & saffron basmati on dum. Served with raita, mirchi salan & zafrani keer.',
        story: 'Dough-sealed, opened at your table',
        badge: 'Royal Signature',
        image: '/images/mutton-biryani.jpg',
        protein: 'Mutton',
      },
    ],
  },
  {
    id: 'mehfil-e-meetha',
    flourish: 'Mehfil-e-Meetha',
    label: 'ROYAL DESSERTS',
    subtitle: 'A sweet ending worthy of the crown',
    bannerImage: '/images/qubani-ka-meetha.jpg',
    items: [
      {
        id: 'zafrani-kheer',
        name: 'Zafrani Kheer',
        price: 700,
        description:
          'Slow-reduced milk, aged basmati, saffron, dry fruits and rose.',
        story: 'Milk reduced to half, the slow way',
        image: '/images/zafrani-kheer.jpg',
        protein: 'Dessert',
      },
      {
        id: 'qubani-ka-meetha',
        name: 'Qubani ka Meetha',
        price: 1500,
        description:
          "The Nizam's favourite — royal apricot stew crowned with malai.",
        story: 'Apricots stewed for 6 hours',
        image: '/images/qubani-ka-meetha.jpg',
        protein: 'Dessert',
      },
    ],
  },
];

export const CHAPTER_MENU = [
  {
    id: 'starters',
    navLabel: 'STARTERS',
    title: 'Starters',
    subtitle: 'Where the daawat begins — smoky, seared, unforgettable',
    layout: 'compact',
    items: [
      {
        id: 'chicken-kebab',
        name: 'Chicken Kebab',
        price: 1600,
        unit: '/kg',
        description:
          'Tender chicken steeped overnight in saffron and royal spices, flame-grilled over charcoal.',
        badge: 'House Special',
        image: '/images/chicken-kebab.jpg',
        protein: 'chicken',
        subCategory: 'starter',
      },
      {
        id: 'chilli-chicken-dry',
        name: 'Chilli Chicken Dry',
        price: 1600,
        unit: '/kg',
        description:
          'Wok-tossed in bold Hyderabadi peppers and aromatic spices, finished with a smoky char.',
        badge: 'Spicy Delight',
        image: '/images/chilli-chicken-dry.jpg',
        protein: 'chicken',
        subCategory: 'starter',
      },
      {
        id: 'pepper-mutton-chops',
        name: 'Pepper Mutton Chops',
        price: 2900,
        unit: '/kg',
        description:
          'Crushed black pepper and smoked spices slow-roasted into prime chops.',
        badge: "Chef's Crown",
        image: '/images/pepper-mutton-chops.jpg',
        protein: 'mutton',
        subCategory: 'starter',
      },
      {
        id: 'boneless-palwa-chosh',
        name: 'Boneless Palwa Chosh',
        price: 2900,
        unit: '/kg',
        description:
          'A rare Nizami heirloom — tender boneless mutton seared in ghee with cracked pepper and royal spices.',
        badge: 'Nizami Heirloom',
        image: '/images/boneless-palwa-chosh.jpg',
        protein: 'mutton',
        subCategory: 'starter',
      },
    ],
  },
  {
    id: 'gravies',
    navLabel: 'GRAVIES & CURRIES',
    title: 'Gravies & Curries',
    subtitle: 'Slow-simmered shorba, rich with royal spice',
    layout: 'medium',
    items: [
      {
        id: 'butter-chicken',
        name: 'Butter Chicken',
        price: 1900,
        unit: '/kg',
        description:
          'Velvety makhani gravy, tandoor-smoked chicken, cream and kasuri methi.',
        image: '/images/butter-chicken.jpg',
        protein: 'chicken',
        subCategory: 'gravy',
      },
      {
        id: 'chicken-hyderabadi-koorma',
        name: 'Chicken Hyderabadi Koorma',
        price: 1900,
        unit: '/kg',
        description:
          'Fried onions, yogurt and whole garam masala, finished on slow dum.',
        image: '/images/chicken-koorma.jpg',
        protein: 'chicken',
        subCategory: 'gravy',
      },
      {
        id: 'mutton-nihari',
        name: 'Mutton Nihari',
        price: 3500,
        unit: '/kg',
        description:
          'Overnight-simmered marrow-rich stew touched with saffron and mace.',
        badge: 'Royal Signature',
        image: '/images/mutton-nihari.jpg',
        protein: 'mutton',
        subCategory: 'gravy',
      },
      {
        id: 'mutton-pasinpey',
        name: 'Mutton Pasinpey',
        price: 3500,
        unit: '/kg',
        description:
          'A deep-flavoured, slow-cooked Nizami delicacy for true connoisseurs.',
        image: '/images/mutton-pasinpey.jpg',
        protein: 'mutton',
        subCategory: 'gravy',
      },
      {
        id: 'mutton-maragh',
        name: 'Mutton Maragh',
        price: 3500,
        unit: '/kg',
        description:
          'Silky, peppery Hyderabadi marag — warm, comforting and restorative.',
        image: '/images/maragh-mutton.jpg',
        protein: 'mutton',
        subCategory: 'gravy',
      },
    ],
  },
  {
    id: 'dum-biryani',
    navLabel: 'DUM BIRYANI',
    title: 'Dum Biryani',
    subtitle: 'Sealed with dough, opened only at your table',
    layout: 'hero',
    sectionNote:
      'Every kg accompanied by Raita · Mirchi ka Salan · Zafrani Kheer',
    items: [
      {
        id: 'chicken-dum-biryani',
        name: 'Chicken Dum Biryani (Basmati Rice)',
        price: 1200,
        unit: '/kg',
        description:
          'Saffron basmati & chicken on slow dum. Served with raita, mirchi salan & zafrani keer.',
        story: 'Dough-sealed, opened at your table',
        badge: 'Feast Favourite',
        image: '/images/chicken-biryani.jpg',
        protein: 'chicken',
        subCategory: 'biryani',
      },
      {
        id: 'mutton-dum-biryani',
        name: 'Mutton Dum Biryani (Basmati Rice)',
        price: 2700,
        unit: '/kg',
        description:
          'Prime mutton & saffron basmati on dum. Served with raita, mirchi salan & zafrani keer.',
        story: 'Dough-sealed, opened at your table',
        badge: 'Royal Signature',
        image: '/images/mutton-biryani.jpg',
        protein: 'mutton',
        subCategory: 'biryani',
      },
    ],
  },
  {
    id: 'desserts',
    navLabel: 'DESSERTS',
    title: 'Desserts',
    subtitle: 'A sweet ending worthy of the Nizams',
    layout: 'compact',
    items: [
      {
        id: 'zafrani-kheer',
        name: 'Zafrani Kheer',
        price: 700,
        unit: '',
        description:
          'Slow-reduced milk, aged basmati, saffron, dry fruits and rose.',
        image: '/images/zafrani-kheer.jpg',
        protein: 'sweet',
        subCategory: 'dessert',
      },
      {
        id: 'qubani-ka-meetha',
        name: 'Qubani ka Meetha',
        price: 1500,
        unit: '',
        description:
          "The Nizam's favourite — royal apricot stew crowned with malai.",
        image: '/images/qubani-ka-meetha.jpg',
        protein: 'sweet',
        subCategory: 'dessert',
      },
    ],
  },
];

export const SIGNATURE_DISH_IDS = [
  'chicken-kebab',
  'pepper-mutton-chops',
  'chicken-dum-biryani',
  'mutton-dum-biryani',
];

export const ALL_DISHES = MENU_SECTIONS.flatMap((section) => section.items);

export const CHAPTER_DISHES = CHAPTER_MENU.flatMap((section) => section.items);

export const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
