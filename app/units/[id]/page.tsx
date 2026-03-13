'use client'

import React, { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import DashboardLayout from '../../components/DashboardLayout'
import {
    Building2,
    MapPin,
    Edit,
    DoorOpen,
    Cpu,
    AlertTriangle,
    ChevronRight,
    Activity,
    Settings,
    History,
    MessageSquare,
    Zap,
    ZapOff,
    User,
    Phone,
    Power,
    Play,
    CheckCircle2,
    XCircle
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { ConfirmActionModal, LogDetailsModal } from '../../components/ActionModals'

export default function UnitDetailsPage() {
    const params = useParams()
    const id = params.id as string
    const [activeTab, setActiveTab] = useState('Overview')
    const [confirmAction, setConfirmAction] = useState<{ isOpen: boolean, type: 'open' | 'close' | 'status' | null }>({ isOpen: false, type: null })
    const [selectedLog, setSelectedLog] = useState<any>(null)

    const tabs = ['Overview', 'Device Link', 'SMS History', 'Command History', 'Testing', 'Issues']

    return (
        <DashboardLayout title="Unit Management">
            <div className="space-y-6">

                {/* Navigation Breadcrumb */}
                <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 uppercase tracking-widest pl-2">
                    <Link href="/properties" className="hover:text-primary transition-colors">Crystal Heights</Link>
                    <ChevronRight size={14} />
                    <Link href="/units" className="hover:text-primary transition-colors">Units</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900">Unit {id || '402'}</span>
                </div>

                {/* Section 1: Unit Header Card */}
                <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-8 h-fit relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
                    <div className="flex items-start space-x-6 relative z-10">
                        <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-600 shrink-0 shadow-sm border border-gray-100">
                            <DoorOpen size={36} />
                        </div>
                        <div className="space-y-3 mt-1">
                            <div className="flex items-center space-x-3">
                                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Unit {id || '402'}</h2>
                                <span className="px-3 py-1 bg-green-50 rounded-lg text-xs font-black text-green-600 uppercase tracking-wider border border-green-100 flex items-center shadow-sm">
                                    <Power size={12} className="mr-1.5" />
                                    Valve Open
                                </span>
                            </div>
                            <div className="flex items-center text-gray-500 text-sm font-medium">
                                <Building2 size={16} className="mr-2 text-gray-400" />
                                Crystal Heights • Floor 4
                            </div>
                            <div className="flex items-center space-x-6 pt-4 text-sm font-bold w-full max-w-md">
                                <div className="flex items-center space-x-2 text-primary bg-primary/10 px-3 py-1.5 rounded-xl border border-primary/20">
                                    <Cpu size={14} />
                                    <span>V-Gate Alpha Active</span>
                                </div>
                                <div className="flex items-center space-x-2 text-gray-600">
                                    <User size={14} />
                                    <span>Alex Morgan</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 relative z-10 w-full xl:w-auto">
                        <div className="flex items-center bg-gray-50 p-1 rounded-2xl border border-gray-100 shadow-inner w-full sm:w-auto">
                            <button
                                onClick={() => setConfirmAction({ isOpen: true, type: 'open' })}
                                className="flex-1 sm:flex-none flex justify-center items-center space-x-2 px-6 py-3 bg-white text-green-600 rounded-xl text-sm font-black shadow-sm transition-all hover:bg-green-50"
                            >
                                <Zap size={18} />
                                <span>Open</span>
                            </button>
                            <button
                                onClick={() => setConfirmAction({ isOpen: true, type: 'close' })}
                                className="flex-1 sm:flex-none flex justify-center items-center space-x-2 px-6 py-3 text-red-500 rounded-xl text-sm font-black transition-all hover:bg-white hover:shadow-sm"
                            >
                                <ZapOff size={18} />
                                <span>Close</span>
                            </button>
                        </div>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <button
                                onClick={() => setConfirmAction({ isOpen: true, type: 'status' })}
                                className="flex-1 sm:flex-none flex justify-center items-center px-4 py-3.5 bg-gray-900 text-white rounded-2xl text-sm font-bold shadow-md hover:bg-black transition-all"
                            >
                                <Activity size={18} className="mr-2" />
                                Check Status
                            </button>
                            <button className="p-3.5 bg-white border border-gray-200 text-gray-400 rounded-2xl hover:text-gray-900 transition-all shadow-sm group">
                                <Edit size={20} className="group-hover:scale-110 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Section 2: Unit Summary Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between group h-[120px]">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Device Health</p>
                        <div className="flex items-end justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-green-600">Online</h3>
                                <p className="text-xs font-bold text-gray-400">Last seen 2m ago</p>
                            </div>
                            <div className="p-2 bg-green-50 rounded-xl text-green-500"><Wifi size={20} /></div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between group h-[120px]">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Last SMS Sent</p>
                        <div className="flex items-end justify-between">
                            <div>
                                <h3 className="text-xl font-black text-gray-900 line-clamp-1 truncate">#STATUS#</h3>
                                <p className="text-xs font-bold text-gray-400">Today 10:45 AM</p>
                            </div>
                            <div className="p-2 bg-blue-50 rounded-xl text-blue-500"><MessageSquare size={20} /></div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between group h-[120px]">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Target Number</p>
                        <div className="flex items-end justify-between">
                            <div>
                                <h3 className="text-xl font-black text-gray-900 truncate tracking-tight">+971 50...</h3>
                                <p className="text-xs font-bold text-gray-400">ETISALAT Network</p>
                            </div>
                            <div className="p-2 bg-purple-50 rounded-xl text-purple-500"><Phone size={20} /></div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col justify-between group h-[120px]">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cmds This Week</p>
                        <div className="flex items-end justify-between">
                            <div>
                                <h3 className="text-3xl font-black text-gray-900">14</h3>
                            </div>
                            <div className="p-2 bg-gray-50 rounded-xl text-gray-400"><History size={20} /></div>
                        </div>
                    </div>
                </div>

                {/* Section 3: Tab Content Area */}
                <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
                    {/* Tabs Header */}
                    <div className="flex overflow-x-auto hide-scrollbar border-b border-gray-50 bg-gray-50/50 p-2 gap-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={cn(
                                    "px-6 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all",
                                    activeTab === tab
                                        ? "bg-white text-primary shadow-sm border border-gray-100"
                                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                                )}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="p-8">
                        {/* Tab 1: Overview */}
                        {activeTab === 'Overview' && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">

                                {/* Tenant Details */}
                                <div className="space-y-6">
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center border-b border-gray-50 pb-4">
                                        <User size={18} className="mr-2 text-primary" /> Tenant Profile
                                    </h3>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</span>
                                            <span className="text-sm font-black text-gray-900">Alex Morgan</span>
                                        </div>
                                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Contact Phone</span>
                                            <span className="text-sm font-black text-gray-900">+971 55 987 6543</span>
                                        </div>
                                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Move-in Date</span>
                                            <span className="text-sm font-black text-gray-900">Jan 12, 2024</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Linked Device Details */}
                                <div className="space-y-6">
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center border-b border-gray-50 pb-4">
                                        <Cpu size={18} className="mr-2 text-primary" /> Active Hardware
                                    </h3>
                                    <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl text-white shadow-xl relative overflow-hidden group border border-gray-700">
                                        <div className="absolute right-0 top-0 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                                            <Cpu size={160} className="translate-x-1/4 -translate-y-1/4" />
                                        </div>
                                        <div className="relative z-10 space-y-4">
                                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Model</span>
                                                <span className="text-sm font-black tracking-wider">RTU5024 (V-Gate)</span>
                                            </div>
                                            <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Serial</span>
                                                <span className="text-sm font-black font-mono">SN-882194</span>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Firmware</span>
                                                <span className="text-sm font-black text-green-400">v2.4.1 (Latest)</span>
                                            </div>

                                            <button className="w-full mt-2 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold transition-all shadow-sm">
                                                Manage Configuration
                                            </button>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )}

                        {/* Tab 2: SMS History (Crucial for audit) */}
                        {activeTab === 'SMS History' && (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold text-gray-900">Device Communication Log</h3>
                                    <div className="flex items-center space-x-2 bg-gray-50 p-1 rounded-xl border border-gray-100">
                                        <button className="px-4 py-1.5 bg-white shadow-sm rounded-lg text-xs font-bold">All Messages</button>
                                        <button className="px-4 py-1.5 text-gray-500 hover:text-gray-900 rounded-lg text-xs font-bold">Incoming Only</button>
                                    </div>
                                </div>

                                <div className="space-y-4 font-mono text-sm max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                    {/* Outgoing */}
                                    <div
                                        onClick={() => setSelectedLog({ type: 'Outgoing Command', time: 'Today 10:45:00 AM', payload: 'AT+CMGS="+971501234567"\r\n#OPEN#\x1A' })}
                                        className="flex items-start space-x-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-sm cursor-pointer transition-all"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-1">
                                            <MessageSquare size={14} className="text-blue-600" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">Outgoing Command</span>
                                                <span className="text-xs text-gray-400 font-sans">Today 10:45:00 AM</span>
                                            </div>
                                            <p className="font-bold text-gray-900">#OPEN#</p>
                                            <div className="mt-2 flex items-center text-[10px] font-sans font-bold text-gray-400">
                                                <CheckCircle2 size={12} className="mr-1 text-green-500" /> Delivered via Gateway A
                                            </div>
                                        </div>
                                    </div>

                                    {/* Incoming (Reply) */}
                                    <div className="flex items-start space-x-4 p-4 bg-green-50/50 rounded-2xl border border-green-100/50">
                                        <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-1">
                                            <Activity size={14} className="text-green-600" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-[10px] font-black uppercase text-green-600 tracking-widest">Incoming Reply</span>
                                                <span className="text-xs text-gray-400 font-sans">Today 10:45:12 AM</span>
                                            </div>
                                            <p className="font-bold text-gray-900">VALVE:OPEN, SIGNAL:GOOD</p>
                                            <div className="mt-2 flex items-center text-[10px] font-sans font-bold text-green-600 bg-green-100 inline-block px-2 py-0.5 rounded">
                                                Parsed: State updated to OPEN
                                            </div>
                                        </div>
                                    </div>

                                    {/* Outgoing Error */}
                                    <div className="flex items-start space-x-4 p-4 bg-red-50/30 rounded-2xl border border-red-100/50 opacity-75">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0 mt-1">
                                            <MessageSquare size={14} className="text-gray-500" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-[10px] font-black uppercase text-gray-500 tracking-widest">Outgoing Command</span>
                                                <span className="text-xs text-gray-400 font-sans">Yesterday 04:20:00 PM</span>
                                            </div>
                                            <p className="font-bold text-gray-900">#CLOSE#</p>
                                            <div className="mt-2 flex items-center text-[10px] font-sans font-bold text-red-500">
                                                <XCircle size={12} className="mr-1" /> Timeout: No Delivery Receipt
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Other Tabs Placeholders */}
                        {(activeTab === 'Command History' || activeTab === 'Testing' || activeTab === 'Issues' || activeTab === 'Device Link') && (
                            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 py-12 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-3xl bg-gray-50/30 text-gray-400">
                                <History size={48} className="opacity-20 mb-4" />
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{activeTab} View Ready</h3>
                                <p className="text-sm font-medium">This tab panel is architecturally prepared for integration.</p>
                            </div>
                        )}

                    </div>
                </div>

                <ConfirmActionModal
                    isOpen={confirmAction.isOpen}
                    onClose={() => setConfirmAction({ isOpen: false, type: null })}
                    onConfirm={() => { console.log('Action Confirmed:', confirmAction.type) }}
                    title={
                        confirmAction.type === 'open' ? 'Open Valve?' :
                            confirmAction.type === 'close' ? 'Close Valve?' :
                                'Check Status?'
                    }
                    message={`Are you sure you want to send the ${confirmAction.type?.toUpperCase()} command to Unit ${id || '402'}?`}
                    actionLabel={confirmAction.type === 'status' ? 'Send Check' : 'Execute Command'}
                    variant={confirmAction.type === 'close' ? 'danger' : confirmAction.type === 'open' ? 'warning' : 'info'}
                />

                <LogDetailsModal
                    isOpen={!!selectedLog}
                    onClose={() => setSelectedLog(null)}
                    log={selectedLog}
                />
            </div>
        </DashboardLayout>
    )
}
