// ─── Mock data used across all pages ───────────────────────────────────────

export const BARANGAYS = [
  'Banay-banay', 'Barandal', 'Bigaa', 'Bucal', 'Bubuyan', 'Cabuyao',
  'Casile', 'Diezmo', 'Gulod', 'Mamatid', 'Marinig', 'Niugan',
  'Pittland', 'Pulo', 'Sala', 'San Isidro', 'Southville 7',
];

export const VULNERABILITY_INDICATORS = [
  'Senior Citizen', '4Ps Beneficiary', 'PWD Member', 'Solo Parent',
  'Pregnant/Lactating', 'Indigent', 'Calamity-affected',
];

export const ITEM_CATEGORIES = [
  'Rice', 'Canned Goods', 'Noodles', 'Cooking Oil', 'Sugar',
  'Salt', 'Coffee', 'Milk', 'Biscuits', 'Hygiene Kits',
  'Clothing', 'Blankets', 'Medicines', 'Other',
];

export const mockUsers = [
  { id: 1, name: 'Maria Santos',    email: 'admin@cabuyao.gov.ph',    role: 'admin',       status: 'active',   created: '2026-01-10' },
  { id: 2, name: 'Juan dela Cruz',  email: 'encoder1@cabuyao.gov.ph', role: 'encoder',     status: 'active',   created: '2026-01-15' },
  { id: 3, name: 'Ana Reyes',       email: 'encoder2@cabuyao.gov.ph', role: 'encoder',     status: 'active',   created: '2026-02-01' },
  { id: 4, name: 'Pedro Lim',       email: 'donor1@gmail.com',        role: 'donor',       status: 'active',   created: '2026-02-10' },
  { id: 5, name: 'Lucia Torres',    email: 'donor2@gmail.com',        role: 'donor',       status: 'active',   created: '2026-03-05' },
  { id: 6, name: 'Ramon Cruz',      email: 'hh001@gmail.com',         role: 'beneficiary', status: 'active',   created: '2026-03-12' },
  { id: 7, name: 'Nora Villanueva', email: 'hh002@gmail.com',         role: 'beneficiary', status: 'inactive', created: '2026-04-02' },
];

export const mockBeneficiaries = [
  { id: 'HH-0001', head: 'Ramon Cruz',       members: 5, barangay: 'Banay-banay', vulnerability: ['4Ps Beneficiary', 'Senior Citizen'], status: 'Verified',   registered: '2026-03-12', qr: 'QR-HH-0001' },
  { id: 'HH-0002', head: 'Nora Villanueva',  members: 3, barangay: 'Bigaa',       vulnerability: ['PWD Member'],                        status: 'Unverified', registered: '2026-04-02', qr: 'QR-HH-0002' },
  { id: 'HH-0003', head: 'Jose Mendoza',     members: 7, barangay: 'Mamatid',     vulnerability: ['Indigent', 'Calamity-affected'],     status: 'Verified',   registered: '2026-04-10', qr: 'QR-HH-0003' },
  { id: 'HH-0004', head: 'Carmen Bautista',  members: 4, barangay: 'Sala',        vulnerability: ['Solo Parent', 'Pregnant/Lactating'], status: 'Unverified', registered: '2026-05-01', qr: 'QR-HH-0004' },
  { id: 'HH-0005', head: 'Ricardo Flores',   members: 6, barangay: 'Pulo',        vulnerability: ['4Ps Beneficiary'],                   status: 'Verified',   registered: '2026-05-15', qr: 'QR-HH-0005' },
  { id: 'HH-0006', head: 'Elena Garcia',     members: 2, barangay: 'Bucal',       vulnerability: ['Senior Citizen'],                    status: 'Verified',   registered: '2026-06-01', qr: 'QR-HH-0006' },
  { id: 'HH-0007', head: 'Manuel Reyes',     members: 8, barangay: 'Gulod',       vulnerability: ['Indigent', '4Ps Beneficiary'],       status: 'Unverified', registered: '2026-06-20', qr: 'QR-HH-0007' },
  { id: 'HH-0008', head: 'Dolores Navarro',  members: 3, barangay: 'Casile',      vulnerability: ['Calamity-affected'],                 status: 'Verified',   registered: '2026-07-05', qr: 'QR-HH-0008' },
];

export const mockDonations = [
  { id: 'DON-001', donor: 'Pedro Lim',      category: 'Rice',        quantity: 200, unit: 'kg',  date: '2026-11-01', status: 'Received', notes: 'From Rotary Club drive' },
  { id: 'DON-002', donor: 'Lucia Torres',   category: 'Canned Goods',quantity: 150, unit: 'pcs', date: '2026-11-05', status: 'Received', notes: '' },
  { id: 'DON-003', donor: 'Pedro Lim',      category: 'Noodles',     quantity: 100, unit: 'pcs', date: '2026-11-10', status: 'Received', notes: 'Pancit Canton' },
  { id: 'DON-004', donor: 'Anonymous',      category: 'Cooking Oil', quantity:  50, unit: 'L',   date: '2026-11-15', status: 'Received', notes: '' },
  { id: 'DON-005', donor: 'Lucia Torres',   category: 'Hygiene Kits',quantity:  80, unit: 'kits',date: '2026-11-20', status: 'Received', notes: 'Toothbrush, soap, shampoo' },
  { id: 'DON-006', donor: 'City LGU',       category: 'Rice',        quantity: 500, unit: 'kg',  date: '2026-12-01', status: 'Received', notes: 'I.H.E.L.P program' },
  { id: 'DON-007', donor: 'Pedro Lim',      category: 'Blankets',    quantity:  40, unit: 'pcs', date: '2026-12-03', status: 'Received', notes: '' },
];

