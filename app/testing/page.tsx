'use client'

import React, { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import {
    Server,
    Smartphone,
    Wifi,
    Zap,
    ZapOff,
    MessageSquare,
    Clock,
    CheckCircle2,
    AlertTriangle,
    Activity,
    ChevronDown,
    Play,
    History,
    Info
} from 'lucide-react'
import { cn } from '../lib/utils'

export default function TestingPage() {
    const [selectedDevice, setSelectedDevice] = useState<any>(null)
    const [activeTest, setActiveTest] = useState<string | null>(null)

    const handleTest = (testName: string) => {
        setActiveTest(testName)
        // mock reset after a few seconds
        setTimeout(() => setActiveTest(null), 3000)
    }

    const mockHistory = [
        { id: 1, time: '10:45 AM', type: 'Check Status', result: 'Success', duration: '12s' },
        { id: 2, time: '09:12 AM', type: 'Open Valve Test', result: 'Failed', duration: '30s' },
        { id: 3, time: '08:00 AM', type: 'Comms Ping', result: 'Success', duration: '5s' },
    ]

    return (
        <DashboardLayout title="Testing & Diagnostics">
            <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* Section A: Device Selection & Summary */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white rounded-3xl border border-gray-100 p-6 card-shadow">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 border-b border-gray-50 pb-4">Target Selection</h3>
                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Property</label>
                                    <select className="w-full px-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                                        <option>Crystal Heights</option>
                                        <option>Azure Sands</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Target Unit / Device</label>
                                    <select
                                        className="w-full px-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-primary/20 appearance-none text-gray-900"
                                        onChange={(e) => setSelectedDevice(e.target.value !== 'none')}
                                    >
                                        <option value="none">Select Device...</option>
                                        <option value="dev1">Unit 402 (V-Gate Alpha)</option>
                                        <option value="dev2">Unit 105 (Master Control B)</option>
                                    </select>
                                </div>
                            </div>

                            {selectedDevice && (
                                <div className="mt-6 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-xs font-bold text-primary">Device Ready</span>
                                        <div className="flex items-center space-x-1.5">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-[10px] font-black text-green-600 uppercase">Online</span>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between items-center border-b border-primary/5 pb-2">
                                            <span className="text-gray-500 font-medium">Model</span>
                                            <span className="font-bold text-gray-900">RTU5024</span>
                                        </div>
                                        <div className="flex justify-between items-center border-b border-primary/5 pb-2">
                                            <span className="text-gray-500 font-medium">Phone Number</span>
                                            <span className="font-bold text-gray-900">+971 50 123 4567</span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-gray-500 font-medium">Last Contact</span>
                                            <span className="font-bold text-gray-900">2 mins ago</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Section E: Gateway Health Panel */}
                        <div className="bg-gray-900 rounded-3xl p-6 text-white card-shadow relative overflow-hidden">
                            <div className="relative z-10">
                                <div className="flex items-center space-x-3 mb-6">
                                    <div className="p-2 bg-white/10 rounded-xl">
                                        <Server size={20} className="text-blue-400" />
                                    </div>
                                    <h3 className="text-lg font-bold">Gateway Health</h3>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/10 flex-col sm:flex-row gap-2">
                                        <div className="flex items-center space-x-3">
                                            <Wifi size={16} className="text-green-400" />
                                            <span className="text-sm font-medium">Modem Link</span>
                                        </div>
                                        <span className="text-xs font-bold bg-green-500/20 text-green-400 px-2 py-1 rounded-lg">CONNECTED</span>
                                    </div>
                                    <div className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/10 flex-col sm:flex-row gap-2">
                                        <div className="flex items-center space-x-3">
                                            <Smartphone size={16} className="text-green-400" />
                                            <span className="text-sm font-medium">SIM Provider</span>
                                        </div>
                                        <span className="text-xs font-bold text-gray-300">ETISALAT (-65dBm)</span>
                                    </div>
                                    <div className="flex items-center justify-between bg-white/5 p-3 rounded-xl border border-white/10 flex-col sm:flex-row gap-2">
                                        <div className="flex items-center space-x-3">
                                            <MessageSquare size={16} className="text-blue-400" />
                                            <span className="text-sm font-medium">SMS Queue</span>
                                        </div>
                                        <span className="text-xs font-bold text-gray-300">0 Pending</span>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
                                <Activity size={180} />
                            </div>
                        </div>
                    </div>

                    {/* Center Column: Actions and Results */}
                    <div className="lg:col-span-8 space-y-6 items-stretch">
                        {/* Section B: Test Action Panel */}
                        <div className="bg-white rounded-3xl border border-gray-100 p-6 card-shadow">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Diagnostic Actions</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <button
                                    disabled={!selectedDevice || activeTest !== null}
                                    onClick={() => handleTest('ping')}
                                    className="flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-600 rounded-2xl border border-gray-100 hover:bg-gray-100 hover:border-gray-300 transition-all font-bold space-y-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    <div className="p-2 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                                        <Activity size={20} className="text-blue-500" />
                                    </div>
                                    <span className="text-xs text-center">Comms Ping</span>
                                </button>
                                <button
                                    disabled={!selectedDevice || activeTest !== null}
                                    onClick={() => handleTest('status')}
                                    className="flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-600 rounded-2xl border border-gray-100 hover:bg-gray-100 hover:border-gray-300 transition-all font-bold space-y-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    <div className="p-2 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                                        <Info size={20} className="text-blue-500" />
                                    </div>
                                    <span className="text-xs text-center">Check Status</span>
                                </button>
                                <button
                                    disabled={!selectedDevice || activeTest !== null}
                                    onClick={() => handleTest('open')}
                                    className="flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-600 rounded-2xl border border-gray-100 hover:bg-green-50 hover:text-green-600 hover:border-green-200 transition-all font-bold space-y-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    <div className="p-2 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                                        <Zap size={20} className="text-green-500" />
                                    </div>
                                    <span className="text-xs text-center">Test Open</span>
                                </button>
                                <button
                                    disabled={!selectedDevice || activeTest !== null}
                                    onClick={() => handleTest('close')}
                                    className="flex flex-col items-center justify-center p-4 bg-gray-50 text-gray-600 rounded-2xl border border-gray-100 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all font-bold space-y-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    <div className="p-2 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                                        <ZapOff size={20} className="text-red-500" />
                                    </div>
                                    <span className="text-xs text-center">Test Close</span>
                                </button>
                            </div>

                            <div className="mt-4 flex items-center space-x-4">
                                <input
                                    type="text"
                                    placeholder="Custom AT Command..."
                                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-mono outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                    disabled={!selectedDevice || activeTest !== null}
                                />
                                <button
                                    disabled={!selectedDevice || activeTest !== null}
                                    className="px-6 py-3 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-black transition-all disabled:opacity-50 shadow-md flex items-center space-x-2 shrink-0"
                                >
                                    <Play size={16} />
                                    <span className="hidden sm:inline">Send Custom</span>
                                </button>
                            </div>
                        </div>

                        {/* Section C: Live Test Result Terminal */}
                        <div className="bg-gray-900 rounded-3xl border border-gray-800 p-6 shadow-xl relative overflow-hidden">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                    <span className="ml-2 text-xs font-mono text-gray-500">diagnostic_terminal</span>
                                </div>
                                {activeTest && (
                                    <span className="text-[10px] font-black bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded uppercase tracking-widest animate-pulse">Running</span>
                                )}
                            </div>

                            <div className="bg-black/50 rounded-2xl p-4 h-[200px] flex flex-col font-mono text-xs overflow-y-auto w-full">
                                {!selectedDevice ? (
                                    <div className="m-auto text-gray-600 flex flex-col items-center">
                                        <AlertTriangle size={32} className="mb-2 opacity-50" />
                                        Awaiting device selection...
                                    </div>
                                ) : activeTest ? (
                                    <div className="space-y-2 text-gray-300">
                                        <p className="text-green-400">{'>'} Initiating test sequence: {activeTest.toUpperCase()}</p>
                                        <p>{'>'} Preparing SMS payload...</p>
                                        <p>{'>'} Sending command via Gateway (CL1-GSM)...</p>
                                        <p className="text-yellow-400 animate-pulse">{'>'} Awaiting network delivery routing...</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2 text-gray-300">
                                        <p>{'>'} System ready.</p>
                                        <p>{'>'} Target: V-Gate Alpha (+971501234567)</p>
                                        <p className="text-gray-500">{'>'} Select an action above to begin diagnostic trace.</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Section D: Testing History */}
                        <div className="bg-white rounded-3xl border border-gray-100 p-6 card-shadow">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-2">
                                    <History size={18} className="text-gray-400" />
                                    <h3 className="text-lg font-bold text-gray-900">Recent Tests</h3>
                                </div>
                                <button className="text-xs font-bold text-primary hover:underline">View All</button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-gray-50/50">
                                            <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest rounded-l-xl">Time</th>
                                            <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                                            <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">Result</th>
                                            <th className="px-4 py-3 text-[10px] font-black text-gray-400 uppercase tracking-widest rounded-r-xl">Duration</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {mockHistory.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-4 py-3 text-xs font-bold text-gray-500">{item.time}</td>
                                                <td className="px-4 py-3 text-sm font-bold text-gray-900">{item.type}</td>
                                                <td className="px-4 py-3">
                                                    <span className={cn(
                                                        "px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                                                        item.result === 'Success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                                    )}>
                                                        {item.result}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 text-xs font-medium text-gray-500">{item.duration}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
