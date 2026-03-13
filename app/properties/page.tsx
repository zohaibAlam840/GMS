'use client'

import React, { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import { Search, Plus, Filter, MoreVertical, Building2, MapPin, DoorOpen, Cpu } from 'lucide-react'
import { cn } from '../lib/utils'
import { AddPropertyModal } from '../components/PropertyModals'

const properties = [
    { id: 1, name: 'Crystal Heights', code: 'CH-001', address: '123 Skyline Dr, Dubai', units: 45, devices: 42, status: 'Online' },
    { id: 2, name: 'Azure Sands', code: 'AS-002', address: '88 Marina Walk, Abu Dhabi', units: 32, devices: 30, status: 'Online' },
    { id: 3, name: 'Emerald Oasis', code: 'EO-003', address: '15 Palm Ave, Dubai', units: 28, devices: 25, status: 'Attention' },
    { id: 4, name: 'Royal Gardens', code: 'RG-004', address: '50 Royal St, Sharjah', units: 60, devices: 58, status: 'Online' },
    { id: 5, name: 'Peak View Towers', code: 'PV-005', address: '101 Mountain Rd, Ras Al Khaimah', units: 20, devices: 18, status: 'Offline' },
]

export default function PropertiesPage() {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)

    return (
        <DashboardLayout title="Properties Management">
            <div className="space-y-6">
                {/* Header Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search properties..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-2xl text-sm shadow-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                        />
                    </div>
                    <div className="flex items-center space-x-3">
                        <button className="flex items-center space-x-2 px-4 py-2.5 bg-white border border-gray-100 rounded-2xl text-sm font-bold shadow-sm hover:bg-gray-50 transition-all">
                            <Filter size={18} />
                            <span>Filters</span>
                        </button>
                        <button
                            onClick={() => setIsAddModalOpen(true)}
                            className="flex items-center space-x-2 px-4 py-2.5 bg-primary text-white rounded-2xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all"
                        >
                            <Plus size={18} />
                            <span>Add Property</span>
                        </button>
                    </div>
                </div>

                {/* Property Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {properties.map((prop) => (
                        <div key={prop.id} className="bg-white rounded-3xl border border-gray-100 p-6 card-shadow card-hover group cursor-pointer">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <Building2 size={24} />
                                </div>
                                <div className={cn(
                                    "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                                    prop.status === 'Online' ? 'bg-green-50 text-green-600' :
                                        prop.status === 'Attention' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                                )}>
                                    {prop.status}
                                </div>
                            </div>

                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{prop.name}</h3>
                                <div className="flex items-center text-gray-400 text-xs">
                                    <MapPin size={12} className="mr-1" />
                                    {prop.address}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-50">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-gray-50 rounded-xl text-gray-400">
                                        <DoorOpen size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">Units</p>
                                        <p className="text-sm font-black text-gray-900">{prop.units}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-gray-50 rounded-xl text-gray-400">
                                        <Cpu size={16} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase">Devices</p>
                                        <p className="text-sm font-black text-gray-900">{prop.devices}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center justify-between">
                                <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">ID: {prop.code}</span>
                                <button className="text-gray-400 hover:text-gray-900 transition-colors">
                                    <MoreVertical size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <AddPropertyModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
        </DashboardLayout>
    )
}
