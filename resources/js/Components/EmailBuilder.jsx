import { motion } from "framer-motion";
import { useState } from "react";

export default function EmailBuilder() {
    const [subject, setSubject] = useState("Flash Sale");
    const [deviceView, setDeviceView] = useState("desktop");
    const [content, setContent] = useState(`<div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
        <h1 style="color: white; font-size: 36px; font-weight: 900; margin-bottom: 20px; text-align: center;">50% OFF EVERYTHING!</h1>
        <p style="color: rgba(255,255,255,0.9); font-size: 18px; text-align: center; margin-bottom: 40px;">Today Only - Limited Time!</p>
        <div style="text-align: center;">
            <a href="#" style="background: white; color: #333; padding: 18px 40px; border-radius: 50px; font-weight: 800; font-size: 18px; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,0.3); display: inline-block; transition: all 0.3s;">SHOP NOW →</a>
        </div>
    </div>`);

    // basic sanitize
    const safeHTML = (html) => html.replace(/<script.*?>.*?<\/script>/gi, '');

    return (
        <section className="py-28 bg-gradient-to-br from-indigo-50 via-white to-purple-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-24">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-8 py-4 rounded-3xl font-bold shadow-2xl mb-8 mx-auto"
                    >
                        <i className="fas fa-sparkles text-xl animate-spin-slow"></i>
                        <span className="text-lg">Drag & Drop Builder</span>
                    </motion.div>
                    <h2 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 bg-clip-text text-transparent drop-shadow-2xl">
                        Build Emails <span className="bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">Visually</span>
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
                        No coding required. Real-time preview across devices. AI-powered suggestions. Export ready HTML.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-start relative">
                    {/* Enhanced Controls Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className="space-y-8 lg:max-w-lg"
                        style={{ perspective: '1000px' }}
                    >
                        {/* Main Editor Card */}
                        <motion.div 
                            initial={{ rotateY: 10, opacity: 0 }}
                            whileInView={{ rotateY: 0, opacity: 1 }}
                            whileHover={{ rotateY: -5, y: -10 }}
                            transition={{ type: "spring", stiffness: 300 }}
                            className="group relative bg-white/70 backdrop-blur-xl p-10 rounded-4xl shadow-2xl border border-white/40 hover:border-emerald-200/50 hover:shadow-emerald-500/20 ring-2 ring-white/30 hover:ring-emerald-300/50 transition-all duration-700"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/20">
                                <h3 className="text-2xl font-black text-gray-900 flex items-center gap-3">
                                    <i className="fas fa-edit text-emerald-500 text-2xl"></i>
                                    Email Editor
                                </h3>
                                <div className="flex items-center gap-2 text-sm">
                                    <button onClick={() => setDeviceView('desktop')} className={`px-4 py-2 rounded-2xl font-bold transition-all ${deviceView === 'desktop' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-white/50 hover:bg-white text-gray-700'}`}>
                                        <i className="fas fa-desktop mr-1"></i>Desktop
                                    </button>
                                    <button onClick={() => setDeviceView('mobile')} className={`px-4 py-2 rounded-2xl font-bold transition-all ${deviceView === 'mobile' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-white/50 hover:bg-white text-gray-700'}`}>
                                        <i className="fas fa-mobile-alt mr-1"></i>Mobile
                                    </button>
                                </div>
                            </div>

                            {/* Subject Line */}
                            <div className="mb-10">
                                <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-wide">Subject Line</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="w-full pl-12 pr-6 py-5 text-xl font-bold border-2 bg-white/50 border-gray-200 rounded-3xl focus:border-emerald-400 focus:ring-4 focus:ring-emerald-200/50 transition-all duration-500 placeholder-gray-400 shadow-inner hover:shadow-md"
                                        placeholder="Enter compelling subject line..."
                                    />
                                    <i className="fas fa-envelope absolute left-5 top-1/2 -translate-y-1/2 text-emerald-400"></i>
                                </div>
                            </div>

                            {/* Enhanced Template Library */}
                            <div>
                                <h4 className="font-black text-lg mb-6 flex items-center gap-3 text-gray-800">
                                    <i className="fas fa-th-large text-purple-500"></i>AI Templates (12+)
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        {
                                            name: 'Flash Sale',
                                            icon: '🔥',
                                            gradient: 'from-orange-500 to-red-500',
                                            content: `<div style="font-family: system-ui, -apple-system, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                                            <h1 style="color: white; font-size: 36px; font-weight: 900; margin-bottom: 20px; text-align: center;">50% OFF EVERYTHING!</h1>
                                            <p style="color: rgba(255,255,255,0.9); font-size: 18px; text-align: center; margin-bottom: 40px;">Today Only - Limited Time!</p>
                                            <div style="text-align: center;">
                                                <a href="#" style="background: white; color: #333; padding: 18px 40px; border-radius: 50px; font-weight: 800; font-size: 18px; text-decoration: none; box-shadow: 0 10px 30px rgba(0,0,0,0.3); display: inline-block; transition: all 0.3s;">SHOP NOW →</a>
                                            </div>
                                        </div>`
                                        },
                                        {
                                            name: 'Welcome',
                                            icon: '👋',
                                            gradient: 'from-blue-500 to-emerald-500',
                                            content: `<div style="max-width: 600px; margin: 0 auto; font-family: system-ui;">
                                            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 60px 30px; text-align: center; border-radius: 24px; margin: 40px 20px;">
                                                <h1 style="color: white; font-size: 40px; font-weight: 900; margin-bottom: 20px;">Welcome <strong style="background: linear-gradient(45deg, #fff, #f0f0f0); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">{{firstName}}!</strong></h1>
                                                <p style="color: rgba(255,255,255,0.95); font-size: 20px; margin-bottom: 40px;">You're all set! Let's create amazing campaigns together.</p>
                                                <img src="/assets/img/email.png" style="width: 280px; height: 160px; object-fit: cover; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); margin-bottom: 30px;" />
                                                <a href="#" style="background: white; color: #333; padding: 16px 36px; border-radius: 50px; font-weight: 800; font-size: 16px; text-decoration: none; box-shadow: 0 8px 25px rgba(0,0,0,0.2); display: inline-block;">Create First Campaign</a>
                                            </div>
                                        </div>`
                                        },
                                        {
                                            name: 'Newsletter',
                                            icon: '📢',
                                            gradient: 'from-purple-500 to-pink-500',
                                            content: `<div style="max-width: 600px; margin: 0 auto; font-family: system-ui;">
                                            <div style="padding: 40px 30px; background: white; border-radius: 24px; box-shadow: 0 20px 60px rgba(0,0,0,0.1);">
                                                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 20px; margin-bottom: 30px; text-align: center;">
                                                    <h2 style="color: white; font-size: 28px; font-weight: 800; margin: 0;">Weekly Digest</h2>
                                                </div>
                                                <div style="margin-bottom: 30px;">
                                                    <h3 style="font-size: 22px; font-weight: 800; color: #1f2937; margin-bottom: 12px;">Campaign #3 Crushed Targets 📈</h3>
                                                    <p style="color: #6b7280; line-height: 1.7; font-size: 16px;">Your latest campaign achieved 52% open rate and generated $18K revenue!</p>
                                                </div>
                                                <div style="text-align: center;">
                                                    <a href="#" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 16px 32px; border-radius: 50px; font-weight: 800; font-size: 16px; text-decoration: none; box-shadow: 0 10px 30px rgba(102,126,234,0.4);">View Full Report</a>
                                                </div>
                                            </div>
                                        </div>`
                                        },
                                        {
                                            name: 'Abandoned Cart',
                                            icon: '🛒',
                                            gradient: 'from-yellow-500 to-orange-500',
                                            content: `<div style="max-width: 600px; margin: 0 auto; font-family: system-ui;">
                                            <div style="padding: 40px 30px; background: linear-gradient(135deg, #ffeaa7 0%, #fab1a0 100%); border-radius: 24px; text-align: center; box-shadow: 0 20px 60px rgba(255,193,7,0.3);">
                                                <div style="font-size: 48px; margin-bottom: 20px;">🛒</div>
                                                <h1 style="font-size: 32px; font-weight: 900; color: #2d3436; margin-bottom: 12px;">Forgot Something?</h1>
                                                <p style="font-size: 18px; color: #636e72; margin-bottom: 30px; line-height: 1.6;">Your items are waiting! Complete your purchase within 24 hours for bonus discount.</p>
                                                <a href="#" style="background: #2d3436; color: white; padding: 18px 40px; border-radius: 50px; font-weight: 800; font-size: 16px; text-decoration: none; box-shadow: 0 10px 30px rgba(45,52,54,0.4); display: inline-block; margin-bottom: 20px;">Complete Order (15% OFF)</a>
                                                <p style="font-size: 14px; color: #b2bec3;">Order #{{orderId}} • Expires in 24h</p>
                                            </div>
                                        </div>`
                                        },
                                        {
                                            name: 'Product Launch',
                                            icon: '🚀',
                                            gradient: 'from-emerald-500 to-teal-500',
                                            content: `<div style="max-width: 600px; margin: 0 auto; font-family: system-ui;">
                                            <div style="background: linear-gradient(135deg, #00b894 0%, #00cec9 100%); padding: 60px 40px; border-radius: 28px; text-align: center; color: white; box-shadow: 0 30px 80px rgba(0,184,148,0.4);">
                                                <div style="font-size: 64px; margin-bottom: 24px; animation: bounce 2s infinite;">🚀</div>
                                                <h1 style="font-size: 36px; font-weight: 900; margin-bottom: 16px;">{{productName}} is LIVE!</h1>
                                                <p style="font-size: 20px; opacity: 0.95; margin-bottom: 40px; line-height: 1.6;">Thousands waiting. First 100 customers get exclusive bonus.</p>
                                                <a href="#" style="background: rgba(255,255,255,0.95); color: #2d3436; padding: 20px 48px; border-radius: 60px; font-weight: 900; font-size: 18px; text-decoration: none; box-shadow: 0 15px 40px rgba(0,0,0,0.3); display: inline-block; backdrop-filter: blur(20px);">GET YOURS NOW</a>
                                            </div>
                                        </div>`
                                        },
                                        {
                                            name: 'Re-Engage',
                                            icon: '💔',
                                            gradient: 'from-pink-500 to-rose-500',
                                            content: `<div style="max-width: 600px; margin: 0 auto; font-family: system-ui;">
                                            <div style="padding: 50px 30px; background: white; border-radius: 24px; box-shadow: 0 25px 70px rgba(0,0,0,0.15); text-align: center; position: relative; overflow: hidden;">
                                                <div style="position: absolute; top: -50px; right: -50px; width: 100px; height: 100px; background: linear-gradient(135deg, #fd79a8 0%, #e84393 100%); border-radius: 50%; opacity: 0.1;"></div>
                                                <div style="font-size: 56px; margin-bottom: 24px;">💔</div>
                                                <h1 style="font-size: 32px; font-weight: 900; color: #2d3436; margin-bottom: 12px;">We Miss You!</h1>
                                                <p style="font-size: 18px; color: #636e72; margin-bottom: 32px; line-height: 1.6;">Come back and get 25% off your next order. We've saved your favorites.</p>
                                                <a href="#" style="background: linear-gradient(135deg, #fd79a8 0%, #e84393 100%); color: white; padding: 18px 42px; border-radius: 50px; font-weight: 800; font-size: 16px; text-decoration: none; box-shadow: 0 12px 35px rgba(253,121,168,0.4);">Come Back (25% OFF)</a>
                                            </div>
                                        </div>`
                                        }
                                    ].map((tmpl, idx) => (
                                        <motion.button
                                            key={idx}
                                            whileHover={{ scale: 1.08, y: -4 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => {
                                                setSubject(tmpl.name);
                                                setContent(tmpl.content);
                                            }}
                                            className={`group relative overflow-hidden p-6 rounded-3xl font-bold text-sm transition-all duration-500 shadow-xl hover:shadow-2xl h-32 flex flex-col items-center justify-center text-white ${tmpl.gradient} hover:${tmpl.gradient.slice(6)}/110 hover:shadow-[0_25px_50px_rgba(var(--color-orange-500)/0.4)]`}
                                        >
                                            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">{tmpl.icon}</div>
                                            <div className="font-black text-white drop-shadow-lg text-center leading-tight">{tmpl.name}</div>
                                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-sm flex items-center justify-center">
                                                <i className="fas fa-magic text-xl"></i>
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>

                                {/* AI Actions */}
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-5 px-6 rounded-3xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center gap-3 text-lg"
                                >
                                    <i className="fas fa-sparkles"></i>
                                    AI Generate Content
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Action Bar */}
                        <div className="flex gap-4 p-6 bg-gradient-to-r from-emerald-500/90 to-blue-500/90 text-white rounded-4xl backdrop-blur-xl shadow-2xl border border-white/20">
                            <motion.button whileHover={{ scale: 1.05 }} className="flex-1 font-bold py-4 px-6 rounded-3xl bg-white/20 hover:bg-white/40 transition-all">
                                <i className="fas fa-paper-plane mr-2"></i>Send Test
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} className="flex-1 font-bold py-4 px-6 rounded-3xl bg-white/20 hover:bg-white/40 transition-all">
                                <i className="fas fa-download mr-2"></i>Export HTML
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} className="flex-1 font-bold py-4 px-6 rounded-3xl bg-white/20 hover:bg-white/40 transition-all">
                                <i className="fas fa-copy mr-2"></i>Copy Code
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* Enhanced Live Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: 60, rotateY: 15 }}
                        whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                        whileHover={{ rotateY: 5, scale: 1.02 }}
                        className="relative"
                        style={{ perspective: '1500px' }}
                    >
                        {/* Device Frame Toggle */}
                        {deviceView === 'desktop' ? (
                            <>
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-4xl blur-xl animate-pulse -z-10"></div>
                                <div className="relative bg-gradient-to-br from-slate-800/95 to-slate-900/95 p-4 rounded-4xl shadow-2xl border border-white/30 backdrop-blur-3xl max-w-2xl mx-auto transform hover:scale-[1.02] transition-all duration-700">
                                    <div className="bg-gradient-to-b from-gray-900/50 to-black/50 rounded-3xl p-8 border border-white/10 shadow-2xl overflow-hidden relative">
                                        {/* Screen */}
                                        <div 
                                            className="bg-white rounded-3xl p-12 min-h-[650px] shadow-2xl border border-gray-100/50 overflow-y-auto relative"
                                            style={{ fontSize: deviceView === 'mobile' ? '14px' : '16px' }}
                                            dangerouslySetInnerHTML={{ __html: safeHTML(content.replace('{{firstName}}', 'Sarah').replace('{{orderId}}', 'ORD-2478').replace('{{productName}}', 'Pro Growth Kit')) }}
                                        />
                                        {/* Status Bar */}
                                        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-emerald-500/90 text-white px-8 py-2 rounded-3xl backdrop-blur-xl font-bold shadow-2xl border border-white/20 flex items-center gap-3 animate-pulse">
                                            <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                                            <i className="fas fa-eye mr-1"></i>Live Preview • Perfect Score 98/100
                                        </div>
                                        {/* Toolbar */}
                                        <div className="absolute bottom-6 left-8 right-8 flex gap-3">
                                            <motion.button whileHover={{ scale: 1.1 }} className="flex-1 bg-white/80 backdrop-blur-xl text-gray-900 font-bold py-3 px-6 rounded-2xl border border-white/50 shadow-lg hover:shadow-xl transition-all">
                                                <i className="fas fa-check mr-2 text-emerald-500"></i>✅ Looks Perfect
                                            </motion.button>
                                            <motion.button whileHover={{ scale: 1.1 }} className="flex-1 bg-gradient-to-r from-orange-400 to-red-400 text-white font-bold py-3 px-6 rounded-2xl shadow-lg hover:shadow-orange-500/50 transition-all">
                                                <i className="fas fa-fire mr-2"></i>Optimize
                                            </motion.button>
                                        </div>
                                    </div>
                                    {/* Device Notch */}
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-gradient-to-r from-slate-700 to-slate-800 rounded-b-3xl shadow-lg border border-white/20"></div>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 to-blue-400/10 rounded-3xl blur-xl -z-10"></div>
                                <div className="relative bg-gradient-to-b from-emerald-900/90 to-blue-900/90 p-3 rounded-4xl shadow-2xl border border-white/20 backdrop-blur-3xl max-w-sm mx-auto transform hover:scale-[1.02] transition-all duration-700">
                                    <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-6 shadow-inner overflow-hidden relative h-[600px]">
                                        {/* Mobile Screen */}
                                        <div 
                                            className="bg-white rounded-2xl p-6 min-h-full shadow-2xl border border-gray-100/30 overflow-y-auto"
                                            style={{ fontSize: '14px' }}
                                            dangerouslySetInnerHTML={{ __html: safeHTML(content.replace('{{firstName}}', 'Sarah').replace('{{orderId}}', 'ORD-2478').replace('{{productName}}', 'Pro Growth Kit')) }}
                                        />
                                        {/* Mobile Status */}
                                        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-blue-500/90 text-white px-6 py-2 rounded-3xl backdrop-blur-xl font-bold shadow-2xl flex items-center gap-2 text-xs">
                                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></div>
                                            Live Mobile Preview
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </motion.div>
                </div>
            </div>

            <style jsx>{`
                @keyframes spin-slow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                    animation: spin-slow 3s linear infinite;
                }
            `}</style>
        </section>
    );
}
