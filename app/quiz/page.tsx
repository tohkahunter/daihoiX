'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { quizzes } from '@/data/quizzes';

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-historic-paper to-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            🎯 Quiz về Đại hội X
          </h1>
          <p className="text-gray-600 text-lg">
            Kiểm tra kiến thức của bạn qua các bài quiz tương tác
          </p>
        </motion.div>

        {/* Quiz Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quizzes.map((quiz, index) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/quiz/${quiz.id}`}>
                <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transform hover:scale-105 transition-all cursor-pointer border-t-4 border-primary">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-gold bg-opacity-20 text-gold-dark rounded-full text-sm font-semibold mb-2">
                        {quiz.category}
                      </span>
                      <h3 className="text-2xl font-bold text-historic-ink">
                        {quiz.title}
                      </h3>
                    </div>
                    <div className="text-4xl">🎯</div>
                  </div>

                  <p className="text-gray-600 mb-4">
                    {quiz.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>📝 {quiz.questions.length} câu hỏi</span>
                      <span>⏱️ ~{Math.ceil(quiz.questions.length * 1.5)} phút</span>
                    </div>
                    <span className="text-primary font-bold">
                      Bắt đầu →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Info Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6"
        >
          <h3 className="font-bold text-lg mb-2 text-blue-900">💡 Lưu ý</h3>
          <ul className="text-blue-800 space-y-2">
            <li>• Mỗi câu hỏi có 4 đáp án, chỉ có 1 đáp án đúng</li>
            <li>• Kết quả sẽ được lưu vào tiến độ học tập của bạn</li>
            <li>• Bạn có thể làm lại quiz bất cứ lúc nào</li>
            <li>• Sau khi hoàn thành, bạn sẽ thấy giải thích chi tiết cho từng câu</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
