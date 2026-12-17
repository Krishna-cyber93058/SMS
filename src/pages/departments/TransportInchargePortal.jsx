import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Bus, CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN } from '../../utils/formatters';

export default function TransportInchargePortal() {
  const { data, updateTransportTripStatus } = useSchool();
  const [delayDraft, setDelayDraft] = useState({});

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Transport Incharge Portal (Parivahan Prabhari)
          </h1>
          <p className="text-sm text-slate-500">
            Live Trip Control (synced to Parent App), Driver Directory, Stoppage Boarding & Vehicle Compliance
          </p>
        </div>
        <Link
          to="/transport/routes"
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          <Bus className="h-4 w-4" /> Edit Routes & Stop Fees
        </Link>
      </div>

      {/* Live Trip Control Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {data.transportRoutes.map((route) => {
          const riders = data.students.filter((s) => s.transportRouteId === route.id);
          const isDelayed = (route.tripStatus || '').toLowerCase().includes('delayed');
          return (
            <div key={route.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-800">
                    {route.routeNo} • {route.vehicleNo}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900">{route.routeName}</h3>
                  <p className="text-xs text-slate-500">
                    Driver: <strong>{route.driverName}</strong> (+91 {route.driverPhone}) • Riders: {riders.length}
                  </p>
                </div>
                <a
                  href={`tel:${route.driverPhone}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700"
                >
                  <Phone className="h-3.5 w-3.5" /> Call Driver
                </a>
              </div>

              <div
                className={`rounded-xl border p-3 text-xs ${
                  isDelayed
                    ? 'border-rose-200 bg-rose-50 text-rose-800'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                }`}
              >
                <p className="font-bold">Live Trip Status: {route.tripStatus || 'Ready'}</p>
                {route.delayAlert && <p className="mt-0.5">{route.delayAlert}</p>}
              </div>

              {/* Quick Trip Status Controls */}
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  onClick={() => updateTransportTripStatus(route.id, 'On Route (Morning Pickup)', '')}
                  className="rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white"
                >
                  Start Morning Pickup
                </button>
                <button
                  onClick={() => updateTransportTripStatus(route.id, 'On Route (Afternoon Drop)', '')}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white"
                >
                  Start Afternoon Drop
                </button>
                <button
                  onClick={() => updateTransportTripStatus(route.id, 'Trip Completed Safely', '')}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark Completed
                </button>
              </div>

              {/* Delay Alert Input */}
              <div className="flex gap-2">
                <input
                  value={delayDraft[route.id] || ''}
                  onChange={(e) => setDelayDraft({ ...delayDraft, [route.id]: e.target.value })}
                  placeholder="Optional delay reason for parents (e.g. 15 min traffic)..."
                  className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                />
                <button
                  onClick={() =>
                    updateTransportTripStatus(
                      route.id,
                      'Delayed (Alert Sent to Parents)',
                      delayDraft[route.id] || 'Minor traffic delay on route.'
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <AlertTriangle className="h-3.5 w-3.5" /> Send Delay Alert
                </button>
              </div>

              {/* Compliance Row */}
              <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-[11px] text-slate-600">
                <div>
                  <span className="text-slate-400">Fitness:</span>{' '}
                  <strong>{formatDateIN(route.fitnessExpiry)}</strong>
                </div>
                <div>
                  <span className="text-slate-400">Insurance:</span>{' '}
                  <strong>{formatDateIN(route.insuranceExpiry)}</strong>
                </div>
                <div>
                  <span className="text-slate-400">PUC:</span>{' '}
                  <strong className="text-amber-700">{formatDateIN(route.pucExpiry)}</strong>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Vehicle Compliance Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
          <ShieldCheck className="h-5 w-5 text-emerald-600" /> Student Bus Boarding Allocation
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-2.5">Student</th>
                <th className="px-4 py-2.5">Class</th>
                <th className="px-4 py-2.5">Assigned Route</th>
                <th className="px-4 py-2.5">Pickup Stop</th>
                <th className="px-4 py-2.5">Guardian Mobile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.students
                .filter((s) => s.transportRouteId)
                .map((stu) => {
                  const rt = data.transportRoutes.find((r) => r.id === stu.transportRouteId);
                  return (
                    <tr key={stu.id}>
                      <td className="px-4 py-2.5 font-bold text-slate-900">{stu.name}</td>
                      <td className="px-4 py-2.5">{stu.className}-{stu.section}</td>
                      <td className="px-4 py-2.5 font-semibold text-orange-700">
                        {rt?.routeNo} ({rt?.vehicleNo})
                      </td>
                      <td className="px-4 py-2.5">{stu.transportStop}</td>
                      <td className="px-4 py-2.5 font-mono">+91 {stu.fatherMobile}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
