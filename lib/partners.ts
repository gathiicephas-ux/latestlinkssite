export type PartnerCategory = 'insurance' | 'banks' | 'saccos' | 'mfb';

export interface PartnerGroup {
  key: PartnerCategory;
  label: string;
  pillClass: 'pill--orange' | 'pill--green' | 'pill--blue' | 'pill--purple';
  partners: string[];
  /** Names shown in the curated homepage subset, in order. */
  featured: string[];
}

export const partnerGroups: PartnerGroup[] = [
  {
    key: 'insurance',
    label: 'Insurance Companies',
    pillClass: 'pill--orange',
    partners: [
      'Africa Merchant Assurance Co.',
      'Cannon Assurance Ltd',
      'CIC Insurance Group',
      'Definite Assurance Co. Ltd',
      'Fidelity Shield Insurance Co. Ltd',
      'First Assurance Kenya Ltd',
      'GA Insurance Company Ltd',
      'Geminia Insurance Company Ltd',
      'Heritage Insurance Company',
      'ICEA Lion Group',
      'Intra-Africa Insurance Company Ltd',
      'Kenindia Assurance Co. Ltd',
      'Kenya Orient Insurance Co. Ltd',
      'Kenyan Alliance Insurance Co. Ltd',
      'Madison Insurance Company Ltd',
      'MUA Insurance Company',
      'NCBA Insurance Company',
      'Old Mutual Insurance Company',
      'Pacis Insurance Company Ltd',
      'Pioneer Insurance Company',
      'Sanlam Allianz Kenya',
      'Star Discover Insurance Ltd',
      'Takaful Insurance of Africa Ltd'
    ],
    featured: [
      'Old Mutual Insurance Company',
      'CIC Insurance Group',
      'ICEA Lion Group',
      'Heritage Insurance Company',
      'Madison Insurance Company Ltd',
      'Sanlam Allianz Kenya',
      'GA Insurance Company Ltd',
      'Pacis Insurance Company Ltd',
      'Takaful Insurance of Africa Ltd',
      'Geminia Insurance Company Ltd'
    ]
  },
  {
    key: 'banks',
    label: 'Banks',
    pillClass: 'pill--green',
    partners: [
      'Access Bank',
      'Bank of Africa',
      'Co-operative Bank',
      'Equity Bank',
      'Family Bank',
      'HFC Bank',
      'Kingdom Bank',
      'Rafiki Bank',
      'SBM Bank'
    ],
    featured: [
      'Equity Bank',
      'Co-operative Bank',
      'Bank of Africa',
      'Access Bank',
      'Family Bank',
      'HFC Bank',
      'Rafiki Bank',
      'SBM Bank',
      'Kingdom Bank'
    ]
  },
  {
    key: 'saccos',
    label: 'SACCOs',
    pillClass: 'pill--blue',
    partners: [
      '2NK DT Sacco',
      'Dandora Sacco',
      'Dimkes Sacco',
      'Karura Sacco',
      'Kimisitu Sacco',
      'NRS Sacco',
      'Ruai Endelea Sacco',
      'United Winner Sacco',
      'Wananchi Sacco'
    ],
    featured: [
      'Kimisitu Sacco',
      'Karura Sacco',
      'United Winner Sacco',
      'Wananchi Sacco',
      'Dimkes Sacco',
      'NRS Sacco',
      'Ruai Endelea Sacco',
      '2NK DT Sacco',
      'Dandora Sacco'
    ]
  },
  {
    key: 'mfb',
    label: 'Micro-Finance Banks',
    pillClass: 'pill--purple',
    partners: [
      'Baraka Credit Ltd',
      'Busam Capital',
      'Cash and Go Credit',
      'Decimal Capital',
      'Eclof',
      'ED Partners',
      'EPA',
      'Faulu Microfinance Bank',
      'Fincorp Credit',
      'Jackfruit Microfinance',
      'Jefigs Credit',
      'Kamuthi Savings & Credit',
      'Kapematt Capital',
      'Karibu Credit',
      'Letshego Microfinance',
      'Maisha Micro Finance Bank',
      'Marble Capital',
      'On It Microfinance',
      'Onepay Credit',
      'Rockland Credit',
      'Royal Conclave Credit',
      'Shalev Capital',
      'Situ Credit',
      'SMP Capital',
      'Spring Board Capital',
      'Sumac Microfinance',
      'Watu Gari Ltd',
      'Yetu Credit'
    ],
    featured: [
      'Faulu Microfinance Bank',
      'Letshego Microfinance',
      'Sumac Microfinance',
      'Eclof',
      'Decimal Capital',
      'Watu Gari Ltd',
      'Fincorp Credit'
    ]
  }
];

