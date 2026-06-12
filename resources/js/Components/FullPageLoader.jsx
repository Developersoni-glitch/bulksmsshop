export default function FullPageLoader() {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-cyan-50">

            <div className="flex flex-col items-center">

                {/* Loader Container */}
                <div className="relative flex items-center justify-center">

                    {/* Ping Effect */}
                    <div className="absolute h-32 w-32 rounded-full bg-cyan-100 opacity-40 animate-ping"></div>

                    {/* Rotating Ring */}
                    <div className="absolute h-28 w-28 rounded-full border-[4px] border-cyan-100 border-t-cyan-500 animate-spin"></div>

                    {/* Logo Box */}
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-xl">
                        <img
                            src="/assets/img/logo.png"
                            alt="Bulk SMS"
                            className="h-12 w-auto object-contain"
                        />
                    </div>

                </div>

                {/* Text */}
                <h3 className="mt-8 text-lg font-semibold text-slate-800">
                    Bulk SMS Shop
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                    Loading your experience...
                </p>

                {/* Animated Dots */}
                <div className="mt-4 flex gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-500 animate-bounce"></span>
                    <span
                        className="h-2 w-2 rounded-full bg-cyan-500 animate-bounce"
                        style={{ animationDelay: "0.15s" }}
                    ></span>
                    <span
                        className="h-2 w-2 rounded-full bg-cyan-500 animate-bounce"
                        style={{ animationDelay: "0.3s" }}
                    ></span>
                </div>

            </div>

        </div>
    );
}