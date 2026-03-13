import React from 'react'
import { LucideIcon, ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react'
import { cn } from '../lib/utils'

interface StatCardProps {
    title: string
    value: string | number
    icon: LucideIcon
    change?: string
    trend?: 'up' | 'down'
    color?: string
    variant?: 'solid' | 'outline'
}

export function StatCard({
    title,
    value,
    icon: Icon,
    change,
    trend,
    color = 'bg-primary',
    variant = 'outline'
}: StatCardProps) {
    const isPositive = trend === 'up'

    if (variant === 'solid') {
        return (
            <div className={cn("p-6 rounded-3xl text-white shadow-xl relative overflow-hidden group transition-all duration-300 hover:scale-[1.02]", color)}>
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
                            <Icon size={20} />
                        </div>
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center transform group-hover:rotate-45 transition-transform">
                            <ArrowUpRight size={16} />
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-medium opacity-80 mb-1">{title}</p>
                        <h3 className="text-3xl font-bold">{value}</h3>
                        {change && (
                            <div className="flex items-center mt-2 space-x-1">
                                <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center">
                                    <ArrowUpRight size={10} />
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider">{change} Increase from last month</span>
                            </div>
                        )}
                    </div>
                </div>
                <div className="absolute -right-4 -bottom-4 opacity-10">
                    <Icon size={120} />
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 rounded-3xl bg-white border border-gray-100 card-shadow card-hover group">
            <div className="flex items-center justify-between mb-4">
                <div className={cn("p-2 rounded-xl bg-gray-50")}>
                    <Icon size={20} className={color.replace('bg-', 'text-')} />
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center transform group-hover:rotate-45 transition-transform">
                    <ArrowUpRight size={16} className="text-gray-400" />
                </div>
            </div>
            <div>
                <p className="text-sm font-medium text-gray-400 mb-1">{title}</p>
                <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
                {change && (
                    <p className={cn(
                        "text-xs font-bold mt-2",
                        isPositive ? "text-green-500" : "text-gray-400"
                    )}>
                        {isPositive ? '+' : ''}{change}
                    </p>
                )}
            </div>
        </div>
    )
}

export function RecentActivityCard() {
    const activities = [
        { id: 1, type: 'valve', text: 'Valve Opened', sub: 'Unit 402, Building A', time: '2m ago', status: 'success' },
        { id: 2, type: 'alert', text: 'Low Signal', sub: 'Device #8291', time: '15m ago', status: 'warning' },
        { id: 3, type: 'command', text: 'Command Failed', sub: 'Check Status to Unit 105', time: '1h ago', status: 'failed' },
        { id: 4, type: 'user', text: 'Login Detected', sub: 'Technician Sam at 12:04', time: '3h ago', status: 'info' },
    ]

    return (
        <div className="p-6 rounded-3xl bg-white border border-gray-100 card-shadow">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
                <button className="text-gray-400 hover:text-gray-900 transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>
            <div className="space-y-6">
                {activities.map((act) => (
                    <div key={act.id} className="flex items-start space-x-4">
                        <div className={cn(
                            "w-2 h-2 rounded-full mt-2 shrink-0",
                            act.status === 'success' ? 'bg-green-500' :
                                act.status === 'warning' ? 'bg-yellow-500' :
                                    act.status === 'failed' ? 'bg-red-500' : 'bg-blue-500'
                        )} />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-gray-900 truncate">{act.text}</p>
                            <p className="text-xs text-gray-500 truncate">{act.sub}</p>
                        </div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{act.time}</span>
                    </div>
                ))}
            </div>
            <button className="w-full mt-6 py-3 text-xs font-bold text-gray-500 hover:text-primary transition-colors border-t border-gray-50">
                View All Activity
            </button>
        </div>
    )
}
