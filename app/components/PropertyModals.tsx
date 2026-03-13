'use client'

import React from 'react'
import { Modal, SlideOver } from './Modal'

interface Props {
    isOpen: boolean
    onClose: () => void
}

export function AddPropertyModal({ isOpen, onClose }: Props) {
    return (
        <SlideOver
            isOpen={isOpen}
            onClose={onClose}
            title="Add New Property"
            footer={
                <div className="flex justify-end gap-3 w-full">
                    <button onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">Cancel</button>
                    <button className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">Save Property</button>
                </div>
            }
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Property Name</label>
                    <input type="text" placeholder="e.g. Crystal Heights" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-gray-900 placeholder:font-medium placeholder:text-gray-400" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Property Code</label>
                        <input type="text" placeholder="CH-001" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-mono outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</label>
                        <select className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 appearance-none font-bold">
                            <option>Residential</option>
                            <option>Commercial</option>
                            <option>Mixed Use</option>
                        </select>
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Address Line 1</label>
                    <input type="text" placeholder="123 Skyline Dr" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">City</label>
                        <input type="text" placeholder="Dubai" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Region / Area</label>
                        <input type="text" placeholder="Marina District" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                    </div>
                </div>
                <div className="space-y-2 pt-4 border-t border-gray-50">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Internal Notes</label>
                    <textarea rows={4} placeholder="Manager: T. Michael..." className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400 resize-none" />
                </div>
            </div>
        </SlideOver>
    )
}
