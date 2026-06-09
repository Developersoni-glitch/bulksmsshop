import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';


export default function GuestLayout({ children }) {
    return (

        <div className="min-h-screen bg-gray-50 relative flex items-center justify-center px-4 overflow-hidden ">
            <Link
    href="/"
    className="absolute top-6 left-6 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-white/80 backdrop-blur-md shadow-md hover:shadow-lg hover:scale-105 transition-all"
>
    <ArrowLeft className="w-5 h-5 text-gray-700" />
</Link>
                <div className="absolute inset-0">
                    <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-20"></div>
                    <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-400 rounded-full blur-3xl opacity-20"></div>
                    <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-cyan-300 rounded-full blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
                </div>
            {/* Center Card */}
            <div className="w-full max-w-md z-10">

                <main className="relative  rounded-3xl  p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
