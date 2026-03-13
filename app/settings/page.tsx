'use client'

import React from 'react'
import DashboardLayout from '../components/DashboardLayout'
import {
    Settings as SettingsIcon,
    Bell,
    Shield,
    Globe,
    Smartphone,
    Database,
    Monitor,
    Save,
    ChevronRight
} from 'lucide-react'
import { cn } from '../lib/utils'

const sections = [
    { id: 'general', label: 'General Settings', icon: Globe, desc: 'Global system configuration and localization.' },
    { id: 'devices', label: 'Device Defaults', icon: Smartphone, desc: 'Default protocols and timeout settings.' },
    { id: 'notifications', label: 'Notifications', icon: Bell, desc: 'Alert triggers and recipient management.' },
    { id: 'security', label: 'Security & Access', icon: Shield, desc: 'User roles, API keys, and audit logs.' },
    { id: 'ui', label: 'Interface Prefs', icon: Monitor, desc: 'Theme, display density, and charts configuration.' },
]

export default function SettingsPage() {
    return (
        <DashboardLayout title="System Settings">
            <div className="max-w-5xl space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar Navigation for settings maybe? No, let's do cards */}
                    {sections.map((sec) => (
                        <div key={sec.id} className="bg-white rounded-3xl border border-gray-100 p-6 card-shadow card-hover cursor-pointer group">
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <sec.icon size={24} />
                                </div>
                                <ChevronRight size={18} className="text-gray-300 group-hover:text-primary transition-all" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{sec.label}</h3>
                            <p className="text-xs text-gray-400 font-medium leading-relaxed">{sec.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
                    <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-50">
                        <h3 className="text-xl font-bold text-gray-900">General Configuration</h3>
                        <button className="flex items-center space-x-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
                            <Save size={18} />
                            <span>Save Changes</span>
                        </button>
                    </div>

                    <div className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">System Name</label>
                                <input
                                    type="text"
                                    defaultValue="ValveControl UAE Enterprise"
                                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Master Gateway Number</label>
                                <input
                                    type="text"
                                    defaultValue="+971 4 000 0000"
                                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                                />
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-gray-50">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-gray-900">Auto-Polling</p>
                                    <p className="text-xs text-gray-400 font-medium">Automatically request status from all devices every 6 hours.</p>
                                </div>
                                <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-gray-900">SMS Alerts</p>
                                    <p className="text-xs text-gray-400 font-medium">Send SMS notifications for critical device failures.</p>
                                </div>
                                <div className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
