import React, { useState } from 'react'

import Sidebar from '@/Components/Admin/Sidebar';
import Header from '@/Components/Admin/Header';



export default function AdminLayout({ children }) {
    const [open, setOpen]=useState(false);
    return (
        <div className="min-h-screen flex bg-gray-100">

            {open&&(
                <div
                    className="fixed inset-0 bg-black/40 md:hidden"
                    onClick={() => setOpen(false)}
                />
            )}
            {/* 📌 SIDEBAR */}
            <Sidebar open={open} setOpen={setOpen} />

            {/* 📌 MAIN AREA */}
            <div className="flex-1 flex flex-col">

                {/* TOP BAR */}
                <Header setOpen={setOpen} />

                {/* CONTENT */}
                <main className="p-6 flex-1 overflow-y-auto">
                    {children}
                </main>

            </div>
        </div>
    );
}
