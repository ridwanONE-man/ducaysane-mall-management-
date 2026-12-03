import React from 'react';
import { CashflowTransaction } from '../types';
import { numberToWords } from '../utils/numberToWords';
import { formatMoney, formatLongDate } from '../utils/printUtils';
import { BUSINESS_PROFILE } from '../data/businessProfile';
import logoImg from '../assets/logo.png';

const ADMIN = `${BUSINESS_PROFILE.managerName} (Admin)`;

// Business strip used on cashflow papers: logo and name on the left, contacts on the right.
export const CashflowHeader: React.FC<{ title: string; subtitle: string; tone: string }> = ({ title, subtitle, tone }) => (
  <div className="flex items-stretch border-b-2 border-slate-900">
    <div className={`w-3 ${tone}`} />
    <div className="flex-1 flex items-center gap-4 px-6 py-4">
      <img src={logoImg} alt={BUSINESS_PROFILE.name} className="w-14 h-14 object-contain rounded-xl border border-slate-200 p-1" />
      <div className="min-w-0 flex-1">
        <p className="font-['Playfair_Display',serif] text-lg font-extrabold uppercase leading-tight text-slate-900">{BUSINESS_PROFILE.name}</p>
        <p className="text-[9px] text-slate-500">{BUSINESS_PROFILE.address}</p>
        <p className="text-[9px] text-slate-500">Tel: {BUSINESS_PROFILE.phones.join(' / ')} • {BUSINESS_PROFILE.email}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-orange-600">{subtitle}</p>
        <h2 className="text-xl font-black uppercase tracking-tight text-slate-900">{title}</h2>
      </div>
    </div>
  </div>
);

// Big numbers get a smaller font so they always stay on one line
const amountSize = (text: string) =>
  text.length <= 11 ? 'text-4xl' : text.length <= 15 ? 'text-3xl' : text.length <= 19 ? 'text-2xl' : 'text-xl';

const Field: React.FC<{ label: string; value: React.ReactNode; wide?: boolean }> = ({ label, value, wide }) => (
  <div className={`rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 ${wide ? 'col-span-2' : ''}`}>
    <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-400">{label}</p>
    <p className="mt-0.5 text-[13px] font-bold text-slate-900 break-words">{value || '—'}</p>
  </div>
);

