// Share links: fluxmarketinghq.com/d/CODE shows ONE delivery and nothing else.
// The page has the FLUX logo and a WhatsApp contact, but no way to the client's page, no plan, no metrics and no other folders, so it is safe to post in a group chat.
// Every new delivery needs two lines: the folder on the client's private page (with share: 'CODE'), and one line here with the same CODE.
// CODE: 12 random letters and numbers. To switch a link off, delete its line here.
// Never put a /client/... address in this file: visitors would see it. Logos are copies in /assets/logos/.
// folder: Google Drive folder id | d: key in _deliveries.js (locked videos stay locked) | local: files on this site
// ar: Arabic for this delivery's title (and the client's name, if it has one).
// titles (optional): Drive file name without extension -> the name people see.
export const SHARES = {
  'ty8aszfvjkqq': { client: 'Segments', logo: '/assets/logos/segments.png', month: 'September 2026', title: 'Raw footage: Scripts 11 to 25', ar: {"Raw footage: Scripts 11 to 25": "المواد الخام: السكربتات 11 إلى 25"}, folder: '1IzEnCMCxi0k338Z8SedoFdTBv9BR4vYI',
    titles: Object.fromEntries(Array.from({ length: 54 }, (_, i) => [`C0${385 + i}`, `C0${385 + i}`])) }, // clip numbers from the camera
  'zfxcfv70jh07': { client: 'Segments', logo: '/assets/logos/segments.png', month: 'December 2026', title: 'Raw footage: Ramadan 2027', ar: {"Raw footage: Ramadan 2027": "المواد الخام: رمضان 2027"}, folder: '1VaJJiEDV_DU6C18itc2sLf41LVmq8C9S',
    titles: Object.fromEntries(Array.from({ length: 24 }, (_, i) => [`FLUX ${1230 + i}`, `FLUX ${1230 + i}`])) }, // clip numbers from the camera
  'utf9gi1fvjlu': { client: 'Persevere', logo: '/assets/logos/persevere.svg', month: 'December 2026', title: 'Sunset BLVD photos', ar: {"Sunset BLVD photos": "صور Sunset BLVD"}, folder: '11DUk1z-1WM7aJX4alKVRwuhDKuE1XHJP' },
  '5eqq8sru3r3t': { client: 'Persevere', logo: '/assets/logos/persevere.svg', month: 'December 2026', title: 'Outside the Gym', ar: {"Outside the Gym": "خارج النادي"}, folder: '1efk2cqqGSvvx8yQGRRMgv-DEr1MJxBP3' },
  'frxxs45tbhcv': { client: 'Persevere', logo: '/assets/logos/persevere.svg', month: 'December 2026', title: 'Digital Carousels', ar: {"Digital Carousels": "تصاميم الكاروسيل"}, folder: '1ixiBywd_OxSvgPZeh4wFMUpo_RCv_2z2' },
  'x9zchcna9hwx': { client: 'Persevere', logo: '/assets/logos/persevere.svg', month: 'December 2026', title: 'POP December', ar: {"POP December": "POP ديسمبر"}, folder: '12GcNo3QjAbmIKnVCEnfAoQcbNubbXFjR' },
  'pv4uwghj58t3': { client: 'Persevere', logo: '/assets/logos/persevere.svg', month: 'December 2026', title: 'Persevere Moments', ar: {"Persevere Moments": "لحظات Persevere"}, folder: '1xTRwqdMopUicr9-f8l2rnkJuXKHwinGI' },
  'tgvykvay282y': { client: 'Persevere', logo: '/assets/logos/persevere.svg', month: 'December 2026', title: 'National Day concepts', ar: {"National Day concepts": "تصاميم اليوم الوطني"}, local: Array.from({ length: 9 }, (_, i) => ({ url: `/delivery/0gtnb4g/concept-${i + 1}.jpg`, name: `Concept ${i + 1}.jpg`, type: 'image' })) },
  '2zahdjff673q': { client: 'Persevere', logo: '/assets/logos/persevere.svg', month: 'December 2026', title: 'People of Persevere', folder: '156zYkIIEIBE3z0XZjXtw484ztIJuOeJ7' },
  '8xq245c63btb': { client: 'Al Nashama', logo: '/assets/logos/nashama.png', month: 'December 2026', title: 'Videos December', ar: {"Al Nashama": "النشامى", "Videos December": "فيديوهات ديسمبر", "Adults video": "فيديو الكبار", "Kids video": "فيديو الصغار"}, folder: '1JDmCPtGGZeXcNBSEC01KvuwWtIrWOu5X', titles: { 'NASHAMA ADULT_NEW': 'Adults video', 'NASHAMA KID_NEW': 'Kids video' } },
  '9vr7tdvhghyd': { client: 'Al Nashama', logo: '/assets/logos/nashama.png', month: 'December 2026', title: 'Chosen Photos December', ar: {"Al Nashama": "النشامى", "Chosen Photos December": "الصور المختارة لشهر ديسمبر"}, folder: '1RYfq97mQy4zorxTSPQg-gnvC0Ffs-rUM' },
  'x9e2hb6hka8b': { client: 'Four Bites', logo: '/assets/logos/fourbites.png', month: 'December 2026', title: 'Chosen Photos December', ar: {"Chosen Photos December": "الصور المختارة لشهر ديسمبر"}, folder: '1EOd-TNPYUhExOlAyCeYlvJeA2T2Ei3St' },
  'xyeyw7rwwer7': { client: 'Bilal Philips', month: 'December 2026', title: 'December deliveries', ar: {"Bilal Philips": "بلال فيليبس", "December deliveries": "تسليمات ديسمبر"}, folder: '1lzrUoZkZSHDf5Zn2PN9MxR08ZI5XDQ_O',
    titles: { 'BP 1 FINAL EXPORT_NEW': 'Video 1', 'BP 2 FINAL EXPORT_NEW': 'Video 2', 'BP3 revised': 'Video 3', 'BP4 SOFTER ENDING': 'Video 4', 'BP5 FINAL EXPORT': 'Video 5' } },
  'feztnfy8tu23': { client: 'Hassan Kushkush', month: 'December 2026', title: 'December deliveries', ar: {"December deliveries": "تسليمات ديسمبر"}, d: 'hassan-dec-2026-v2' },
};