export const totalPartners = partnerGroups.reduce((sum, g) => sum + g.partners.length, 0);

/** Local logo paths for all partners with logos in public/logo/ */
export const LOGO_MAP: Record<string, string> = {
  // Insurance
  'CIC Insurance Group':                 '/logo/cic.png',
  'Fidelity Shield Insurance Co. Ltd':   '/logo/fidelity.png',
  'GA Insurance Company Ltd':            '/logo/ga-insurance.jpg',
  'Heritage Insurance Company':          '/logo/heritage.jpg',
  'ICEA Lion Group':                     '/logo/icea.png',
  'Kenya Orient Insurance Co. Ltd':      '/logo/orient.jpg',
  'Madison Insurance Company Ltd':       '/logo/madison.png',
  'Pacis Insurance Company Ltd':         '/logo/pacis.jpg',
  'Pioneer Insurance Company':           '/logo/pioneer.png',
  'Sanlam Allianz Kenya':                '/logo/sanlam.jpg',
  'Takaful Insurance of Africa Ltd':     '/logo/takaful.png',
  // Banks
  'Co-operative Bank':                   '/logo/coop-bank.png',
  'Equity Bank':                         '/logo/equity-bank.png',
  'Family Bank':                         '/logo/family-bank.png',
  'Kingdom Bank':                        '/logo/kingdom-bank.png',
  'SBM Bank':                            '/logo/sbm-bank.png',
  // SACCOs
  'Dimkes Sacco':                        '/logo/dimkes-sacco.png',
  'Karura Sacco':                        '/logo/karura-sacco.png',
  'Kimisitu Sacco':                      '/logo/kimisitu-sacco.png',
  'NRS Sacco':                           '/logo/nrs-sacco.png',
  'Ruai Endelea Sacco':                  '/logo/ruai-sacco.jpg',
  'United Winner Sacco':                 '/logo/united-sacco.png',
  'Wananchi Sacco':                      '/logo/wananchi.jpg',
  // MFBs
  'Decimal Capital':                     '/logo/decimal-micro.jpg',
  'Eclof':                               '/logo/eclof-micro.png',
  'Faulu Microfinance Bank':             '/logo/faulu-micro.jpg',
  'Fincorp Credit':                      '/logo/fincorp-micro.png',
  'Letshego Microfinance':               '/logo/letshego-micro.png',
  'Sumac Microfinance':                  '/logo/sumac-micro.png',
  'Watu Gari Ltd':                       '/logo/watu-micro.png',
};

/** Curated logos for the homepage infinite ticker */
export const TICKER_LOGOS = [
  { name: 'Equity Bank',          src: '/logo/equity-bank.png' },
  { name: 'Co-operative Bank',    src: '/logo/coop-bank.png' },
  { name: 'CIC Insurance',        src: '/logo/cic.png' },
  { name: 'ICEA Lion Group',      src: '/logo/icea.png' },
  { name: 'Heritage Insurance',   src: '/logo/heritage.jpg' },
  { name: 'Sanlam Allianz',       src: '/logo/sanlam.jpg' },
  { name: 'GA Insurance',         src: '/logo/ga-insurance.jpg' },
  { name: 'Madison Insurance',    src: '/logo/madison.png' },
  { name: 'Faulu Microfinance',   src: '/logo/faulu-micro.jpg' },
  { name: 'Letshego',             src: '/logo/letshego-micro.png' },
  { name: 'SBM Bank',             src: '/logo/sbm-bank.png' },
  { name: 'Family Bank',          src: '/logo/family-bank.png' },
  { name: 'Pacis Insurance',      src: '/logo/pacis.jpg' },
  { name: 'Kimisitu Sacco',       src: '/logo/kimisitu-sacco.png' },
  { name: 'Kenya Orient',         src: '/logo/orient.jpg' },
  { name: 'Pioneer Insurance',    src: '/logo/pioneer.png' },
  { name: 'Takaful Insurance',    src: '/logo/takaful.png' },
  { name: 'Fidelity Shield',      src: '/logo/fidelity.png' },
  { name: 'Kingdom Bank',         src: '/logo/kingdom-bank.png' },
  { name: 'Karura Sacco',         src: '/logo/karura-sacco.png' },
];
