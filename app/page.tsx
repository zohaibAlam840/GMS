'use client'

import React from 'react'
import DashboardLayout from './components/DashboardLayout'
import { StatCard, RecentActivityCard } from './components/ui-components'
import {
  Building2,
  DoorOpen,
  Cpu,
  Wifi,
  WifiOff,
  Zap,
  ZapOff,
  Clock,
  ArrowRight,
  Plus
} from 'lucide-react'
import { cn } from './lib/utils'

export default function Dashboard() {
  return (
    <DashboardLayout title="Dashboard Overview">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Welcome back, Michael!</h2>
            <p className="text-gray-500 text-sm">Monitor and control your property valves in real-time.</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-sm font-bold shadow-sm hover:bg-gray-50 transition-all">
              Export Data
            </button>
            <button className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center space-x-2">
              <Plus size={18} />
              <span>Add Property</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Properties"
            value="24"
            icon={Building2}
            change="5%"
            trend="up"
            variant="solid"
            color="bg-primary"
          />
          <StatCard
            title="Total Units"
            value="120"
            icon={DoorOpen}
            change="12%"
            trend="up"
          />
          <StatCard
            title="Active Devices"
            value="112"
            icon={Cpu}
            change="8%"
            trend="up"
          />
          <StatCard
            title="Offline Devices"
            value="8"
            icon={WifiOff}
            change="2%"
            trend="down"
            color="bg-red-500"
          />
        </div>

        {/* Status Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-center space-x-3">
            <div className="p-2 bg-green-500 rounded-xl text-white">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest">Open Valves</p>
              <p className="text-lg font-black text-green-900">84</p>
            </div>
          </div>
          <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-center space-x-3">
            <div className="p-2 bg-red-500 rounded-xl text-white">
              <ZapOff size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Closed Valves</p>
              <p className="text-lg font-black text-red-900">36</p>
            </div>
          </div>
          <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-center space-x-3">
            <div className="p-2 bg-orange-500 rounded-xl text-white">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">Pending Cmds</p>
              <p className="text-lg font-black text-orange-900">4</p>
            </div>
          </div>
          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center space-x-3">
            <div className="p-2 bg-gray-500 rounded-xl text-white">
              <Wifi size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Last Sync</p>
              <p className="text-lg font-black text-gray-900">2m ago</p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Placeholder (Project Analytics in inspiration) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-3xl bg-white border border-gray-100 card-shadow h-[400px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Operational Health</h3>
                  <p className="text-xs text-gray-400">Device uptime and valve responsiveness</p>
                </div>
                <select className="text-xs font-bold bg-gray-50 border-none rounded-lg px-3 py-1 outline-none">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                </select>
              </div>
              <div className="flex-1 flex items-end justify-between px-4 pb-4">
                {[65, 45, 75, 90, 85, 60, 70].map((h, i) => (
                  <div key={i} className="flex flex-col items-center space-y-4 group">
                    <div
                      className="w-12 rounded-2xl transition-all duration-500 bg-gray-100 group-hover:bg-primary/20 relative"
                      style={{ height: `${h}%` }}
                    >
                      <div
                        className="absolute bottom-0 w-full rounded-2xl bg-primary/10 group-hover:bg-primary transition-all overflow-hidden"
                        style={{ height: `${Math.max(0, h - 20)}%` }}
                      >
                        {i === 3 && (
                          <div className="absolute top-2 w-full text-center text-[10px] font-bold text-primary">90%</div>
                        )}
                      </div>
                    </div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                      {['S', 'M', 'T', 'W', 'T', 'F', 'S'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="p-6 rounded-3xl bg-white border border-gray-100 card-shadow">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Quick Diagnostics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Check Signal', color: 'bg-blue-50 text-blue-600' },
                  { label: 'Reset Gate', color: 'bg-purple-50 text-purple-600' },
                  { label: 'View Logs', color: 'bg-green-50 text-green-600' },
                  { label: 'Run Update', color: 'bg-orange-50 text-orange-600' },
                ].map((act, i) => (
                  <button key={i} className={cn("p-4 rounded-2xl text-xs font-bold transition-all active:scale-95 text-center", act.color)}>
                    {act.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            <RecentActivityCard />

            <div className="p-6 rounded-3xl bg-gray-900 text-white shadow-xl relative overflow-hidden h-[200px] flex flex-col justify-between">
              <div className="relative z-10">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">System Status</p>
                <h4 className="text-xl font-bold mb-2">Gateway Online</h4>
                <p className="text-sm text-gray-400">Total SMS sent today: <span className="text-white font-bold">142</span></p>
              </div>
              <div className="relative z-10 flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-xs font-medium text-gray-300">Modem CL1-GSM Active</span>
              </div>
              <div className="absolute -right-8 -top-8 opacity-20">
                <Wifi size={160} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
