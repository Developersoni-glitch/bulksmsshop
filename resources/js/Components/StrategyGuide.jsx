import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Build Your List",
    description: "Import contacts or use signup forms. Clean lists = high deliverability.",
    icon: "fas fa-list",
    color: "from-blue-500 to-blue-600"
  },
  {
    number: "02",
    title: "Design Campaign",
    description: "Choose from 500+ templates or build from scratch with drag-drop editor.",
    icon: "fas fa-edit",
    color: "from-emerald-500 to-emerald-600"
  },
  {
    number: "03",
    title: "Send & Track",
    description: "Schedule or send immediately. Real-time analytics show opens, clicks, revenue.",
    icon: "fas fa-paper-plane",
    color: "from-orange-500 to-orange-600"
  },
  {
    number: "04",
    title: "Automate & Scale",
    description: "Set up workflows for cart abandonment, re-engagement, welcome series.",
    icon: "fas fa-robot",
    color: "from-purple-500 to-purple-600"
  },
  {
    number: "05",
    title: "Optimize & Repeat",
    description: "A/B test subjects, content, timing. Machine learning suggests improvements.",
    icon: "fas fa-chart-line",
    color: "from-pink-500 to-pink-600"
  }
];

export default function StrategyGuide() {
  return (
    <section className="py-24 bg-gradient-to-br from-indigo-50 via-white to-emerald-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-indigo-600 to-emerald-600 bg-clip-text text-transparent mb-6">
            A-Z Email Success Strategy
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Follow these 5 proven steps used by our top customers
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -15 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 -z-10`}></div>
              
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-white/50 hover:border-emerald-200 shadow-xl hover:shadow-2xl hover:shadow-emerald-200/50 transition-all duration-500 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`${step.icon} text-xl`}></i>
                </div>
                
                <div className="text-3xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent mb-4">
                  {step.number}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-gray-800">{step.title}</h3>
                
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-20">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-12 py-6 bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-600 hover:to-emerald-600 text-white rounded-3xl font-bold text-xl shadow-2xl hover:shadow-indigo-500/25 transition-all duration-300"
          >
            Start Your First Campaign
          </motion.button>
        </div>
      </div>
    </section>
  );
}
