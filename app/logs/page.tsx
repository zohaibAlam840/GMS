'use client'

import React, { useState } from 'react'
import DashboardLayout from '../components/DashboardLayout'
import {
    Search,
    Filter,
    Download,
    MessageSquare,
    ArrowUpRight,
    ArrowDownLeft,
    Calendar,
    CheckCircle2,
    XCircle,
    Clock
} from 'lucide-react'
import { cn } from '../lib/utils'

const tabs = ['Outgoing SMS', 'Incoming SMS', 'Gateway Events']

export default function LogsPage() {
    const [activeTab, setActiveTab] = useState('Outgoing SMS')

    const logs: Record<string, any[]> = {
        'Outgoing SMS': [
            { id: 1, time: '2024-03-13 12:05:22', device: 'V-Gate Alpha', phone: '+971 50 123 4567', message: '#OPEN#', status: 'Delivered' },
            { id: 2, time: '2024-03-13 11:50:10', device: 'Master Control', phone: '+971 50 987 6543', message: '#STATUS#', status: 'Sent' },
            { id: 3, time: '2024-03-13 10:30:45', device: 'Tower Guard', phone: '+971 50 777 8888', message: '#CLOSE#', status: 'Failed' },
        ],
        'Incoming SMS': [
            { id: 1, time: '2024-03-13 12:05:40', device: 'V-Gate Alpha', phone: '+971 50 123 4567', message: 'VALVE:OPEN, PWR:AC', parsed: 'Open' },
            { id: 2, time: '2024-03-13 10:45:12', device: 'Eco-Valve 3', phone: '+971 50 555 1234', message: 'ERROR:LOW_BAT', parsed: 'Alert' },
        ],
        'Gateway Events': [
            { id: 1, time: '2024-03-13 09:00:00', event: 'System Boot', desc: 'Gateway Controller V2.1 Started', status: 'Info' },
            { id: 2, time: '2024-03-13 09:05:00', event: 'Modem Ready', desc: 'SIM Registered with ETISALAT', status: 'Success' },
        ]
    }

    return (
        <DashboardLayout title="SMS & Gateway Logs">
            <div className="space-y-6">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Messages Sent</p>
                            <h3 className="text-2xl font-black text-gray-900">1,284</h3>
                        </div>
                        <div className="p-3 bg-green-50 rounded-2xl text-green-600">
                            <ArrowUpRight size={24} />
                        </div>
                    </div>
                    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Messages Received</p>
                            <h3 className="text-2xl font-black text-gray-900">1,152</h3>
                        </div>
                        <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
                            <ArrowDownLeft size={24} />
                        </div>
                    </div>
                    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Delivery Success Rate</p>
                            <h3 className="text-2xl font-black text-gray-900">98.4%</h3>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-2xl text-purple-600">
                            <CheckCircle2 size={24} />
                        </div>
                    </div>
                </div>

                {/* Filters & Tabs */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-50 pb-6">
                        <div className="flex bg-gray-50 p-1 rounded-2xl">
                            {tabs.map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={cn(
                                        "px-6 py-2 rounded-xl text-sm font-bold transition-all",
                                        activeTab === tab ? "bg-white text-primary shadow-sm" : "text-gray-400 hover:text-gray-600"
                                    )}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center space-x-3">
                            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-100 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all">
                                <Calendar size={18} className="text-gray-400" />
                                <span>Last 24 Hours</span>
                            </button>
                            <button className="p-2 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-all">
                                <Download size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/30">
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Timestamp</th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        {activeTab === 'Gateway Events' ? 'Event Type' : 'Device / Number'}
                                    </th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        {activeTab === 'Gateway Events' ? 'Description' : 'Message Content'}
                                    </th>
                                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status / Result</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {logs[activeTab].map((log) => (
                                    <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center text-xs font-bold text-gray-500">
                                                <Clock size={14} className="mr-2 text-gray-300" />
                                                {log.time.split(' ')[0]}
                                                <span className="ml-2 text-gray-900">{log.time.split(' ')[1]}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {activeTab === 'Gateway Events' ? (
                                                <span className="text-sm font-bold text-gray-900">{log.event}</span>
                                            ) : (
                                                <div>
                                                    <p className="text-sm font-bold text-gray-900">{log.device}</p>
                                                    <p className="text-[10px] text-gray-400 font-medium">{log.phone}</p>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-2">
                                                <div className="p-1.5 bg-gray-50 rounded-lg text-gray-400">
                                                    <MessageSquare size={12} />
                                                </div>
                                                <span className="text-sm font-medium text-gray-600 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100 italic">
                                                    {activeTab === 'Gateway Events' ? log.desc : log.message}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {activeTab === 'Outgoing SMS' && (
                                                <div className={cn(
                                                    "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                                    log.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                                        log.status === 'Sent' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                                                )}>
                                                    {log.status === 'Delivered' ? <CheckCircle2 size={10} className="mr-1" /> : <XCircle size={10} className="mr-1" />}
                                                    {log.status}
                                                </div>
                                            )}
                                            {activeTab === 'Incoming SMS' && (
                                                <div className="flex items-center space-x-2">
                                                    <span className="text-xs font-bold text-gray-900">{log.parsed}</span>
                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                </div>
                                            )}
                                            {activeTab === 'Gateway Events' && (
                                                <span className={cn(
                                                    "text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md",
                                                    log.status === 'Success' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'
                                                )}>
                                                    {log.status}
                                                </span>
                                            )}
                                        </td>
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
