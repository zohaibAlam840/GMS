'use client'

import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import {
    Search,
    Plus,
    Filter,
    MoreVertical,
    Cpu,
    Wifi,
    WifiOff,
    Phone,
    Radio,
    Power
} from 'lucide-react'
import { cn } from '../lib/utils'

const devices = [
    { id: 1, name: 'V-Gate Alpha', type: 'RTU5024', property: 'Crystal Heights', unit: '402', phone: '+971 50 123 4567', status: 'Online', valve: 'Open', signal: 'Good' },
    { id: 2, name: 'Master Control B', type: 'CL1-GSM', property: 'Azure Sands', unit: '105', phone: '+971 50 987 6543', status: 'Online', valve: 'Closed', signal: 'Strong' },
    { id: 3, name: 'Eco-Valve 3', type: 'RTU5024', property: 'Emerald Oasis', unit: 'G-12', phone: '+971 50 555 1234', status: 'Offline', valve: 'Closed', signal: 'None' },
    { id: 4, name: 'Tower Guard', type: 'CL1-GSM', property: 'Royal Gardens', unit: '1201', phone: '+971 50 777 8888', status: 'Online', valve: 'Open', signal: 'Fair' },
    { id: 5, name: 'Base Station 5', type: 'RTU5024', property: 'Peak View', unit: 'B-04', phone: '+971 50 444 6666', status: 'Online', valve: 'Open', signal: 'Strong' },
]

export default function DevicesPage() {
    return (
        <DashboardLayout title="Device Fleet">
            <div className="space-y-6">
                {/* Actions Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4 flex-1">
                        <div className="relative max-w-sm w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search devices, serials..."
                                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-100 rounded-xl text-sm shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                            />
                        </div>
                        <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-gray-900 transition-colors">
                            <Filter size={20} />
                        </button>
                    </div>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
                        <Plus size={18} />
                        <span>Enroll Device</span>
                    </button>
                </div>

                {/* Table Card */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50">
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Device Details</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Location</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Connectivity</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Valve State</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {devices.map((device) => (
                                    <tr key={device.id} className="hover:bg-gray-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                                                    <Cpu size={20} />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">{device.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{device.type}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="text-sm font-medium text-gray-700">{device.property}</p>
                                                <p className="text-xs text-gray-400">Unit: {device.unit}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-1">
                                                <div className="flex items-center text-xs text-gray-600">
                                                    <Phone size={12} className="mr-1.5 text-gray-400" />
                                                    {device.phone}
                                                </div>
                                                <div className="flex items-center text-xs text-gray-600">
                                                    <Radio size={12} className="mr-1.5 text-gray-400" />
                                                    Signal: <span className="ml-1 font-bold text-green-500">{device.signal}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={cn(
                                                "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                device.status === 'Online' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            )}>
                                                {device.status === 'Online' ? <Wifi size={10} className="mr-1" /> : <WifiOff size={10} className="mr-1" />}
                                                {device.status}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={cn(
                                                "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                device.valve === 'Open' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'
                                            )}>
                                                <Power size={10} className="mr-1" />
                                                {device.valve}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2">
                                                <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                                                    <Power size={16} />
                                                </button>
                                                <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all">
                                                    <MoreVertical size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
                        <p className="text-xs text-gray-400 font-medium">Showing 5 of 112 devices</p>
                        <div className="flex items-center space-x-2">
                            <button className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50">Prev</button>
                            <button className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-500 hover:bg-gray-50">Next</button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
