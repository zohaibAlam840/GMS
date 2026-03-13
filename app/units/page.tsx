'use client'

import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import { Search, Plus, Filter, DoorOpen, Home, User, Power } from 'lucide-react'
import { cn } from '../lib/utils'

const units = [
    { id: 1, number: '402', property: 'Crystal Heights', tenant: 'Michael Chen', device: 'V-Gate Alpha', status: 'Open', lastActive: '2m ago' },
    { id: 2, number: '105', property: 'Azure Sands', tenant: 'Sarah Ahmed', device: 'Master Control B', status: 'Closed', lastActive: '15h ago' },
    { id: 3, number: 'G-12', property: 'Emerald Oasis', tenant: 'John Smith', device: 'Eco-Valve 3', status: 'Closed', lastActive: '3d ago' },
    { id: 4, number: '1201', property: 'Royal Gardens', tenant: 'Fatima Al-Sudairy', device: 'Tower Guard', status: 'Open', lastActive: '1h ago' },
    { id: 5, number: 'B-04', property: 'Peak View', tenant: 'David Wood', device: 'Base Station 5', status: 'Open', lastActive: '5m ago' },
]

export default function UnitsPage() {
    return (
        <DashboardLayout title="Units & Apartments">
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search units, tenants..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-2xl text-sm shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                        />
                    </div>
                    <button className="flex items-center space-x-2 px-4 py-2.5 bg-primary text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
                        <Plus size={18} />
                        <span>Add Unit</span>
                    </button>
                </div>

                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Unit Info</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Property</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Tenant</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Assigned Device</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Valve Status</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Last Activity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {units.map((unit) => (
                                    <tr key={unit.id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 transition-colors">
                                                    <Home size={20} />
                                                </div>
                                                <span className="text-sm font-bold text-gray-900">Unit {unit.number}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 font-medium">{unit.property}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">
                                                    {unit.tenant.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <span className="text-sm text-gray-900">{unit.tenant}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-gray-100 rounded-lg text-[10px] font-bold text-gray-500 uppercase tracking-wider">{unit.device}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={cn(
                                                "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                unit.status === 'Open' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'
                                            )}>
                                                <Power size={10} className="mr-1" />
                                                {unit.status}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-tighter">{unit.lastActive}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
