import React from 'react';
import { Bus, Calendar, Megaphone, Phone, MapPin } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR } from '../../utils/formatters';
import ChildSelectorBar from './ChildSelectorBar';

export default function ParentNoticesTransport() {
  const { data, selectedChildId } = useSchool();
  const child = data.students.find((s) => s.id === selectedChildId) || data.students[0];
  const route = data.transportRoutes.find((r) => r.id === child.transportRouteId);
  const stop = route?.stops.find((st) => st.stopName === child.transportStop);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          School Notices, Holidays & Bus Route
        </h1>
        <p className="text-sm text-slate-500">
          Official circulars, UP school holiday list & assigned transport driver details
        </p>
      </div>

      <ChildSelectorBar />

      {/* Assigned Bus Route Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <Bus className="h-5 w-5 text-orange-600" /> Assigned Transport Route — {child.name}
        </h3>
        {route ? (
          <div className="mt-4 space-y-3">
            <div className="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-slate-500">Route & Vehicle</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">
                  {route.routeNo} ({route.vehicleNo})
                </p>
                <p className="text-slate-600">{route.routeName}</p>
              </div>
              <div>
                <p className="text-slate-500">Driver & Contact</p>
                <p className="mt-0.5 text-sm font-bold text-slate-900">{route.driverName}</p>
                <p className="mt-0.5 flex items-center gap-1 font-semibold text-emerald-700">
                  <Phone className="h-3.5 w-3.5" /> +91 {route.driverPhone}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Pickup Stop & Time</p>
                <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-slate-900">
                  <MapPin className="h-3.5 w-3.5 text-orange-600" /> {child.transportStop}
                </p>
                <p className="text-slate-600">Pickup: {stop?.pickupTime || '07:20 AM'}</p>
              </div>
              <div>
                <p className="text-slate-500">Monthly Transport Fee</p>
                <p className="mt-0.5 text-lg font-extrabold text-orange-700">
                  {formatINR(stop?.monthlyFee || 800)}/mo
                </p>
              </div>
            </div>
            <div
              className={`rounded-xl border px-4 py-2.5 text-xs ${
                (route.tripStatus || '').toLowerCase().includes('delayed')
                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              <strong>Live Bus Status:</strong> {route.tripStatus || 'On Schedule'}
              {route.delayAlert ? ` — ${route.delayAlert}` : ''}
            </div>
          </div>
        ) : (
          <p className="mt-3 text-xs text-slate-500">
            {child.name} is registered as a Private / Self-Drop commuter (no school bus assigned).
          </p>
        )}
      </div>

      {/* Circulars + Holiday Calendar */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Megaphone className="h-5 w-5 text-blue-600" /> School Circulars & Announcements
          </h3>
          {data.notices.map((n) => (
            <div key={n.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-700">
                  {n.category}
                </span>
                <span className="text-slate-400">{formatDateIN(n.date)}</span>
              </div>
              <h4 className="mt-2 text-sm font-bold text-slate-900">{n.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{n.content}</p>
              <p className="mt-2 text-[11px] text-slate-400">Issued by: {n.issuedBy}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-5">
          <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Calendar className="h-5 w-5 text-orange-600" /> Academic Holiday List
          </h3>
          <div className="mt-4 space-y-2.5">
            {data.holidays.map((h) => (
              <div
                key={h.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs"
              >
                <div>
                  <p className="font-bold text-slate-900">{h.name}</p>
                  <p className="text-[11px] text-slate-500">{h.type} Holiday</p>
                </div>
                <span className="font-semibold text-orange-700">{formatDateIN(h.date)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
