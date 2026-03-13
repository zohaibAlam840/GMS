'use client'

import React, { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import {
    Building2,
    Search,
    Send,
    Zap,
    ZapOff,
    RefreshCw,
    CheckCircle2,
    History,
    AlertCircle,
    Cpu
} from 'lucide-react'
import { cn } from '../lib/utils'

interface Device {
    id: number;
    name: string;
    property: string;
    unit: string;
    status: string;
}

export default function CommandCenterPage() {
    const [selectedDevice, setSelectedDevice] = useState<Device | null>(null)

    const devices = [
        { id: 1, name: 'V-Gate Alpha', property: 'Crystal Heights', unit: '402', status: 'Online' },
        { id: 2, name: 'Master Control B', property: 'Azure Sands', unit: '105', status: 'Online' },
        { id: 3, name: 'Eco-Valve 3', property: 'Emerald Oasis', unit: 'G-12', status: 'Offline' },
        { id: 4, name: 'Tower Guard', property: 'Royal Gardens', unit: '1201', status: 'Online' },
    ]

    const commandLogs = [
        { id: 1, cmd: 'Open Valve', device: 'V-Gate Alpha', time: '12:05 PM', status: 'Delivered' },
        { id: 2, cmd: 'Check Status', device: 'Master Control B', time: '11:50 AM', status: 'Pending' },
        { id: 3, cmd: 'Close Valve', device: 'Tower Guard', time: '10:30 AM', status: 'Failed' },
    ]

    return (
        <DashboardLayout title="Command Center">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-140px)]">

                {/* Left Column: Device selection */}
                <div className="lg:col-span-3 flex flex-col space-y-4">
                    <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-sm flex-1 flex flex-col overflow-hidden">
                        <div className="relative mb-4">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                type="text"
                                placeholder="Find device..."
                                className="w-full pl-9 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm outline-none"
                            />
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                            {devices.map((dev) => (
                                <button
                                    key={dev.id}
                                    onClick={() => setSelectedDevice(dev)}
                                    className={cn(
                                        "w-full text-left p-3 rounded-2xl transition-all border",
                                        selectedDevice?.id === dev.id
                                            ? "bg-primary/5 border-primary/20"
                                            : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-100"
                                    )}
                                >
                                    <p className="text-sm font-bold text-gray-900">{dev.name}</p>
                                    <div className="flex items-center justify-between mt-1">
                                        <span className="text-[10px] text-gray-400 font-medium">{dev.property} • {dev.unit}</span>
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            dev.status === 'Online' ? 'bg-green-500' : 'bg-red-500'
                                        )} />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Center/Right Column: Execution & Logs */}
                <div className="lg:col-span-9 flex flex-col space-y-6">
                    {selectedDevice ? (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 flex-1">
                            {/* Control Panel */}
                            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm h-fit">
                                <div className="flex items-center space-x-4 mb-8">
                                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                        <Zap size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{selectedDevice.name}</h3>
                                        <p className="text-sm text-gray-400">Ready for commands</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <button className="flex flex-col items-center justify-center p-6 bg-green-50 text-green-600 rounded-3xl border border-green-100 hover:bg-green-100 transition-all font-bold space-y-3 group">
                                        <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                                            <Zap size={24} />
                                        </div>
                                        <span>Open Valve</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center p-6 bg-red-50 text-red-600 rounded-3xl border border-red-100 hover:bg-red-100 transition-all font-bold space-y-3 group">
                                        <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                                            <ZapOff size={24} />
                                        </div>
                                        <span>Close Valve</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center p-6 bg-blue-50 text-blue-600 rounded-3xl border border-blue-100 hover:bg-blue-100 transition-all font-bold space-y-3 group">
                                        <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                                            <RefreshCw size={24} />
                                        </div>
                                        <span>Check Status</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center p-6 bg-gray-50 text-gray-600 rounded-3xl border border-gray-100 hover:bg-gray-100 transition-all font-bold space-y-3 group">
                                        <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                                            <CheckCircle2 size={24} />
                                        </div>
                                        <span>Run Test</span>
                                    </button>
                                </div>

                                <div className="mt-8 p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-start space-x-3">
                                    <AlertCircle className="text-orange-500 shrink-0" size={18} />
                                    <p className="text-xs text-orange-700 leading-relaxed font-medium">
                                        Commands sent via SMS will take 5-15 seconds to be confirmed. Please do not send multiple identical commands rapidly.
                                    </p>
                                </div>
                            </div>

                            {/* Selected Device Details & Live Monitoring */}
                            <div className="bg-gray-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden flex flex-col justify-between">
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-8">
                                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Live Metadata</span>
                                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-md font-bold">ACTIVE CONNECTION</span>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex justify-between border-b border-white/10 pb-4">
                                            <span className="text-gray-400 text-sm">Signal Strength</span>
                                            <span className="font-bold">-65 dBm (Strong)</span>
                                        </div>
                                        <div className="flex justify-between border-b border-white/10 pb-4">
                                            <span className="text-gray-400 text-sm">Last Seen</span>
                                            <span className="font-bold">2 minutes ago</span>
                                        </div>
                                        <div className="flex justify-between border-b border-white/10 pb-4">
                                            <span className="text-gray-400 text-sm">Phone Number</span>
                                            <span className="font-bold">+971 50 123 4567</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-400 text-sm">Battery / Power</span>
                                            <span className="font-bold text-green-500 underline underline-offset-4">External AC (OK)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="relative z-10 pt-8 mt-auto">
                                    <button className="w-full py-4 bg-white/10 hover:bg-white/20 rounded-2xl text-xs font-bold transition-all flex items-center justify-center space-x-2">
                                        <Send size={16} />
                                        <span>Send Custom AT Command</span>
                                    </button>
                                </div>

                                <div className="absolute -right-12 -bottom-12 opacity-10">
                                    <Cpu size={240} />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 bg-white rounded-3xl border border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400">
                            <div className="p-6 bg-gray-50 rounded-full mb-4">
                                <Send size={48} />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900">No device selected</h3>
                            <p className="text-sm">Select a device from the left panel to send commands.</p>
                        </div>
                    )}

                    {/* Console / Command History */}
                    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-[280px]">
                        <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
                            <div className="flex items-center space-x-2">
                                <History size={16} className="text-gray-400" />
                                <h4 className="text-sm font-bold text-gray-900">Command History</h4>
                            </div>
                            <button className="text-xs font-bold text-primary hover:underline">Clear History</button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
                            {commandLogs.map((log) => (
                                <div key={log.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                                    <div className="flex items-center space-x-3">
                                        <span className="text-gray-400">[{log.time}]</span>
                                        <span className="px-2 py-0.5 bg-white border border-gray-200 rounded-md font-bold text-gray-900">{log.cmd}</span>
                                        <span className="text-gray-500">→</span>
                                        <span className="font-bold text-gray-700">{log.device}</span>
                                    </div>
                                    <div className={cn(
                                        "font-bold uppercase tracking-wider",
                                        log.status === 'Delivered' ? 'text-green-500' :
                                            log.status === 'Pending' ? 'text-orange-500' : 'text-red-500'
                                    )}>
                                        {log.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
