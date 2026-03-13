'use client'

import React from 'react'
import { Modal, SlideOver } from './Modal'
import { Search, Cpu, CheckCircle2, AlertTriangle } from 'lucide-react'
import { cn } from '../lib/utils'

interface Props {
    isOpen: boolean
    onClose: () => void
}

export function AddUnitModal({ isOpen, onClose }: Props) {
    return (
        <SlideOver
            isOpen={isOpen}
            onClose={onClose}
            title="Add New Unit"
            footer={
                <div className="flex justify-end gap-3 w-full">
                    <button onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">Cancel</button>
                    <button className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">Save Unit</button>
                </div>
            }
        >
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Select Property</label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-gray-900 appearance-none">
                        <option>Crystal Heights</option>
                        <option>Azure Sands</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Unit Number</label>
                        <input type="text" placeholder="e.g. 402" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-mono outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Floor / Block</label>
                        <input type="text" placeholder="Floor 4" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                    </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-gray-50">
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Tenant Information</h4>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tenant Name</label>
                        <input type="text" placeholder="Alex Morgan" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tenant Contact (Phone)</label>
                        <input type="tel" placeholder="+971 50 XXXXXXX" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400" />
                    </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-gray-50">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Internal Notes</label>
                    <textarea rows={3} placeholder="Move-in date, special instructions..." className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-900 placeholder:text-gray-400 resize-none" />
                </div>
            </div>
        </SlideOver>
    )
}

export function AssignDeviceModal({ isOpen, onClose }: Props) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Assign Hardware Device"
            maxWidth="xl"
        >
            <div className="space-y-6">
                {/* Context Banner */}
                <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest">Targeting Unit</p>
                        <h4 className="text-lg font-bold text-gray-900">Unit 402 <span className="text-gray-400 font-medium text-sm ml-2">Crystal Heights</span></h4>
                    </div>
                </div>

                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search available devices by SN or phone number..."
                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-100 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-gray-900 placeholder:font-medium"
                    />
                </div>

                <div className="space-y-3">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Available Fleet (Unassigned)</h4>

                    {[1, 2, 3].map((dev) => (
                        <div key={dev} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 hover:border-primary/30 transition-all cursor-pointer group bg-white hover:shadow-md">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                                    <Cpu size={20} />
                                </div>
                                <div>
                                    <h5 className="text-sm font-bold text-gray-900">V-Gate Alpha ({dev})</h5>
                                    <div className="flex items-center space-x-2 text-[10px] font-bold mt-1">
                                        <span className="text-blue-500 bg-blue-50 px-2 py-0.5 rounded uppercase">RTU5024</span>
                                        <span className="text-gray-400 font-mono">SN-88219{dev}</span>
                                        <span className="text-green-500 font-sans">• Online</span>
                                    </div>
                                </div>
                            </div>
                            <button className="px-4 py-2 bg-gray-900 text-white rounded-xl text-xs font-bold group-hover:bg-primary transition-colors">
                                Assign
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </Modal>
    )
}
