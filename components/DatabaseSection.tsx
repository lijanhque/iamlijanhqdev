'use client'

import { motion } from 'framer-motion'

const databases = [
  {
    name: 'PostgreSQL',
    icon: '🐘',
    description: 'Robust relational database with advanced features',
    color: 'from-blue-500 to-blue-600',
  },
  {
    name: 'MongoDB',
    icon: '🍃',
    description: 'Flexible NoSQL database for scalable applications',
    color: 'from-green-500 to-green-600',
  },
  {
    name: 'Firebase',
    icon: '🔥',
    description: 'Real-time database with built-in authentication',
    color: 'from-orange-500 to-orange-600',
  },
  {
    name: 'Supabase',
    icon: '📦',
    description: 'Open-source Firebase alternative with PostgreSQL',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    name: 'Redis',
    icon: '⚡',
    description: 'High-performance in-memory data store',
    color: 'from-red-500 to-red-600',
  },
  {
    name: 'MySQL',
    icon: '🗄️',
    description: 'Reliable relational database management system',
    color: 'from-sky-500 to-sky-600',
  },
]

export default function DatabaseSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-20 px-4 md:px-10 bg-gradient-to-b from-slate-950 to-slate-900" id="databases">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Database & Backend
          </h2>
          <p className="text-xl text-gray-300">
            Expertise in managing and optimizing various database solutions
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {databases.map((db, index) => (
            <motion.div
              key={db.name}
              variants={itemVariants}
              className={`relative group p-8 rounded-xl border border-slate-700 hover:border-blue-500 bg-slate-800/50 backdrop-blur transition-all duration-300 overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${db.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
              
              <div className="relative z-10">
                <div className="text-5xl mb-4">{db.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{db.name}</h3>
                <p className="text-gray-300 text-sm">{db.description}</p>
              </div>

              <div className={`absolute -bottom-1 -right-1 w-24 h-24 bg-gradient-to-r ${db.color} rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity`} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
