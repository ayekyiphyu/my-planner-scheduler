import { Injectable } from '@nestjs/common';
import { Product } from '@planner/shared';

@Injectable()
export class ProductsService {
  private readonly catalog: Product[] = [
    {
      id: 'planner-2027-mon',
      sku: 'PLN-2027-MON',
      name: '2027 Digital Calendar Planner (Monday Start)',
      nameJa: '2027年 デジタルプランナー（月曜始まり・iOS / GoodNotes対応）',
      subtitle: 'Hyperlinked PDF + 2027 Japanese Holidays .ics',
      description:
        'Designed for iPadOS & iOS (GoodNotes 6, Notability, Apple Notes). Features 420+ hyperlinked yearly, monthly, weekly, and daily spreads with all 17 Japanese national holidays and Rokuyō markers.',
      priceJpy: 1980,
      format: 'Hyperlinked PDF + Apple Calendar .ics',
      badge: 'Best Seller',
      features: [
        'Monday-Start (月曜始まり) Weekly & Monthly Grids',
        'All 17 Official 2027 Japanese Holidays + Rokuyō (六曜)',
        'Clickable Right-Edge Month Tabs (JAN–DEC)',
        'Instant Email Delivery + Apple Calendar .ics Feed',
      ],
    },
    {
      id: 'planner-2027-sun',
      sku: 'PLN-2027-SUN',
      name: '2027 Digital Calendar Planner (Sunday Start)',
      nameJa: '2027年 デジタルプランナー（日曜始まり・iOS / GoodNotes対応）',
      subtitle: 'Hyperlinked PDF + 2027 Japanese Holidays .ics',
      description:
        'Classic Sunday-start calendar layout tailored for Japanese wall-calendar familiarity on iPad and iPhone. Includes light & dark paper editions.',
      priceJpy: 1980,
      format: 'Hyperlinked PDF + Apple Calendar .ics',
      features: [
        'Sunday-Start (日曜始まり) Weekly & Monthly Grids',
        'Light & Dark Mode Paper PDFs Included',
        'Clickable Daily Time-Blocking (06:00–22:00)',
        'Instant Email Delivery + Apple Calendar .ics Feed',
      ],
    },
    {
      id: 'planner-2027-complete',
      sku: 'PLN-2027-ALL',
      name: '2027 Complete Studio Bundle (Mon + Sun + Sticker Pack)',
      nameJa: '2027年 コンプリートバンドル（月曜・日曜両対応＋和風ステッカー）',
      subtitle: 'All Editions + 120 PNG GoodNotes Stickers',
      description:
        'Get both Monday-Start and Sunday-Start editions, Light & Dark paper themes, and 120 minimal Japanese stationery stickers for GoodNotes.',
      priceJpy: 2980,
      format: '4 PDFs + 120 PNG Stickers + .ics',
      badge: 'Save ¥980',
      features: [
        'Both Monday-Start & Sunday-Start Editions',
        'Light & Dark Mode Versions for All Layouts',
        '120 Pre-cropped Minimalist PNG Stickers',
        'Priority 2027 Holiday & Rokuyō .ics Calendar Sync',
      ],
    },
  ];

  findAll(): Product[] {
    return this.catalog;
  }

  findById(id: string): Product | undefined {
    return this.catalog.find((p) => p.id === id);
  }
}
