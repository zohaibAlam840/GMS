'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import DashboardLayout from '../../components/DashboardLayout'
import {
    Building2, MapPin, Edit, Plus, Search, DoorOpen, Cpu,
    Wifi, WifiOff, AlertTriangle, ChevronRight, Activity,
    Settings, History, Filter, FileText, Phone
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { AddUnitModal, AssignDeviceModal } from '../../components/UnitModals'

export default function PropertyDetailsPage() {
    const params = useParams()
    const id = params.id as string
    const [activeTab, setActiveTab] = useState('Units')
    const [isAddUnitOpen, setIsAddUnitOpen] = useState(false)
    const [isAssignDeviceOpen, setIsAssignDeviceOpen] = useState(false)

    const tabs = ['Units', 'Devices', 'Command History', 'Property Logs', 'Issues']

    return (
        <DashboardLayout title={`Property Details: Crystal Heights`}>
            <div className="space-y-6">

                {/* Navigation Breadcrumb */}
                <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">
                    <Link href="/properties" className="hover:text-primary transition-colors">Properties</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900">Crystal Heights</span>
                </div>

                {/* Section 1: Property Header Card */}
                <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-8 h-fit">
                    <div className="flex items-start space-x-6">
                        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary shrink-0 relative">
                            <Building2 size={36} />
                            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center space-x-3">
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Crystal Heights</h2>
                                <span className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-black text-gray-500 uppercase tracking-wider border border-gray-200">
                                    CH-001
                                </span>
                            </div>
                            <div className="flex items-center text-gray-500 text-sm font-medium">
                                <MapPin size={16} className="mr-2 text-primary" />
                                123 Skyline Dr, Marina District, Dubai
                            </div>
                            <div className="flex items-center space-x-4 pt-4 border-t border-gray-50 text-sm font-bold w-full max-w-md">
                                <div className="flex flex-col"><span className="text-gray-400 text-[10px] uppercase">Manager</span><span className="text-gray-900">T. Michael</span></div>
                                <div className="flex flex-col"><span className="text-gray-400 text-[10px] uppercase">Contact</span><span className="text-gray-900">+971 50 111</span></div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap xl:flex-none items-center gap-3">
                        <button className="flex items-center space-x-2 px-5 py-2.5 bg-gray-50 border border-gray-100 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-100 transition-all">
                            <Edit size={18} />
                            <span className="hidden sm:inline">Edit Property</span>
                        </button>
                        <button
                            onClick={() => setIsAddUnitOpen(true)}
                            className="flex items-center space-x-2 px-5 py-2.5 bg-white border border-gray-100 text-gray-600 rounded-xl text-sm font-bold shadow-sm hover:text-primary hover:border-primary/30 transition-all group"
                        >
                            <DoorOpen size={18} className="group-hover:text-primary transition-colors" />
                            <span className="hidden sm:inline">Add Unit</span>
                        </button>
                        <button
                            onClick={() => setIsAssignDeviceOpen(true)}
                            className="flex items-center space-x-2 px-5 py-2.5 bg-white border border-gray-100 text-gray-600 rounded-xl text-sm font-bold shadow-sm hover:text-primary hover:border-primary/30 transition-all group"
                        >
                            <Cpu size={18} className="group-hover:text-primary transition-colors" />
                            <span className="hidden sm:inline">Add Device</span>
                        </button>
                        <button className="p-2.5 bg-gray-900 text-white rounded-xl hover:bg-black transition-all shadow-md">
                            <Settings size={20} />
                        </button>
                    </div>
                </div>

                {/* Section 2: Property Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
                    {[
                        { label: 'Total Units', val: '45', icon: DoorOpen, color: 'text-gray-600' },
                        { label: 'Assigned Devices', val: '42', icon: Cpu, color: 'text-blue-600' },
                        { label: 'Online Devices', val: '40', icon: Wifi, color: 'text-green-600' },
                        { label: 'Offline Devices', val: '2', icon: WifiOff, color: 'text-red-500', alert: true },
                        { label: 'Pending Cmds', val: '0', icon: Activity, color: 'text-orange-500' },
                        { label: 'Open Issues', val: '1', icon: AlertTriangle, color: 'text-red-500', alert: true },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between h-[120px] relative overflow-hidden group">
                            <div className="flex justify-between items-start z-10">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                {stat.alert && <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />}
                            </div>
                            <div className="z-10 flex items-end justify-between">
                                <h3 className={cn("text-3xl font-black", stat.alert ? "text-red-600" : "text-gray-900")}>
                                    {stat.val}
                                </h3>
                                <stat.icon size={20} className={cn("opacity-20 right-4 bottom-4 absolute w-16 h-16 transition-transform group-hover:scale-110", stat.color)} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Section 3: Tabs Container */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                    {/* Tabs Header */}
                    <div className="flex overflow-x-auto hide-scrollbar border-b border-gray-50 bg-gray-50/30 p-2 gap-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all",
                                    activeTab === tab
                                        ? "bg-white text-primary shadow-sm border border-gray-100"
                                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/50"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content Area */}
                    <div className="p-6">

                        {/* Tab 1: Units View */}
                        {activeTab === 'Units' && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="flex items-center justify-between gap-4 mb-6">
                                    <div className="relative max-w-md w-full">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                                        <input type="text" placeholder="Search units by number or tenant..." className="w-full pl-9 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20" />
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <button className="p-2 border border-gray-200 rounded-lg text-gray-400 hover:bg-gray-50"><Filter size={18} /></button>
                                    </div>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-gray-100">
                                                <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Unit</th>
                                                <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Tenant</th>
                                                <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Device</th>
                                                <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Valve</th>
                                                <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                                <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {[401, 402, 403, 404].map((num) => (
                                                <tr key={num} className="hover:bg-gray-50/30 transition-colors group cursor-pointer">
                                                    <td className="py-4 font-bold text-gray-900 border-l-[3px] border-transparent group-hover:border-primary pl-2">
                                                        <Link href={`/units/${num}`} className="hover:underline hover:text-primary transition-colors">Unit {num}</Link>
                                                    </td>
                                                    <td className="py-4 text-sm text-gray-600 font-medium">Alex Morgan</td>
                                                    <td className="py-4 text-[10px] font-mono text-gray-400 bg-gray-50 px-2 rounded-md inline-block mt-3">V-Gate {num}</td>
                                                    <td className="py-4">
                                                        <span className="text-[10px] font-black uppercase text-green-600 bg-green-50 px-2 py-1 rounded-md tracking-wider">Open</span>
                                                    </td>
                                                    <td className="py-4">
                                                        <div className="flex items-center space-x-1.5">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                                            <span className="text-xs font-bold text-gray-500">Online</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 text-right space-x-2">
                                                        <Link href={`/units/${num}`} className="text-xs font-bold text-gray-400 hover:text-primary transition-colors px-3 py-1.5 border border-gray-100 rounded-lg hover:border-primary/30">View</Link>
                                                        <button className="text-xs font-bold text-gray-400 hover:text-primary transition-colors px-3 py-1.5 border border-gray-100 rounded-lg hover:border-primary/30">Logs</button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Tab 2: Devices View Placeholder */}
                        {activeTab === 'Devices' && (
                            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="flex flex-col items-center justify-center py-12 text-gray-400 space-y-4 border-2 border-dashed border-gray-100 rounded-2xl bg-gray-50/50">
                                    <Cpu size={48} className="opacity-50" />
                                    <h3 className="text-lg font-bold text-gray-900">42 Linked Devices</h3>
                                    <p className="text-sm font-medium">Use the main Devices tab for full fleet management.</p>
                                    <button className="px-6 py-2 bg-white border border-gray-200 shadow-sm rounded-xl text-sm font-bold text-gray-700 hover:text-primary transition-colors">
                                        View Complete Device List
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Tab 3: Command History */}
                        {activeTab === 'Command History' && (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b border-gray-100">
                                            <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Time</th>
                                            <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Target Unit</th>
                                            <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Command</th>
                                            <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Triggered By</th>
                                            <th className="pb-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {[1, 2, 3].map((cmd) => (
                                            <tr key={cmd} className="hover:bg-gray-50/30 transition-colors">
                                                <td className="py-4 text-xs font-bold text-gray-500">Today 10:4{cmd} AM</td>
                                                <td className="py-4 text-sm font-bold text-gray-900 border-l-[3px] border-transparent pl-2">Unit 40{cmd}</td>
                                                <td className="py-4"><span className="text-[10px] font-black uppercase text-gray-700 bg-gray-100 px-2 py-1 rounded-md tracking-wider border border-gray-200">#OPEN#</span></td>
                                                <td className="py-4 text-xs font-medium text-gray-600">T. Michael (Dashboard)</td>
                                                <td className="py-4"><span className="text-[10px] font-black uppercase text-green-600 bg-green-50 px-2 py-1 rounded-md tracking-wider">Delivered</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                    </div>
                </div>

            </div>

            <AddUnitModal isOpen={isAddUnitOpen} onClose={() => setIsAddUnitOpen(false)} />
            <AssignDeviceModal isOpen={isAssignDeviceOpen} onClose={() => setIsAssignDeviceOpen(false)} />
        </DashboardLayout>
    )
}
