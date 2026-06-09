import { motion } from "framer-motion";
import { useState } from 'react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <section className="py-24 bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent drop-shadow-2xl">
            Join 10K+ Marketers
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Get weekly email marketing tips, templates, and case studies straight to your inbox
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-2xl rounded-3xl p-1 shadow-2xl max-w-2xl mx-auto border border-white/20"
        >
          <form onSubmit={handleSubmit} className="bg-black/20 rounded-3xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-8 py-6 bg-white/90 rounded-2xl text-lg font-semibold text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-emerald-400/50 focus:bg-white transition-all border border-white/30"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={status === 'success'}
                className="px-12 py-6 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-2xl font-bold text-xl shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'success' ? (
                  <>
                    <i className="fas fa-check mr-2 animate-pulse"></i>
                    Subscribed!
                  </>
                ) : (
                  <>
                    Get Free Tips <i className="fas fa-arrow-right ml-2"></i>
                  </>
                )}
              </motion.button>
            </div>
          </form>
        </motion.div>

        {status === 'success' && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-8 p-6 bg-emerald-500/20 backdrop-blur-xl rounded-2xl border border-emerald-400/50 max-w-md mx-auto"
          >
            <i className="fas fa-check-circle text-3xl text-emerald-400 mb-4"></i>
            <p className="text-lg font-semibold">Welcome aboard!</p>
            <p className="text-gray-300">Check your inbox for instant access.</p>
          </motion.div>
        )}

        <div className="mt-16 grid md:grid-cols-3 gap-8 text-sm text-gray-400 max-w-4xl mx-auto pt-12 border-t border-white/10">
          <div>
            <i className="fas fa-shield-alt text-emerald-400 mr-2"></i>
            100% Privacy Guaranteed
          </div>
          <div>
            <i className="fas fa-bolt text-yellow-400 mr-2"></i>
            Instant Delivery
          </div>
          <div>
            <i className="fas fa-undo text-blue-400 mr-2"></i>
            Unsubscribe Anytime
          </div>
        </div>
      </div>
    </section>
  );
}
