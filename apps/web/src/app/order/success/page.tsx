'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { EphemeralOrder } from '@planner/shared';
import { fetchOrder } from '@/lib/api';

function OrderSuccessContent() {
  const params = useSearchParams();
  const orderId = params.get('orderId');
  const [order, setOrder] = useState<EphemeralOrder | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) {
      setError('Missing order ID');
      return;
    }
    fetchOrder(orderId)
      .then(setOrder)
      .catch((err) => setError(err.message));
  }, [orderId]);

  if (error) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center space-y-4">
        <h1 className="text-xl font-bold">Order Record Unavailable</h1>
        <p className="text-sm text-stone-600">{error}</p>
        <Link href="/" className="inline-block underline text-sm">
          Return to Storefront
        </Link>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-lg mx-auto py-16 px-4 text-center text-sm text-stone-500">
        Verifying order status...
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-14 px-4">
      <div className="bg-white border border-stone-200 rounded-2xl p-8 space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
            Status: {order.status}
          </span>
          <h1 className="text-2xl font-bold">ご注文ありがとうございます</h1>
          <p className="text-sm text-stone-600">
            Confirmation email dispatched to <strong>{order.customerEmail}</strong>.
          </p>
        </div>

        <div className="border-y border-stone-100 py-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-stone-500">Order ID</span>
            <span className="font-mono text-xs">{order.merchantPaymentId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-500">Total Paid (税込)</span>
            <span className="font-bold">¥{order.totalAmountJpy.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-500">Auto-Delete (Redis TTL)</span>
            <span className="text-xs text-stone-600">{new Date(order.expiresAt).toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/planner"
            className="flex-1 text-center py-3 px-4 rounded-lg bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800"
          >
            Open 2027 Planner Now
          </Link>
          <Link
            href="/"
            className="flex-1 text-center py-3 px-4 rounded-lg border border-stone-300 text-sm font-semibold hover:bg-stone-50"
          >
            Back to Storefront
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
