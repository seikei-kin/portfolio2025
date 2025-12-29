'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-6 md:mb-0"
          >
            <h3 className="text-2xl font-bold mb-2">Portfolio</h3>
            <p className="text-gray-400 text-sm">
              UI Designer & Creative Professional
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center md:text-right"
          >
            <p className="text-gray-400 text-sm mb-2">
              © {new Date().getFullYear()} Portfolio. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs">
              Built with Next.js & Tailwind CSS
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}