// One cashflow entry: a Payment Voucher for money out, a Cash Receipt Voucher for money in.
export const CashflowVoucher: React.FC<{ tx: CashflowTransaction }> = ({ tx }) => {
  const isOut = tx.type === 'Outflow';
  const currency = tx.currency || 'USD';
  const amountText = formatMoney(tx.amount, currency);
  const words = numberToWords(tx.amount, currency);
  const look = isOut
    ? { bar: 'from-rose-500 via-orange-500 to-amber-400', soft: 'bg-rose-50 border-rose-200', ink: 'text-rose-700', chip: 'bg-rose-100 text-rose-700', label: 'Money out' }
    : { bar: 'from-emerald-500 via-teal-500 to-cyan-500', soft: 'bg-emerald-50 border-emerald-200', ink: 'text-emerald-700', chip: 'bg-emerald-100 text-emerald-700', label: 'Money in' };
  const title = isOut ? 'Payment Voucher' : 'Cash Receipt Voucher';

  return (
    <div className="bg-white text-slate-900 font-sans p-3">
      <div className="relative rounded-2xl overflow-hidden border border-slate-300 shadow-sm">
        {/* Letterhead */}
        <div className="relative bg-slate-900 text-white px-7 py-5 overflow-hidden">
          <div className={`absolute -right-16 -top-20 w-64 h-64 rounded-full bg-gradient-to-br ${look.bar} opacity-25`} />
          <div className="absolute right-24 -bottom-24 w-48 h-48 rounded-full bg-white/5" />
          <div className="relative flex items-center gap-4">
            <img src={logoImg} alt={BUSINESS_PROFILE.name} className="w-14 h-14 shrink-0 object-contain rounded-xl bg-white p-1" />
            <div className="min-w-0 flex-1">
              <p className="font-['Playfair_Display',serif] text-lg font-extrabold uppercase leading-tight">{BUSINESS_PROFILE.name}</p>
              <p className="text-[9px] text-white/60">{BUSINESS_PROFILE.address}</p>
              <p className="text-[9px] text-white/60">Tel: {BUSINESS_PROFILE.phones.join(' / ')} • {BUSINESS_PROFILE.email}</p>
            </div>
            <div className="text-right shrink-0">
              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] ${look.chip}`}>{look.label}</span>
              <h2 className="mt-1 text-xl font-black uppercase tracking-tight whitespace-nowrap">{title}</h2>
            </div>
          </div>
        </div>
        <div className={`h-1.5 bg-gradient-to-r ${look.bar}`} />

        <div className="px-7 py-6 space-y-5">
          {/* Voucher number, date, currency */}
          <div className="grid grid-cols-3 rounded-xl border border-slate-200 divide-x divide-slate-200 text-center">
            {[
              ['Voucher No.', <span className="font-mono">{tx.referenceNumber}</span>],
              ['Date', formatLongDate(tx.date)],
              ['Currency', currency === 'USD' ? 'US Dollar ($)' : 'South Sudanese Pound (SSP)'],
            ].map(([label, value]) => (
              <div key={label as string} className="px-3 py-2.5">
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-slate-400">{label}</p>
                <p className="mt-0.5 text-[13px] font-extrabold text-slate-900 whitespace-nowrap">{value}</p>
              </div>
            ))}
          </div>

          {/* Amount */}
          <div className={`rounded-2xl border ${look.soft} px-5 py-4 print-avoid-break`}>
            <div className="flex items-center justify-between gap-4">
              <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${look.ink}`}>
                {isOut ? 'Amount paid out' : 'Amount received'}
              </p>
              <p className={`${amountSize(amountText)} font-black tracking-tight whitespace-nowrap leading-none ${look.ink}`}>{amountText}</p>
            </div>
            <div className="mt-3 pt-3 border-t border-dashed border-slate-300 flex gap-3 items-baseline">
              <span className="shrink-0 text-[9px] font-black uppercase tracking-[0.18em] text-slate-500">In words</span>
              <span className={`font-semibold italic text-slate-800 ${words.length > 80 ? 'text-[11px]' : 'text-[13px]'}`}>{words}</span>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-2.5 print-avoid-break">
            <Field label={isOut ? 'Paid to / for' : 'Received from'} value={tx.title} wide />
            <Field label="Category" value={tx.category} />
            <Field label={isOut ? 'Paid from' : 'Deposited to'} value={tx.account} />
            {tx.notes && <Field label="Notes" value={tx.notes} wide />}
          </div>

          {/* Particulars */}
          <table className="w-full text-xs rounded-xl overflow-hidden print-avoid-break">
            <thead>
              <tr className="bg-slate-900 text-white text-[10px] uppercase tracking-wider">
                <th className="text-left py-2 px-3 w-10">#</th>
                <th className="text-left py-2 px-3">Particulars</th>
                <th className="text-right py-2 px-3 whitespace-nowrap">Amount ({currency})</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-200">
                <td className="py-3 px-3 text-slate-400 font-bold">1</td>
                <td className="py-3 px-3 font-semibold">{tx.title}<span className="block text-[10px] font-normal text-slate-500">{tx.category}</span></td>
                <td className="py-3 px-3 text-right font-mono font-bold whitespace-nowrap">{amountText}</td>
              </tr>
              <tr>
                <td colSpan={2} className={`py-3 px-3 font-black uppercase text-[11px] ${look.soft.split(' ')[0]}`}>Total {isOut ? 'paid out' : 'received'}</td>
                <td className={`py-3 px-3 text-right font-mono text-base font-black whitespace-nowrap ${look.soft.split(' ')[0]} ${look.ink}`}>{amountText}</td>
              </tr>
            </tbody>
          </table>

          {/* Signatures */}
          <div className="grid grid-cols-3 gap-4 pt-2 print-avoid-break">
            {[
              ['Prepared by', tx.recordedBy || ADMIN],
              ['Approved by', ADMIN],
              [isOut ? 'Received by (payee)' : 'Paid by', ''],
            ].map(([role, name]) => (
              <div key={role} className="rounded-xl border border-slate-200 px-3 pt-8 pb-2 text-center">
                <div className="border-b border-slate-400" />
                <p className="mt-1.5 text-[9px] font-black uppercase tracking-[0.18em] text-slate-500">{role}</p>
                <p className="text-[10px] font-semibold text-slate-700 min-h-[14px]">{name}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-[9px] text-slate-400">
            {BUSINESS_PROFILE.name} • {tx.referenceNumber} • Printed {formatLongDate(new Date())}
          </p>
        </div>

        <div className={`h-2 bg-gradient-to-r ${look.bar}`} />
      </div>
    </div>
  );
};

// A list of cashflow entries with dollar and SSP totals kept apart.
export const CashflowStatement: React.FC<{ transactions: CashflowTransaction[]; filterLabel: string }> = ({ transactions, filterLabel }) => {
  const totals = (['USD', 'SSP'] as const).map(currency => {
    const list = transactions.filter(t => (t.currency || 'USD') === currency);
    const inflow = list.filter(t => t.type === 'Inflow').reduce((s, t) => s + t.amount, 0);
    const outflow = list.filter(t => t.type === 'Outflow').reduce((s, t) => s + t.amount, 0);
    return { currency, count: list.length, inflow, outflow, net: inflow - outflow };
  }).filter(t => t.count > 0);

  return (
    <div className="bg-white text-slate-900 font-sans p-3">
      <div className="border-2 border-slate-900 rounded-lg overflow-hidden">
        <CashflowHeader title="Cashflow Statement" subtitle="Money in & out" tone="bg-gradient-to-b from-orange-500 to-amber-400" />
        <div className="px-6 py-5 space-y-4">
          <div className="flex items-center justify-between text-[11px] text-slate-600">
            <span>Showing: <strong className="text-slate-900">{filterLabel}</strong> • {transactions.length} entr{transactions.length === 1 ? 'y' : 'ies'}</span>
            <span>Printed {formatLongDate(new Date())} • {ADMIN}</span>
          </div>

          <div className={`grid gap-3 print-avoid-break ${totals.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
            {totals.map(t => (
              <div key={t.currency} className="rounded-xl border border-slate-300 overflow-hidden">
                <div className="bg-slate-900 text-white px-3 py-1.5 text-[10px] font-black uppercase tracking-wider">{t.currency === 'USD' ? 'Dollar ($)' : 'SSP'}</div>
                <div className="grid grid-cols-3 text-center text-[10px]">
                  <div className="py-2"><span className="block text-slate-500">In</span><strong className="text-emerald-700">{formatMoney(t.inflow, t.currency)}</strong></div>
                  <div className="py-2 border-x border-slate-200"><span className="block text-slate-500">Out</span><strong className="text-rose-700">{formatMoney(t.outflow, t.currency)}</strong></div>
                  <div className="py-2"><span className="block text-slate-500">Net</span><strong>{t.net < 0 ? '-' : ''}{formatMoney(Math.abs(t.net), t.currency)}</strong></div>
                </div>
              </div>
            ))}
          </div>

          <table className="w-full text-[10px]">
            <thead>
              <tr className="border-y-2 border-slate-900 text-left uppercase tracking-wider">
                <th className="py-1.5">Date</th>
                <th className="py-1.5">Ref</th>
                <th className="py-1.5">Description</th>
                <th className="py-1.5">Category</th>
                <th className="py-1.5">Account / Bank</th>
                <th className="py-1.5 text-right">In</th>
                <th className="py-1.5 text-right">Out</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id} className="border-b border-slate-200 print-avoid-break">
                  <td className="py-1.5">{formatLongDate(t.date)}</td>
                  <td className="py-1.5 font-mono">{t.referenceNumber}</td>
                  <td className="py-1.5 font-semibold">{t.title}</td>
                  <td className="py-1.5">{t.category}</td>
                  <td className="py-1.5">{t.account}</td>
                  <td className="py-1.5 text-right font-mono text-emerald-700">{t.type === 'Inflow' ? formatMoney(t.amount, t.currency || 'USD') : ''}</td>
                  <td className="py-1.5 text-right font-mono text-rose-700">{t.type === 'Outflow' ? formatMoney(t.amount, t.currency || 'USD') : ''}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grid grid-cols-2 gap-10 pt-6 print-avoid-break">
            {['Prepared by', 'Approved by'].map(r => (
              <div key={r} className={r === 'Approved by' ? 'text-right' : ''}>
                <div className="h-10 border-b border-slate-500" />
                <p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-slate-600">{r}</p>
                <p className="text-[10px] font-bold">{ADMIN}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
