'use client'

import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

export default function DashboardLayout({
    children,
    title
}: {
    children: React.ReactNode,
    title?: string
}) {
    return (
        <div className="flex min-h-screen bg-bg-light">
            <Sidebar />
            <div className="flex-1 lg:ml-64 flex flex-col min-w-0 transition-all duration-300">
                <Header title={title} />
                <main className="flex-1 p-4 md:p-6 lg:p-8 animate-in fade-in duration-500">
                    {children}
                </main>
            </div>
        </div>
    )
}
