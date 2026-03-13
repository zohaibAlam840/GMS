'use client'

import React from 'react'
import { Modal } from './Modal'
import { AlertOctagon, Check, MessageSquare, ShieldAlert } from 'lucide-react'
import { cn } from '../lib/utils'

interface ConfirmProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
    title: string
    message: string
    actionLabel?: string
    variant?: 'danger' | 'warning' | 'info'
}

export function ConfirmActionModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    actionLabel = 'Confirm',
    variant = 'warning'
}: ConfirmProps) {

    const vStyles = {
        danger: { bg: 'bg-red-500', text: 'text-white', iconbg: 'bg-red-100/50', icon: 'text-red-500' },
        warning: { bg: 'bg-orange-500', text: 'text-white', iconbg: 'bg-orange-100/50', icon: 'text-orange-500' },
        info: { bg: 'bg-primary', text: 'text-white', iconbg: 'bg-primary/10', icon: 'text-primary' }
    }[variant]

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="md">
            <div className="flex flex-col items-center justify-center text-center p-6 pb-2">
                <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mb-6", vStyles.iconbg)}>
                    {variant === 'danger' ? <AlertOctagon size={32} className={vStyles.icon} /> : <ShieldAlert size={32} className={vStyles.icon} />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm font-medium text-gray-500">{message}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-50">
                <button
                    onClick={onClose}
                    className="px-5 py-3 rounded-xl font-bold text-sm bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={() => {
                        onConfirm()
                        onClose()
                    }}
                    className={cn("px-5 py-3 rounded-xl font-bold text-sm shadow-md transition-transform hover:scale-105 active:scale-95", vStyles.bg, vStyles.text)}
                >
                    {actionLabel}
                </button>
            </div>
        </Modal>
    )
}

interface LogViewProps {
    isOpen: boolean
    onClose: () => void
    log: any
}

export function LogDetailsModal({ isOpen, onClose, log }: LogViewProps) {
    if (!log) return null

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Log Entry Details" maxWidth="lg">
            <div className="space-y-6">
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                        <MessageSquare size={24} className="text-gray-400" />
                    </div>
                    <div>
                        <span className="text-[10px] font-black uppercase text-primary tracking-widest">{log.type || 'System Event'}</span>
                        <p className="text-lg font-bold text-gray-900">SMS Command Delivered</p>
                        <p className="text-xs font-medium text-gray-500 mt-1">{log.time || 'Oct 24, 2024 - 10:45:12 AM'}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl border border-gray-50 text-sm">
                        <div>
                            <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Target Module</h5>
                            <p className="font-bold text-gray-900">V-Gate Alpha</p>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Target Phone</h5>
                            <p className="font-mono font-bold text-gray-900">+971 50 XXXXX55</p>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Triggered By</h5>
                            <p className="font-bold text-gray-900">System Auto-Poll</p>
                        </div>
                        <div>
                            <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Result State</h5>
                            <div className="flex items-center space-x-1.5 mt-0.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                <span className="font-bold text-green-600">Delivered</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 p-4 rounded-2xl bg-gray-900 text-white shadow-xl">
                        <h5 className="flex items-center text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">
                            <div className="w-2 h-2 rounded-full bg-red-500 mr-2" />
                            Raw Payload
                        </h5>
                        <pre className="font-mono text-sm leading-relaxed text-blue-300 bg-black/50 p-3 rounded-xl overflow-x-auto whitespace-pre-wrap word-break">
                            {log.payload || 'AT+CMGS="+97150123455"\r\n#STATUS#\x1A'}
                        </pre>
                    </div>
                </div>
            </div>
        </Modal>
    )
}
