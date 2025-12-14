'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getUserProgress, getProgressPercentage } from '@/lib/storage';
import type { UserProgress } from '@/types';

export default function TienDoPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    setProgress(getUserProgress());
  }, []);

  if (!progress) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  const completedQuizzesProgress = getProgressPercentage('completedQuizzes');
  const correctAnswersProgress = getProgressPercentage('totalCorrectAnswers');
  const accuracyProgress = getProgressPercentage('targetAccuracy');

  const achievements = [
    {
      id: 'nguoi_moi_bat_dau',
      title: 'Người mới bắt đầu',
      description: 'Hoàn thành quiz đầu tiên',
      icon: '🌟',
      unlocked: progress.user.achievements.includes('nguoi_moi_bat_dau'),
    },
    {
      id: 'hoan_thanh_5_quiz',
      title: 'Hoàn thành 5 quiz',
      description: 'Làm xong 5 bài quiz',
      icon: '🏆',
      unlocked: progress.user.achievements.includes('hoan_thanh_5_quiz'),
    },
    {
      id: 'tra_loi_dung_20_cau',
      title: 'Trả lời đúng 20 câu',
      description: 'Trả lời đúng tổng cộng 20 câu hỏi',
      icon: '💯',
      unlocked: progress.user.achievements.includes('tra_loi_dung_20_cau'),
    },
    {
      id: 'dat_chinh_xac_80',
      title: 'Đạt độ chính xác 80%',
      description: 'Độ chính xác trung bình đạt 80%',
      icon: '🎯',
      unlocked: progress.user.achievements.includes('dat_chinh_xac_80'),
    },
  ];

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
            📊 Tiến độ học tập
          </h1>
          <p className="text-gray-600 text-lg">
            Theo dõi kết quả và thành tích của bạn
          </p>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-xl"
          >
            <div className="text-4xl mb-2">🎯</div>
            <div className="text-4xl font-bold mb-1">{progress.user.totalQuizzes}</div>
            <div className="text-blue-100">Quiz hoàn thành</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-xl"
          >
            <div className="text-4xl mb-2">✅</div>
            <div className="text-4xl font-bold mb-1">{progress.user.totalCorrect}</div>
            <div className="text-green-100">Câu trả lời đúng</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-2xl p-6 shadow-xl"
          >
            <div className="text-4xl mb-2">📝</div>
            <div className="text-4xl font-bold mb-1">{progress.user.totalQuestions}</div>
            <div className="text-yellow-100">Tổng câu hỏi</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-2xl p-6 shadow-xl"
          >
            <div className="text-4xl mb-2">🎖️</div>
            <div className="text-4xl font-bold mb-1">
              {progress.user.totalQuestions > 0
                ? `${Math.round(progress.user.accuracy)}%`
                : '0%'}
            </div>
            <div className="text-red-100">Độ chính xác</div>
          </motion.div>
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-historic-ink mb-6 flex items-center">
            <span className="text-3xl mr-3">🏆</span>
            Thành tích đạt được
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                className={`p-4 rounded-xl flex items-center gap-4 ${
                  achievement.unlocked
                    ? 'bg-white shadow-lg'
                    : 'bg-gray-100 opacity-50'
                }`}
              >
                <div className="text-5xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-historic-ink">
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
                {achievement.unlocked && (
                  <div className="text-green-500 text-2xl">✓</div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Progress Goals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-8 mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Mục tiêu tiếp theo</h2>

          <div className="space-y-6">
            {/* Goal 1 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-semibold">
                  Hoàn thành 5 quiz
                </span>
                <span className="text-yellow-200 font-bold">
                  {progress.user.totalQuizzes}/5
                </span>
              </div>
              <div className="w-full bg-red-800 bg-opacity-50 rounded-full h-4">
                <motion.div
                  className="bg-yellow-300 h-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${completedQuizzesProgress}%` }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </div>
            </div>

            {/* Goal 2 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-semibold">
                  Trả lời đúng 20 câu
                </span>
                <span className="text-yellow-200 font-bold">
                  {progress.user.totalCorrect}/20
                </span>
              </div>
              <div className="w-full bg-red-800 bg-opacity-50 rounded-full h-4">
                <motion.div
                  className="bg-yellow-300 h-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${correctAnswersProgress}%` }}
                  transition={{ duration: 1, delay: 0.9 }}
                />
              </div>
            </div>

            {/* Goal 3 */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-semibold">
                  Đạt độ chính xác 80%
                </span>
                <span className="text-yellow-200 font-bold">
                  {progress.user.totalQuestions > 0
                    ? `${Math.round(progress.user.accuracy)}%`
                    : '0%'}
                  /80%
                </span>
              </div>
              <div className="w-full bg-red-800 bg-opacity-50 rounded-full h-4">
                <motion.div
                  className="bg-yellow-300 h-4 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${accuracyProgress}%` }}
                  transition={{ duration: 1, delay: 1 }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quiz History */}
        {progress.quizHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold text-historic-ink mb-6">Lịch sử làm bài</h2>

            <div className="space-y-4">
              {progress.quizHistory.slice(0, 10).map((history, idx) => (
                <div
                  key={history.id}
                  className="flex items-center justify-between p-4 bg-historic-paper rounded-xl hover:shadow-md transition"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-historic-ink">{history.topic}</h3>
                    <p className="text-sm text-gray-600">{history.date}</p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">
                        {history.score}/{history.total}
                      </div>
                      <div className="text-xs text-gray-500">Điểm</div>
                    </div>

                    <div className="text-center">
                      <div
                        className={`text-2xl font-bold ${
                          history.percentage >= 80
                            ? 'text-green-600'
                            : history.percentage >= 60
                            ? 'text-yellow-600'
                            : 'text-red-600'
                        }`}
                      >
                        {history.percentage}%
                      </div>
                      <div className="text-xs text-gray-500">Chính xác</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {progress.user.totalQuizzes === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              Chưa có dữ liệu
            </h3>
            <p className="text-gray-600 mb-6">
              Hãy bắt đầu làm quiz để theo dõi tiến độ học tập của bạn!
            </p>
            <a
              href="/quiz"
              className="inline-block bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primary-dark transition"
            >
              Làm Quiz ngay
            </a>
          </motion.div>
        )}
      </div>
    </div>
  );
}
