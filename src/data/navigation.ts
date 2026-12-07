export interface NavSubItem {
  label: string;
  href: string;
  partner?: 'wh-leary' | 'linemods';
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '/' },
  { label: 'O NAS', href: '/o-nas' },
  {
    label: 'PARTNERZY',
    href: '/partnerzy',
    children: [
      { label: 'WH LEARY', href: '/partnerzy/wh-leary', partner: 'wh-leary' },
      { label: 'Linemods', href: '/partnerzy/linemods', partner: 'linemods' },
    ],
  },
  { label: 'PRODUKTY', href: '/produkty' },
  {
    label: 'TECHNOLOGIE',
    href: '/technologie',
    children: [
      { label: 'Systemy klejenia i QA (WH LEARY)', href: '/technologie/wh-leary', partner: 'wh-leary' },
      { label: 'Technologie Linemods', href: '/technologie/linemods', partner: 'linemods' },
    ],
  },
  {
    label: 'ROZWIĄZANIA',
    href: '/rozwiazania',
    children: [
      { label: 'Opakowania kartonowe i tekturowe (WH LEARY)', href: '/rozwiazania/wh-leary', partner: 'wh-leary' },
      { label: 'Wdrożenia Linemods', href: '/rozwiazania/linemods', partner: 'linemods' },
    ],
  },
  { label: 'KONTAKT', href: '/kontakt' },
];