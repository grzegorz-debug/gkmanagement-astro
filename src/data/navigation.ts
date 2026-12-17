export interface BreadcrumbItem {
  label: string;
  href?: string;
}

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
  {
    label: 'PRODUKTY',
    href: '/produkty',
    children: [
      {
        label: 'Sterowniki Array',
        href: '/produkty/sterowniki-array',
        partner: 'wh-leary',
      },
      {
        label: 'Sterowniki MAQ+',
        href: '/produkty/sterowniki-maq-plus',
        partner: 'wh-leary',
      },
      {
        label: 'Wyrzutniki opakowań',
        href: '/produkty/wyrzutniki',
        partner: 'wh-leary',
      },
      {
        label: 'System Glue Fill',
        href: '/produkty/glue-fill',
        partner: 'wh-leary',
      },
      {
        label: 'InvisiScore (Water Scoring)',
        href: '/produkty/water-scoring',
        partner: 'wh-leary',
      },
    ],
  },
  {
    label: 'TECHNOLOGIE',
    href: '/technologie',
    children: [
      {
        label: 'System Operacyjny Monet',
        href: '/technologie/wh-leary/system-operacyjny-monet',
        partner: 'wh-leary',
      },
      {
        label: 'iQ Smart Services',
        href: '/technologie/wh-leary/iq-smart',
        partner: 'wh-leary',
      },
      {
        label: 'Technologie Linemods',
        href: '/technologie/linemods',
        partner: 'linemods',
      },
    ],
  },
  {
    label: 'ROZWIĄZANIA',
    href: '/rozwiazania',
    children: [
      { label: 'Sztanca', href: '/rozwiazania/sztanca' },
      { label: 'Worki dwuwarstwowe', href: '/rozwiazania/worki-dwuwarstwowe' },
      {
        label: 'Opakowania aseptyczne',
        href: '/rozwiazania/opakowania-aseptyczne',
        partner: 'wh-leary',
      },
      {
        label: 'Opakowania kartonowe i tekturowe (WH LEARY)',
        href: '/rozwiazania/wh-leary',
        partner: 'wh-leary',
      },
      {
        label: 'Wdrożenia Linemods',
        href: '/rozwiazania/linemods',
        partner: 'linemods',
      },
    ],
  },
  { label: 'KONTAKT', href: '/kontakt' },
];