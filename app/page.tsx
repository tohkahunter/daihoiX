'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { getUserProgress } from '@/lib/storage';

export default function Home() {
  const [stats, setStats] = useState({ quizzes: 0, accuracy: 0 });

  useEffect(() => {
    const progress = getUserProgress();
    setStats({
      quizzes: progress.user.totalQuizzes,
      accuracy: Math.round(progress.user.accuracy * 10) / 10,
    });
  }, []);

  const features = [
    {
      title: 'Nội dung',
      description: 'Tìm hiểu văn kiện Đại hội X',
      icon: '📖',
      href: '/noi-dung',
      color: 'from-red-500 to-red-600',
    },
    {
      title: 'Quiz',
      description: 'Kiểm tra kiến thức',
      icon: '🎯',
      href: '/quiz',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      title: 'Timeline',
      description: 'Dòng thời gian lịch sử',
      icon: '📈',
      href: '/timeline',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Flashcard',
      description: 'Ôn tập nhanh',
      icon: '⭐',
      href: '/flashcard',
      color: 'from-blue-500 to-blue-600',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white py-20 px-4 overflow-hidden">
        {/* Video Background (Optional) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          onError={(e) => {
            // Hide video if not found
            e.currentTarget.style.display = 'none';
          }}
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Hero Banner Image (Optional) */}
        <div className="absolute inset-0 opacity-30">
          <Image
            src="/images/hero/hero-banner.jpg"
            alt="Đại hội X Banner"
            fill
            className="object-cover"
            priority
            onError={(e) => {
              // Hide image if not found
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10 z-10">
          <div className="absolute top-10 left-10 text-9xl">★</div>
          <div className="absolute bottom-10 right-10 text-9xl">★</div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary-light/80 to-primary-dark/80 z-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center relative z-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-8xl mb-6"
          >
            ⭐
          </motion.div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Đại hội đại biểu toàn quốc
            <br />
            <span className="text-gold">lần thứ X</span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            Tìm hiểu về sự kiện lịch sử quan trọng của Đảng Cộng sản Việt Nam
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quiz"
              className="bg-gold text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gold-light transform hover:scale-105 transition-all shadow-lg"
            >
              Bắt đầu Quiz 🎯
            </Link>
            <Link
              href="/noi-dung"
              className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-opacity-30 transform hover:scale-105 transition-all"
            >
              Xem nội dung 📖
            </Link>
          </div>

          {/* Stats */}
          {stats.quizzes > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex gap-8 justify-center"
            >
              <div className="text-center">
                <div className="text-4xl font-bold text-gold">{stats.quizzes}</div>
                <div className="text-sm text-gray-200">Quiz đã làm</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gold">{stats.accuracy}%</div>
                <div className="text-sm text-gray-200">Độ chính xác</div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-historic-ink mb-4">
            Khám phá nội dung
          </h2>
          <p className="text-gray-600">
            Lựa chọn cách học phù hợp với bạn
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Link href={feature.href}>
                <div className={`bg-gradient-to-br ${feature.color} text-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all cursor-pointer`}>
                  <div className="text-6xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-100">{feature.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-historic-ink mb-8">
              Về Đại hội X
            </h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="bg-historic-paper p-6 rounded-xl">
                <div className="text-3xl mb-3">📅</div>
                <h3 className="font-bold text-xl mb-2">Thời gian</h3>
                <p className="text-gray-700">18-25/04/2006 tại Hà Nội</p>
              </div>
              <div className="bg-historic-paper p-6 rounded-xl">
                <div className="text-3xl mb-3">👥</div>
                <h3 className="font-bold text-xl mb-2">Quy mô</h3>
                <p className="text-gray-700">1.176 đại biểu, đại diện 3,1 triệu đảng viên</p>
              </div>
              <div className="bg-historic-paper p-6 rounded-xl">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="font-bold text-xl mb-2">Nhiệm vụ</h3>
                <p className="text-gray-700">Xây dựng, chỉnh đốn Đảng toàn diện</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
