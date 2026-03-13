'use client'

import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import { Activity, Zap, ZapOff, Wifi, WifiOff, AlertTriangle, CheckCircle2, MoreHorizontal } from 'lucide-react'
import { cn } from '../lib/utils'

export default function MonitoringPage() {
    const alerts = [
        { id: 1, type: 'critical', title: 'Power Loss Detected', sub: 'Building A, Unit 402', time: 'Just now' },
        { id: 2, type: 'warning', title: 'Low Signal Strength', sub: 'Device CL1-GSM #029', time: '12m ago' },
        { id: 3, type: 'info', title: 'Schedule Updated', sub: 'Nightly polling active', time: '1h ago' },
    ]

    return (
        <DashboardLayout title="Live Monitoring">
            <div className="space-y-8">
                {/* Real-time Status Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-4">
                        <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                            <Activity size={24} className="animate-pulse" />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Links</p>
                            <h3 className="text-xl font-black text-gray-900">112 / 120</h3>
                        </div>
                    </div>
                    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                            <Zap size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Open Now</p>
                            <h3 className="text-xl font-black text-gray-900">84 Valves</h3>
                        </div>
                    </div>
                    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-4">
                        <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                            <AlertTriangle size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Alerts</p>
                            <h3 className="text-xl font-black text-gray-900">3 Issues</h3>
                        </div>
                    </div>
                    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                            <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Uptime Score</p>
                            <h3 className="text-xl font-black text-gray-900">99.2%</h3>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Active Alert Feed */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-gray-900">Active Alerts</h3>
                                <span className="text-[10px] font-bold bg-red-50 text-red-500 px-2 py-0.5 rounded-md">LIVE</span>
                            </div>
                            <div className="space-y-4">
                                {alerts.map((alert) => (
                                    <div key={alert.id} className={cn(
                                        "p-4 rounded-2xl flex items-start space-x-3 transition-colors",
                                        alert.type === 'critical' ? 'bg-red-50 border border-red-100' :
                                            alert.type === 'warning' ? 'bg-orange-50 border border-orange-100' : 'bg-gray-50 border border-gray-100'
                                    )}>
                                        <AlertTriangle size={18} className={cn(
                                            "mt-0.5 shrink-0",
                                            alert.type === 'critical' ? 'text-red-500' :
                                                alert.type === 'warning' ? 'text-orange-500' : 'text-gray-400'
                                        )} />
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-gray-900">{alert.title}</p>
                                            <p className="text-xs text-gray-500">{alert.sub}</p>
                                            <span className="text-[10px] text-gray-400 font-bold uppercase block mt-1">{alert.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Live Status Cards Grid */}
                    <div className="lg:col-span-8 flex flex-col space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="p-5 bg-white rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center space-x-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-[10px] font-black text-gray-900 uppercase">Device #{800 + i}</span>
                                        </div>
                                        <button className="text-gray-300 hover:text-gray-900 transition-colors">
                                            <MoreHorizontal size={14} />
                                        </button>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-sm font-bold text-gray-900">Crystal {String.fromCharCode(64 + i)}</p>
                                            <p className="text-[10px] text-gray-400 font-medium">Building A • Unit {100 + i}</p>
                                        </div>
                                        <div className={cn(
                                            "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                                            i % 3 === 0 ? "bg-red-50 text-red-500" : "bg-primary/10 text-primary"
                                        )}>
                                            {i % 3 === 0 ? <ZapOff size={18} /> : <Zap size={18} />}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-gray-900 rounded-[32px] p-8 text-white relative overflow-hidden h-[300px] flex items-center justify-between">
                            <div className="relative z-10 max-w-sm">
                                <h3 className="text-2xl font-bold mb-4">Network Map View</h3>
                                <p className="text-gray-400 text-sm leading-relaxed mb-6">Visual cluster map of all properties and their current communication health.</p>
                                <button className="px-6 py-3 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-dark transition-all">
                                    Open Visualizer
                                </button>
                            </div>
                            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20 pointer-events-none">
                                <Wifi size={300} className="rotate-12 translate-x-1/4" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
