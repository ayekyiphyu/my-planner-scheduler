export type PlannerVariant = 'mon-start' | 'sun-start' | 'bundle';

export interface Product {
  id: string;
  sku: string;
  name: string;
  nameJa: string;
  subtitle: string;
  description: string;
  priceJpy: number; // Tax-included (税込)
  format: string;
  badge?: string;
  features: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CreateOrderDto {
  customerName: string;
  customerEmail: string;
  postalCode?: string;
  prefecture?: string;
  addressLine?: string;
  items: CartItem[];
}

export type OrderStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'EXPIRED';

export interface EphemeralOrder {
  merchantPaymentId: string;
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  shippingAddress?: {
    postalCode: string;
    prefecture: string;
    addressLine: string;
  };
  items: Array<{
    productId: string;
    name: string;
    priceJpy: number;
    quantity: number;
  }>;
  totalAmountJpy: number;
  paypayUrl?: string;
  paypayPaymentId?: string;
  emailSent: boolean;
  createdAt: string;
  expiresAt: string;
}

export interface JapaneseHoliday2027 {
  date: string; // YYYY-MM-DD
  nameEn: string;
  nameJa: string;
}

export const JAPAN_HOLIDAYS_2027: JapaneseHoliday2027[] = [
  { date: '2027-01-01', nameEn: "New Year's Day", nameJa: '元日' },
  { date: '2027-01-11', nameEn: 'Coming of Age Day', nameJa: '成人の日' },
  { date: '2027-02-11', nameEn: 'National Foundation Day', nameJa: '建国記念の日' },
  { date: '2027-02-23', nameEn: "Emperor's Birthday", nameJa: '天皇誕生日' },
  { date: '2027-03-21', nameEn: 'Vernal Equinox Day', nameJa: '春分の日' },
  { date: '2027-03-22', nameEn: 'Vernal Equinox Observed', nameJa: '振替休日' },
  { date: '2027-04-29', nameEn: 'Showa Day', nameJa: '昭和の日' },
  { date: '2027-05-03', nameEn: 'Constitution Memorial Day', nameJa: '憲法記念日' },
  { date: '2027-05-04', nameEn: 'Greenery Day', nameJa: 'みどりの日' },
  { date: '2027-05-05', nameEn: "Children's Day", nameJa: 'こどもの日' },
  { date: '2027-07-19', nameEn: 'Marine Day', nameJa: '海の日' },
  { date: '2027-08-11', nameEn: 'Mountain Day', nameJa: '山の日' },
  { date: '2027-09-20', nameEn: 'Respect for the Aged Day', nameJa: '敬老の日' },
  { date: '2027-09-23', nameEn: 'Autumnal Equinox Day', nameJa: '秋分の日' },
  { date: '2027-10-11', nameEn: 'Sports Day', nameJa: 'スポーツの日' },
  { date: '2027-11-03', nameEn: 'Culture Day', nameJa: '文化の日' },
  { date: '2027-11-23', nameEn: 'Labor Thanksgiving Day', nameJa: '勤労感謝の日' }
];
