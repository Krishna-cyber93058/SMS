import React, { useState } from 'react';
import { Bus, Calendar, Megaphone, Phone, Plus, Trash2, X } from 'lucide-react';
import { useSchool } from '../../context/SchoolContext';
import { formatDateIN, formatINR } from '../../utils/formatters';

export default function TransportNotices() {
  const { data, saveTransportRoute, deleteTransportRoute, saveNotice, deleteNotice } = useSchool();
  const [tab, setTab] = useState('transport');

  // Route modal
  const [editingRoute, setEditingRoute] = useState(null);
  // Notice modal
  const [editingNotice, setEditingNotice] = useState(null);

  const handleSaveRoute = (e) => {
    e.preventDefault();
    saveTransportRoute(editingRoute);
    setEditingRoute(null);
  };

  const handleSaveNotice = (e) => {
    e.preventDefault();
    saveNotice(editingNotice);
    setEditingNotice(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          Transport Fleet & School Notice Board
        </h1>
        <p className="text-sm text-slate-500">
          Manage Lucknow bus/van routes, stop-wise fees, driver contacts, circulars & holiday calendar
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setTab('transport')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'transport'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <Bus className="h-4 w-4" /> Bus & Van Routes ({data.transportRoutes.length})
        </button>
        <button
          onClick={() => setTab('notices')}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${
            tab === 'notices'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <Megaphone className="h-4 w-4" /> School Circulars & Holidays ({data.notices.length})
        </button>
      </div>

      {/* TAB 1: TRANSPORT */}
      {tab === 'transport' && (
        <div className="space-y-5">
          <div className="flex justify-end">
            <button
              onClick={() =>
                setEditingRoute({
                  id: '',
                  routeNo: `Route 0${data.transportRoutes.length + 1}`,
                  routeName: '',
                  vehicleNo: 'UP 32 ',
                  vehicleType: '36-Seater School Bus',
                  driverName: '',
                  driverPhone: '',
                  conductorName: '',
                  stops: [{ stopName: 'Main Gate Stop', pickupTime: '07:20 AM', monthlyFee: 850 }],
                })
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
            >
              <Plus className="h-4 w-4" /> Add Bus / Van Route
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {data.transportRoutes.map((route) => {
              const assignedCount = data.students.filter(
                (s) => s.transportRouteId === route.id
              ).length;
              return (
                <div
                  key={route.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="rounded bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-800">
                        {route.routeNo} • {route.vehicleNo}
                      </span>
                      <h3 className="mt-1.5 text-base font-bold text-slate-900">
                        {route.routeName}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {route.vehicleType} • {assignedCount} Students Assigned
                      </p>
                    </div>
                    <button
                      onClick={() => deleteTransportRoute(route.id)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Delete Route"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl bg-slate-50 p-3 text-xs">
                    <span>
                      Driver: <strong>{route.driverName}</strong>
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700">
                      <Phone className="h-3.5 w-3.5" /> <strong>{route.driverPhone}</strong>
                    </span>
                  </div>

                  <div className="mt-3 space-y-1.5 text-xs">
                    <p className="font-bold text-slate-700">Pickup Stops & Monthly Fee:</p>
                    {route.stops.map((st, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-1.5"
                      >
                        <span className="font-medium text-slate-800">{st.stopName}</span>
                        <div className="flex gap-3">
                          <span className="text-slate-500">{st.pickupTime}</span>
                          <strong className="text-slate-900">{formatINR(st.monthlyFee)}/mo</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: NOTICES & HOLIDAYS */}
      {tab === 'notices' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Published Circulars</h3>
              <button
                onClick={() =>
                  setEditingNotice({
                    id: '',
                    title: '',
                    category: 'Academic',
                    audience: 'All',
                    priority: 'Normal',
                    content: '',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2 text-xs font-semibold text-white hover:bg-orange-700"
              >
                <Plus className="h-4 w-4" /> Publish Notice
              </button>
            </div>

            {data.notices.map((n) => (
              <div
                key={n.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700">
                        {n.category}
                      </span>
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                        Audience: {n.audience}
                      </span>
                      {n.priority === 'High' && (
                        <span className="rounded bg-red-100 px-2 py-0.5 text-[11px] font-bold text-red-700">
                          Important
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 text-base font-bold text-slate-900">{n.title}</h4>
                  </div>
                  <button
                    onClick={() => deleteNotice(n.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{n.content}</p>
                <p className="mt-3 text-[11px] text-slate-400">
                  Issued by {n.issuedBy} on {formatDateIN(n.date)}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-4">
            <h3 className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Calendar className="h-4 w-4 text-orange-600" /> UP School Holiday List
            </h3>
            <div className="mt-4 space-y-2.5">
              {data.holidays.map((h) => (
                <div
                  key={h.id}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{h.name}</p>
                    <p className="text-[11px] text-slate-500">{h.type}</p>
                  </div>
                  <span className="font-semibold text-orange-700">{formatDateIN(h.date)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Route Modal */}
      {editingRoute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">Add Bus / Van Route</h3>
              <button onClick={() => setEditingRoute(null)} className="text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveRoute} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700">Route No *</label>
                  <input
                    required
                    value={editingRoute.routeNo}
                    onChange={(e) => setEditingRoute({ ...editingRoute, routeNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Vehicle Reg. No *</label>
                  <input
                    required
                    value={editingRoute.vehicleNo}
                    onChange={(e) => setEditingRoute({ ...editingRoute, vehicleNo: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="font-semibold text-slate-700">Route Name *</label>
                <input
                  required
                  value={editingRoute.routeName}
                  onChange={(e) => setEditingRoute({ ...editingRoute, routeName: e.target.value })}
                  placeholder="e.g. Charbagh – Hazratganj Shuttle"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700">Driver Name *</label>
                  <input
                    required
                    value={editingRoute.driverName}
                    onChange={(e) =>
                      setEditingRoute({ ...editingRoute, driverName: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Driver Phone *</label>
                  <input
                    required
                    value={editingRoute.driverPhone}
                    onChange={(e) =>
                      setEditingRoute({ ...editingRoute, driverPhone: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingRoute(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-orange-600 px-4 py-2 font-semibold text-white"
                >
                  Save Route
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Notice Modal */}
      {editingNotice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">Publish School Circular</h3>
              <button onClick={() => setEditingNotice(null)} className="text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSaveNotice} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700">Circular Title *</label>
                <input
                  required
                  value={editingNotice.title}
                  onChange={(e) => setEditingNotice({ ...editingNotice, title: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={editingNotice.category}
                  onChange={(e) => setEditingNotice({ ...editingNotice, category: e.target.value })}
                  className="rounded-xl border border-slate-200 px-2.5 py-2"
                >
                  <option value="Academic">Academic</option>
                  <option value="Examination">Examination</option>
                  <option value="Accounts">Accounts</option>
                  <option value="Administration">Administration</option>
                </select>
                <select
                  value={editingNotice.audience}
                  onChange={(e) => setEditingNotice({ ...editingNotice, audience: e.target.value })}
                  className="rounded-xl border border-slate-200 px-2.5 py-2"
                >
                  <option value="All">All</option>
                  <option value="Parents">Parents</option>
                  <option value="Teachers">Teachers</option>
                </select>
                <select
                  value={editingNotice.priority}
                  onChange={(e) => setEditingNotice({ ...editingNotice, priority: e.target.value })}
                  className="rounded-xl border border-slate-200 px-2.5 py-2"
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High Priority</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700">Notice Content *</label>
                <textarea
                  required
                  rows={4}
                  value={editingNotice.content}
                  onChange={(e) => setEditingNotice({ ...editingNotice, content: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingNotice(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-orange-600 px-4 py-2 font-semibold text-white"
                >
                  Publish Circular
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
