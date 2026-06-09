import Sidebar from '@/Components/Admin/Sidebar';
import Header from '@/Components/Admin/Header';


export default function AdminLayout({ children }) {
    return (
        <div className="min-h-screen flex bg-gray-100">

            {/* 📌 SIDEBAR */}
             <Sidebar/>

            {/* 📌 MAIN AREA */}
            <div className="flex-1 flex flex-col">

                {/* TOP BAR */}
                 <Header/>

                {/* CONTENT */}
                <main className="p-6 flex-1 overflow-y-auto">
                    {children}
                </main>

            </div>
        </div>
    );
}
