import React, { useState } from 'react'

import Sidebar from '@/Components/Admin/Sidebar';
import Header from '@/Components/Admin/Header';



export default function AdminLayout({ children }) {
    const [open, setOpen]=useState(false);
    return (
         <div className="h-screen flex bg-gray-100 overflow-hidden">

            {open && (
                <div
                    className="fixed inset-0 bg-black/40 md:hidden z-40"
                    onClick={() => setOpen(false)}
                />
            )}

            <Sidebar open={open} setOpen={setOpen} />

            <div className="flex-1 flex flex-col overflow-hidden">
                <Header setOpen={setOpen} />

                <main className="flex-1 overflow-y-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
