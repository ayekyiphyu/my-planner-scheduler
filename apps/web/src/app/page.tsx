'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '@planner/shared';
import { fetchProducts, submitCheckout } from '@/lib/api';

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 'planner-2027-mon',
    sku: 'PLN-2027-MON',
    name: '2027 Digital Calendar Planner (Monday Start)',
    nameJa: '2027年 デジタルプランナー（月曜始まり・iOS / GoodNotes対応）',
    subtitle: 'Hyperlinked PDF + 2027 Japanese Holidays .ics',
    description:
      'Designed for iPadOS & iOS (GoodNotes 6, Notability, Apple Notes) with all 17 Japanese national holidays and Rokuyō markers.',
    priceJpy: 1980,
    format: 'Hyperlinked PDF + .ics',
    badge: 'Best Seller',
    features: [
      'Monday-Start (月曜始まり) Weekly & Monthly Grids',
      'All 17 Official 2027 Japanese Holidays + Rokuyō (六曜)',
      'Instant Email Delivery via Resend',
    ],
  },
  {
    id: 'planner-2027-sun',
    sku: 'PLN-2027-SUN',
    name: '2027 Digital Calendar Planner (Sunday Start)',
    nameJa: '2027年 デジタルプランナー（日曜始まり・iOS / GoodNotes対応）',
    subtitle: 'Hyperlinked PDF + 2027 Japanese Holidays .ics',
    description:
      'Classic Sunday-start layout with Light & Dark paper editions for iPad and iPhone.',
    priceJpy: 1980,
    format: 'Hyperlinked PDF + .ics',
    features: [
      'Sunday-Start (日曜始まり) Weekly & Monthly Grids',
      'Light & Dark Mode Paper PDFs Included',
      'Instant Email Delivery via Resend',
    ],
  },
  {
    id: 'planner-2027-complete',
    sku: 'PLN-2027-ALL',
    name: '2027 Complete Studio Bundle (Mon + Sun + Stickers)',
    nameJa: '2027年 コンプリートバンドル（月曜・日曜両対応＋ステッカー）',
    subtitle: 'All Editions + 120 PNG GoodNotes Stickers',
    description:
      'Includes both Monday-Start and Sunday-Start editions, Light & Dark paper themes, and 120 minimalist PNG stickers.',
    priceJpy: 2980,
    format: '4 PDFs + 120 PNG Stickers + .ics',
    badge: 'Save ¥980',
    features: [
      'Both Monday-Start & Sunday-Start Editions',
      '120 Pre-cropped Minimalist PNG Stickers',
      '2027 Holiday & Rokuyō .ics Calendar Sync',
    ],
  },
];

export default function StorefrontPage() {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [selectedId, setSelectedId] = useState<string>('planner-2027-mon');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts()
      .then((data) => {
        if (data?.length) setProducts(data);
      })
      .catch(() => {
        // Keep fallback catalog if NestJS API is not started yet
      });
  }, []);

  const selectedProduct = products.find((p) => p.id === selectedId) || products[0];

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await submitCheckout({
        customerName,
        customerEmail,
        items: [{ productId: selectedProduct.id, quantity: 1 }],
      });
      window.location.href = res.redirectUrl;
    } catch (err: any) {
      setError(err.message || 'Could not start checkout');
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Hero */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-200 pb-10">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-rose-600">
            iOS / iPadOS / GoodNotes &amp; Printable PDF
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-stone-950">
            2027 Japanese Digital Calendar Planner
          </h1>
          <p className="text-stone-600 text-base leading-relaxed">
            Built for clarity in 2027. Includes all 17 official Japanese national holidays, Rokuyō
            (六曜) indicators, clickable month tabs, and instant email delivery via PayPay.
          </p>
        </div>
        <Link
          href="/planner"
          className="inline-flex items-center justify-center px-5 py-3 rounded-lg border border-stone-300 bg-white text-sm font-semibold hover:bg-stone-100 transition shrink-0"
        >
          Try Interactive 2027 Demo →
        </Link>
      </section>

      {/* Catalog + Guest PayPay Checkout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold">1. Select Your 2027 Edition</h2>
          <div className="grid grid-cols-1 gap-4">
            {products.map((product) => {
              const active = product.id === selectedProduct.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedId(product.id)}
                  className={`text-left p-6 rounded-xl border transition ${
                    active
                      ? 'border-stone-900 bg-white ring-2 ring-stone-900/10'
                      : 'border-stone-200 bg-white hover:border-stone-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-stone-950">{product.name}</span>
                        {product.badge && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 mt-0.5">{product.nameJa}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-lg font-bold">¥{product.priceJpy.toLocaleString()}</div>
                      <div className="text-[11px] text-stone-500">税込 (Tax incl.)</div>
                    </div>
                  </div>
                  <p className="text-sm text-stone-600 mt-3">{product.description}</p>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-600">
                    {product.features.map((f) => (
                      <li key={f}>✓ {f}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>

        {/* Guest Checkout Card */}
        <form
          onSubmit={handleCheckout}
          className="bg-white border border-stone-200 rounded-xl p-6 space-y-5 sticky top-24"
        >
          <div>
            <h2 className="text-lg font-semibold">2. Guest Checkout</h2>
            <p className="text-xs text-stone-500 mt-1">
              No account required. Download link is emailed immediately after PayPay payment.
            </p>
          </div>

          <div className="border-y border-stone-100 py-3 flex justify-between text-sm">
            <span className="text-stone-600 truncate pr-2">{selectedProduct.name}</span>
            <span className="font-semibold shrink-0">
              ¥{selectedProduct.priceJpy.toLocaleString()}
            </span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                お名前 (Full Name) *
              </label>
              <input
                type="text"
                required
                placeholder="山田 太郎"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:border-stone-900"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                メールアドレス (Delivery Email) *
              </label>
              <input
                type="email"
                required
                placeholder="taro@example.jp"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:outline-none focus:border-stone-900"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs">{error}</div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 px-4 rounded-lg bg-[#FF0033] hover:bg-[#e0002d] text-white font-semibold text-sm transition disabled:opacity-50"
          >
            {submitting
              ? 'Processing...'
              : `Pay ¥${selectedProduct.priceJpy.toLocaleString()} with PayPay`}
          </button>

          <p className="text-[11px] text-stone-400 leading-relaxed">
            Temporary order records expire automatically in 48 hours (Upstash Redis TTL). No
            permanent customer database is stored.
          </p>
        </form>
      </div>
    </div>
  );
}
