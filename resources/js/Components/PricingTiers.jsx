import { motion } from "framer-motion";

const tiers = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    popular: false,
    features: [
      "10K emails/month",
      "Drag-drop builder",
      "50 templates",
      "Basic analytics",
      "Email support",
      "99% deliverability"
    ],
    cta: "Get Started"
  },
  {
    name: "Pro",
    price: "$99",
    period: "/month",
    popular: true,
    features: [
      "100K emails/month",
      "500+ templates",
      "A/B testing",
      "Advanced analytics",
      "Priority support",
      "API access",
      "Webhook integration",
      "99.9% deliverability",
      "Team accounts"
    ],
    cta: "Most Popular"
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "/month",
    popular: false,
    features: [
      "Unlimited emails",
      "Custom templates",
      "Dedicated manager",
      "SLA guarantee",
      "On-premise option",
      "Custom integrations",
      "White-label",
      "Advanced automation"
    ],
    cta: "Contact Sales"
  }
];

export default function PricingTiers() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-slate-700 bg-clip-text text-transparent mb-6">
            Simple Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Choose the perfect plan for your business. No hidden fees.
          </p>
          <div className="flex justify-center">
            <label className="flex items-center gap-3 bg-white px-6 py-3 rounded-2xl shadow-lg">
              <input type="radio" name="billing" id="monthly" defaultChecked className="w-4 h-4 text-emerald-500" />
              <span className="font-semibold text-sm">Monthly</span>
              <input type="radio" name="billing" id="yearly" className="w-4 h-4 text-emerald-500 ml-auto" />
              <span className="font-semibold text-sm">Yearly (Save 20%)</span>
            </label>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-3xl p-10 shadow-xl transition-all duration-500 border-2 ${
                tier.popular 
                  ? 'border-emerald-300 bg-emerald-50 shadow-2xl shadow-emerald-200 ring-4 ring-emerald-100/50' 
                  : 'border-gray-200 hover:border-emerald-200 hover:shadow-2xl hover:shadow-emerald-200/50'
              } overflow-hidden`}
            >
              {tier.popular && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-6 py-2 rounded-2xl font-bold text-sm shadow-lg"
                >
                  ⭐ MOST POPULAR
                </motion.div>
              )}

              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{tier.name}</h3>
                
                <div className="text-center mb-8">
                  <div className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-slate-700 bg-clip-text text-transparent mb-2">
                    {tier.price}
                  </div>
                  <p className="text-2xl text-gray-600">{tier.period}</p>
                </div>

                <ul className="space-y-4 mb-10">
                  {tier.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-3 text-gray-700"
                    >
                      <i className="fas fa-check text-emerald-500 text-xl min-w-[20px]"></i>
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-xl ${
                    tier.popular
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25 hover:shadow-emerald-500/50'
                      : 'bg-white border-2 border-gray-300 hover:border-emerald-400 text-gray-900 hover:bg-emerald-50 hover:text-emerald-600 shadow-gray-200 hover:shadow-emerald-200/50'
                  }`}
                >
                  {tier.cta}
                </motion.button>
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-emerald-500/5 transform group-hover:scale-110 transition-transform duration-700 blur-xl opacity-0 group-hover:opacity-100"></div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-600 mb-8 text-lg"
          >
            Need custom pricing? Teams of 50+ or enterprise requirements?
          </motion.p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-12 py-6 bg-gradient-to-r from-slate-800 to-gray-900 hover:from-slate-900 hover:to-gray-900 text-white rounded-3xl font-bold text-xl shadow-2xl hover:shadow-slate-900/25 transition-all"
          >
            Contact Sales
          </motion.button>
        </div>
      </div>
    </section>
  );
}
