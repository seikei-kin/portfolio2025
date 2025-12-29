'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

interface Work {
  id: number
  title: string
  description: string
  category: string
  image: string
  link?: string
}

const works: Work[] = [
  {
    id: 1,
    title: 'Eコマースプラットフォーム',
    description: 'モダンで使いやすいショッピング体験を提供するWebアプリケーション',
    category: 'Web Design',
    image: '/api/placeholder/600/400',
  },
  {
    id: 2,
    title: 'モバイルアプリ UI',
    description: '直感的な操作を実現するモバイルアプリケーションのデザイン',
    category: 'Mobile App',
    image: '/api/placeholder/600/400',
  },
  {
    id: 3,
    title: 'ブランディングデザイン',
    description: '企業のアイデンティティを表現するブランディングプロジェクト',
    category: 'Branding',
    image: '/api/placeholder/600/400',
  },
  {
    id: 4,
    title: 'ダッシュボードデザイン',
    description: 'データを視覚化し、効率的な意思決定を支援するダッシュボード',
    category: 'Web Design',
    image: '/api/placeholder/600/400',
  },
  {
    id: 5,
    title: 'ランディングページ',
    description: 'コンバージョンを最適化したランディングページのデザイン',
    category: 'Web Design',
    image: '/api/placeholder/600/400',
  },
  {
    id: 6,
    title: 'SNSアプリ UI',
    description: 'コミュニケーションを促進するソーシャルアプリのデザイン',
    category: 'Mobile App',
    image: '/api/placeholder/600/400',
  },
]

export default function Works() {
  return (
    <section id="works" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Works
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            これまでに手がけたプロジェクトの一部をご紹介します
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
            >
              <div className="relative h-64 bg-gradient-to-br from-primary-200 to-primary-400 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white text-4xl font-bold opacity-50">
                  {work.title.charAt(0)}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  {work.link && (
                    <motion.a
                      href={work.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <ExternalLink className="w-8 h-8 text-white" />
                    </motion.a>
                  )}
                </div>
              </div>
              <div className="p-6">
                <span className="text-sm text-primary-600 font-semibold">
                  {work.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2">
                  {work.title}
                </h3>
                <p className="text-gray-600 text-sm">{work.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

