'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">
            About
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 h-80 flex items-center justify-center"
              >
                <div className="w-48 h-48 bg-primary-300 rounded-full flex items-center justify-center text-6xl font-bold text-white">
                  UI
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-gray-900">
                デザインで価値を創造する
              </h3>
              <p className="text-gray-600 leading-relaxed">
                ユーザー中心のデザイン思考を大切にし、美しさと使いやすさを両立した
                インターフェースをデザインしています。最新のデザイントレンドを学びながら、
                常にユーザーの体験を向上させることを目指しています。
              </p>
              <p className="text-gray-600 leading-relaxed">
                これまでに、Webアプリケーション、モバイルアプリ、ブランディングなど、
                様々なプロジェクトに携わってきました。各プロジェクトで、クライアントの
                ビジョンを理解し、それを形にすることを心がけています。
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  UI/UX Design
                </span>
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  Branding
                </span>
                <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                  Web Design
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

