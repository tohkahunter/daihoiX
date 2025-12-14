'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Image from 'next/image';
import { timelineEvents } from '@/data/timeline';

export default function TimelinePage() {
  const [filter, setFilter] = useState<'all' | 'world' | 'vietnam'>('all');

  const filteredEvents = timelineEvents.filter(event =>
    filter === 'all' ? true : event.type === filter
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-historic-paper to-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            📈 Timeline Lịch sử
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Dòng thời gian các sự kiện quan trọng giai đoạn Đại hội X
          </p>

          {/* Filter Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              🌍 Tất cả
            </button>
            <button
              onClick={() => setFilter('vietnam')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === 'vietnam'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              🇻🇳 Việt Nam
            </button>
            <button
              onClick={() => setFilter('world')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === 'world'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              🌏 Thế giới
            </button>
          </div>
        </motion.div>

        {/* Timeline Layout with Sidebar */}
        <div className="flex gap-8 relative">
          {/* Sticky Legend Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="hidden lg:block w-64 flex-shrink-0"
          >
            <div className="sticky top-24 bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4 text-historic-ink flex items-center">
                <span className="text-2xl mr-2">📌</span>
                Chú thích
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg">
                  <div className="w-5 h-5 bg-primary rounded-full mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-primary">Việt Nam</p>
                    <p className="text-xs text-gray-600 mt-1">Sự kiện trong nước</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-5 h-5 bg-blue-500 rounded-full mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-blue-700">Thế giới</p>
                    <p className="text-xs text-gray-600 mt-1">Sự kiện quốc tế</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-sm mb-3 text-gray-700">Thống kê</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tổng sự kiện:</span>
                    <span className="font-bold text-primary">{filteredEvents.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Việt Nam:</span>
                    <span className="font-bold text-red-600">
                      {filteredEvents.filter(e => e.type === 'vietnam').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Thế giới:</span>
                    <span className="font-bold text-blue-600">
                      {filteredEvents.filter(e => e.type === 'world').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <div className="flex-1 relative">
          {/* Center line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary via-gold to-primary h-full hidden md:block" />

          {/* Events */}
          <div className="space-y-12">
            {filteredEvents.map((event, index) => {
              const isVietnam = event.type === 'vietnam';
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * (index % 3) }}
                  className={`relative flex items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-col`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div
                      className={`bg-white rounded-xl shadow-xl overflow-hidden border-l-4 ${
                        isVietnam ? 'border-primary' : 'border-blue-500'
                      }`}
                    >
                      {/* Event Image */}
                      {event.image && (
                        <div className="relative w-full h-48 bg-gray-100">
                          <Image
                            src={event.image}
                            alt={event.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            onError={(e) => {
                              // Hide image if not found
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        </div>
                      )}

                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-semibold ${
                              isVietnam
                                ? 'bg-red-100 text-red-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {event.category}
                          </span>
                          <span className="text-gold font-bold text-lg">
                            {event.date}
                          </span>
                        </div>

                        <h3 className="text-xl font-bold text-historic-ink mb-2">
                          {event.title}
                        </h3>

                        <p className="text-gray-600 leading-relaxed">
                          {event.description}
                        </p>

                        <div className="mt-3 flex items-center text-sm text-gray-500">
                          <span className="mr-2">
                            {isVietnam ? '🇻🇳 Việt Nam' : '🌏 Thế giới'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                    <div
                      className={`w-6 h-6 rounded-full border-4 ${
                        isVietnam
                          ? 'bg-primary border-white'
                          : 'bg-blue-500 border-white'
                      } shadow-lg`}
                    />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