export const mockReleases = [
  { id: 'REL-001', householdId: 'HH-0001', householdHead: 'Ramon Cruz',      barangay: 'Banay-banay', items: [{ category: 'Rice', qty: 10, unit: 'kg' }, { category: 'Canned Goods', qty: 5, unit: 'pcs' }], date: '2026-11-25', drive: 'November Drive 2026', encodedBy: 'Juan dela Cruz' },
  { id: 'REL-002', householdId: 'HH-0003', householdHead: 'Jose Mendoza',    barangay: 'Mamatid',     items: [{ category: 'Rice', qty: 15, unit: 'kg' }, { category: 'Noodles', qty: 5, unit: 'pcs' }],       date: '2026-11-25', drive: 'November Drive 2026', encodedBy: 'Juan dela Cruz' },
  { id: 'REL-003', householdId: 'HH-0005', householdHead: 'Ricardo Flores',  barangay: 'Pulo',        items: [{ category: 'Rice', qty: 10, unit: 'kg' }, { category: 'Hygiene Kits', qty: 1, unit: 'kit' }],  date: '2026-11-26', drive: 'November Drive 2026', encodedBy: 'Ana Reyes' },
  { id: 'REL-004', householdId: 'HH-0006', householdHead: 'Elena Garcia',    barangay: 'Bucal',       items: [{ category: 'Rice', qty: 10, unit: 'kg' }, { category: 'Canned Goods', qty: 3, unit: 'pcs' }],  date: '2026-11-26', drive: 'November Drive 2026', encodedBy: 'Ana Reyes' },
  { id: 'REL-005', householdId: 'HH-0008', householdHead: 'Dolores Navarro', barangay: 'Casile',      items: [{ category: 'Rice', qty: 10, unit: 'kg' }, { category: 'Noodles', qty: 5, unit: 'pcs' }],       date: '2026-12-05', drive: 'December Drive 2026', encodedBy: 'Juan dela Cruz' },
];

export const mockDrives = [
  { id: 1, name: 'November Drive 2026', date: '2026-11-25', barangay: 'Banay-banay, Mamatid, Pulo, Bucal', served: 4, status: 'Completed' },
  { id: 2, name: 'December Drive 2026', date: '2026-12-05', barangay: 'Casile, Gulod',                      served: 1, status: 'Ongoing'   },
  { id: 3, name: 'Christmas Drive 2026',date: '2026-12-20', barangay: 'All Barangays',                      served: 0, status: 'Upcoming'  },
];

// Summary stats
export const mockStats = {
  totalBeneficiaries:  8,
  verifiedHouseholds:  5,
  unverifiedHouseholds:3,
  totalDonations:      7,
  totalDonationItems:  1120,
  totalReleases:       5,
  releasedItems:       89,
  pendingVerification: 3,
  activeDrives:        1,
  barangaysCovered:    8,
};

// Chart data
export const donationTrendData = [
  { month: 'Aug', donations: 2, items: 80 },
  { month: 'Sep', donations: 1, items: 50 },
  { month: 'Oct', donations: 2, items: 110 },
  { month: 'Nov', donations: 3, items: 430 },
  { month: 'Dec', donations: 2, items: 540 },
];

export const barangayCoverageData = [
  { barangay: 'Banay-banay', verified: 1, unverified: 0 },
  { barangay: 'Bigaa',       verified: 0, unverified: 1 },
  { barangay: 'Mamatid',     verified: 1, unverified: 0 },
  { barangay: 'Sala',        verified: 0, unverified: 1 },
  { barangay: 'Pulo',        verified: 1, unverified: 0 },
  { barangay: 'Bucal',       verified: 1, unverified: 0 },
  { barangay: 'Gulod',       verified: 0, unverified: 1 },
  { barangay: 'Casile',      verified: 1, unverified: 0 },
];

export const categoryDistributionData = [
  { name: 'Rice',         value: 35 },
  { name: 'Canned Goods', value: 20 },
  { name: 'Noodles',      value: 15 },
  { name: 'Hygiene Kits', value: 12 },
  { name: 'Cooking Oil',  value: 10 },
  { name: 'Others',       value: 8  },
];

export const CHART_COLORS = ['#1d4ed8','#15803d','#b45309','#7c3aed','#be185d','#0891b2'];
