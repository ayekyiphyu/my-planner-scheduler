'use client';

import { useState } from 'react';
import { JAPAN_HOLIDAYS_2027 } from '@planner/shared';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function PlannerDemoPage() {
  const [month, setMonth] = useState(0);
  const [mondayStart, setMondayStart] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string | null>('2027-01-01');
  const [notes, setNotes] = useState<Record<string, string>>({
    '2027-01-01': 'New Year Planning & 2027 Goal Review',
  });

  const firstDay = new Date(2027, month, 1).getDay();
  const offset = mondayStart ? (firstDay === 0 ? 6 : firstDay - 1) : firstDay;
  const daysInMonth = new Date(2027, month + 1, 0).getDate();

  const headers = mondayStart
    ? ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
    : ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const cells: Array<number | null> = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const holidayMap = new Map(JAPAN_HOLIDAYS_2027.map((h) => [h.date, h]));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">2027 Interactive Calendar Planner</h1>
          <p className="text-xs text-stone-500">
            Official 2027 Japanese National Holidays included • Click any date to add notes
          </p>
        </div>

        <div className="flex items-center gap-3 no-print">
          <button
            type="button"
            onClick={() => setMondayStart((v) => !v)}
            className="px-3 py-1.5 rounded-lg border border-stone-300 bg-white text-xs font-medium hover:bg-stone-100"
          >
            {mondayStart ? 'Monday Start (月曜始)' : 'Sunday Start (日曜始)'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-lg bg-stone-900 text-white text-xs font-medium hover:bg-stone-800"
          >
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Month Tabs */}
      <div className="flex flex-wrap gap-1.5 no-print">
        {MONTHS.map((m, idx) => (
          <button
            key={m}
            type="button"
            onClick={() => setMonth(idx)}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
              month === idx
                ? 'bg-stone-900 text-white'
                : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'
            }`}
          >
            {m.slice(0, 3).toUpperCase()}
          </button>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="bg-white border border-stone-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {MONTHS[month]} 2027
          </h2>
          <span className="text-xs text-stone-500">令和9年 (Reiwa 9)</span>
        </div>

        <div className="grid grid-cols-7 border-b border-stone-200 bg-stone-50">
          {headers.map((h) => (
            <div key={h} className="py-2 text-center text-[11px] font-semibold text-stone-500">
              {h}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7">
          {cells.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="h-24 border-b border-r border-stone-100 bg-stone-50/40" />;
            }
            const iso = `2027-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const holiday = holidayMap.get(iso);
            const isSelected = selectedDate === iso;

            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedDate(iso)}
                className={`h-24 p-2 text-left border-b border-r border-stone-100 flex flex-col justify-between transition hover:bg-stone-50 ${
                  isSelected ? 'bg-amber-50/60 ring-1 ring-inset ring-stone-900' : ''
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={`text-sm font-semibold ${
                      holiday ? 'text-rose-600' : 'text-stone-800'
                    }`}
                  >
                    {day}
                  </span>
                  {holiday && (
                    <span className="text-[10px] font-medium text-rose-600 truncate max-w-[75%]">
                      {holiday.nameJa}
                    </span>
                  )}
                </div>
                {notes[iso] && (
                  <p className="text-[11px] text-stone-600 line-clamp-2 bg-stone-100 px-1.5 py-0.5 rounded">
                    {notes[iso]}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Note Editor for Selected Date */}
      {selectedDate && (
        <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-center no-print">
          <span className="text-xs font-semibold text-stone-700 shrink-0">
            Note for {selectedDate}:
          </span>
          <input
            type="text"
            value={notes[selectedDate] || ''}
            onChange={(e) => setNotes({ ...notes, [selectedDate]: e.target.value })}
            placeholder="Add schedule or memo for this date..."
            className="flex-1 w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm"
          />
        </div>
      )}
    </div>
  );
}
