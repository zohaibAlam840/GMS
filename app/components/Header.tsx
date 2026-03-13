'use client'

import React from 'react'
import { Search, Bell, User, ChevronDown, Plus } from 'lucide-react'

export default function Header({ title = 'Dashboard' }: { title?: string }) {
    return (
        <header className="h-16 flex items-center justify-between px-6 bg-white/50 backdrop-blur-md sticky top-0 z-30">
            <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold text-gray-900 hidden sm:block">{title}</h1>
            </div>

            <div className="flex items-center space-x-4 flex-1 justify-end">
                {/* Search Bar */}
                <div className="relative max-w-md w-full hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search properties, devices..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-100/50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-1 text-[10px] font-mono text-gray-400 border border-gray-200 px-1.5 py-0.5 rounded-md bg-white">
                        <span>⌘</span>
                        <span>K</span>
                    </div>
                </div>

                {/* Quick Action */}
                <button className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95">
                    <Plus size={18} />
                    <span className="hidden lg:block">Add New</span>
                </button>

                {/* Notifications */}
                <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl relative transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                {/* Profile */}
                <div className="flex items-center space-x-3 pl-4 border-l border-gray-100 cursor-pointer group">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors">Totok Michael</p>
                        <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Administrator</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Totok"
                            alt="Avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-900 transition-colors" />
                </div>
            </div>
        </header>
    )
}
