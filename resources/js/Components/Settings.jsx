import { useState } from "react";
import { FaCog, FaTimes } from "react-icons/fa";

export default function ThemeSettings() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* SETTINGS BUTTON */}
            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition z-40"
            >
                <FaCog />
            </button>

            {/* OVERLAY */}
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/40 z-[1080]"
                />
            )}

            {/* SIDEBAR */}
            <div
                className={`fixed top-0 right-0 h-full w-80 bg-white dark:bg-surface-900 shadow-2xl z-[1090] transform transition-transform duration-300 ${
                    open ? "translate-x-0" : "translate-x-full"
                }`}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between p-4 border-b">
                    <h2 className="font-semibold text-lg">Theme Settings</h2>

                    <button
                        onClick={() => setOpen(false)}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* CONTENT */}
                <div className="p-4 space-y-6 h-[calc(100%-130px)] overflow-y-auto">

                    {/* Theme Mode */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3">Theme Mode</h3>

                        <div className="grid grid-cols-2 gap-3">
                            <button className="p-2 border rounded">Light</button>
                            <button className="p-2 border rounded">Dark</button>
                        </div>
                    </div>

                    {/* Colors */}
                    <div>
                        <h3 className="text-sm font-semibold mb-3">Theme Colors</h3>

                        <div className="flex gap-2">
                            <div className="w-6 h-6 rounded-full bg-blue-500"></div>
                            <div className="w-6 h-6 rounded-full bg-purple-500"></div>
                            <div className="w-6 h-6 rounded-full bg-green-500"></div>
                            <div className="w-6 h-6 rounded-full bg-orange-500"></div>
                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
                    <button className="w-full bg-red-500 text-white py-2 rounded">
                        Reset
                    </button>
                </div>
            </div>
        </>
    );
}