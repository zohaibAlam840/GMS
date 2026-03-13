'use client'

import React from 'react'
import Link from 'next/link'
import { Zap, Mail, Lock, ArrowRight, Github } from 'lucide-react'

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-bg-light flex items-center justify-center p-4 relative overflow-hidden">
            {/* Decorative Orbs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

            <div className="w-full max-w-md relative z-10">
                <div className="bg-white rounded-[40px] p-10 card-shadow border border-gray-100 flex flex-col items-center">
                    {/* Logo */}
                    <div className="mb-8 flex flex-col items-center">
                        <div className="w-16 h-16 bg-primary rounded-[22px] flex items-center justify-center text-white shadow-xl shadow-primary/30 mb-4 animate-in zoom-in duration-700">
                            <Zap size={32} fill="currentColor" />
                        </div>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tight">ValveControl</h1>
                        <p className="text-gray-400 text-sm mt-2 font-medium">Enterprise Utility Management</p>
                    </div>

                    <form className="w-full space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-4">
                            {/* Email Field */}
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="w-full pl-12 pr-6 py-4 bg-gray-50 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                />
                            </div>

                            {/* Password Field */}
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="w-full pl-12 pr-6 py-4 bg-gray-50 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
                                />
                            </div>

                            <div className="flex justify-end">
                                <button className="text-xs font-bold text-gray-400 hover:text-primary transition-colors">
                                    Forgot Password?
                                </button>
                            </div>
                        </div>

                        <Link
                            href="/"
                            className="w-full py-4 bg-primary text-white rounded-2xl text-sm font-bold shadow-xl shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center space-x-2 group"
                        >
                            <span>Sign In</span>
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <div className="relative py-2">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-100"></div>
                            </div>
                            <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest">
                                <span className="bg-white px-4 text-gray-300">Or continue with</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center space-x-2 py-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                                <div className="w-5 h-5 bg-gray-900 rounded-md flex items-center justify-center text-white">
                                    <Github size={12} />
                                </div>
                                <span className="text-xs font-bold text-gray-700">GitHub</span>
                            </button>
                            <button className="flex items-center justify-center space-x-2 py-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                                <div className="w-5 h-5 bg-blue-600 rounded-md flex items-center justify-center text-white font-black text-[10px]">
                                    G
                                </div>
                                <span className="text-xs font-bold text-gray-700">Google</span>
                            </button>
                        </div>
                    </form>
                </div>

                <p className="text-center mt-8 text-sm text-gray-400 font-medium">
                    Don't have an account? <button className="text-primary font-bold hover:underline">Request Access</button>
                </p>
            </div>
        </div>
    )
}
