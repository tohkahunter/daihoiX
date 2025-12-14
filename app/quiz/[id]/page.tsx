'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { quizzes } from '@/data/quizzes';
import { addQuizResult } from '@/lib/storage';
import type { Question } from '@/types';

export default function QuizDetailPage() {
  const params = useParams();
  const router = useRouter();
  const quiz = quizzes.find(q => q.id === params.id);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [startTime] = useState(Date.now());

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Quiz không tồn tại</h1>
          <button
            onClick={() => router.push('/quiz')}
            className="bg-primary text-white px-6 py-2 rounded-lg"
          >
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  const handleSelectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    const score = quiz.questions.reduce((acc, q, idx) => {
      return acc + (selectedAnswers[idx] === q.correctAnswer ? 1 : 0);
    }, 0);

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    addQuizResult({
      id: `${quiz.id}-${Date.now()}`,
      date: new Date().toLocaleDateString('vi-VN'),
      topic: quiz.title,
      score,
      total: quiz.questions.length,
      timeSpent,
      percentage: Math.round((score / quiz.questions.length) * 100),
    });

    setShowResults(true);
  };

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  if (showResults) {
    const score = quiz.questions.reduce((acc, q, idx) => {
      return acc + (selectedAnswers[idx] === q.correctAnswer ? 1 : 0);
    }, 0);
    const percentage = Math.round((score / quiz.questions.length) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-br from-historic-paper to-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-8 text-center"
          >
            <div className="text-6xl mb-6">
              {percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : '💪'}
            </div>
            <h2 className="text-3xl font-bold text-primary mb-4">
              Kết quả của bạn
            </h2>
            <div className="text-5xl font-bold text-gold mb-6">
              {score}/{quiz.questions.length}
            </div>
            <p className="text-xl text-gray-600 mb-8">
              Độ chính xác: {percentage}%
            </p>

            {/* Detailed results */}
            <div className="text-left space-y-4 mb-8">
              {quiz.questions.map((q, idx) => {
                const isCorrect = selectedAnswers[idx] === q.correctAnswer;
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded-lg ${
                      isCorrect ? 'bg-green-50 border-l-4 border-green-500' : 'bg-red-50 border-l-4 border-red-500'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{isCorrect ? '✅' : '❌'}</span>
                      <div className="flex-1">
                        <p className="font-semibold mb-2">{q.question}</p>
                        {!isCorrect && (
                          <>
                            <p className="text-sm text-red-700 mb-1">
                              Bạn chọn: {q.options[selectedAnswers[idx]]}
                            </p>
                            <p className="text-sm text-green-700 mb-2">
                              Đáp án đúng: {q.options[q.correctAnswer]}
                            </p>
                          </>
                        )}
                        <p className="text-sm text-gray-600 italic">
                          💡 {q.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setCurrentQuestion(0);
                  setSelectedAnswers([]);
                  setShowResults(false);
                }}
                className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-dark transition"
              >
                Làm lại
              </button>
              <button
                onClick={() => router.push('/quiz')}
                className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-bold hover:bg-gray-300 transition"
              >
                Chọn quiz khác
              </button>
              <button
                onClick={() => router.push('/tien-do')}
                className="bg-gold text-white px-6 py-3 rounded-lg font-bold hover:bg-gold-dark transition"
              >
                Xem tiến độ
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-historic-paper to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-primary">{quiz.title}</h1>
            <span className="text-sm text-gray-600">
              Câu {currentQuestion + 1}/{quiz.questions.length}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white rounded-2xl shadow-xl p-8 mb-6"
          >
            <h2 className="text-2xl font-bold text-historic-ink mb-6">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectAnswer(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    selectedAnswers[currentQuestion] === idx
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-gray-200 hover:border-primary hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
                        selectedAnswers[currentQuestion] === idx
                          ? 'border-primary bg-primary'
                          : 'border-gray-300'
                      }`}
                    >
                      {selectedAnswers[currentQuestion] === idx && (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="flex-1">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed bg-gray-200 text-gray-800 hover:bg-gray-300 transition"
          >
            ← Câu trước
          </button>

          {currentQuestion === quiz.questions.length - 1 ? (
            <button
              onClick={handleFinish}
              disabled={selectedAnswers[currentQuestion] === undefined}
              className="px-6 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed bg-gold text-white hover:bg-gold-dark transition"
            >
              Hoàn thành 🎉
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={selectedAnswers[currentQuestion] === undefined}
              className="px-6 py-3 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed bg-primary text-white hover:bg-primary-dark transition"
            >
              Câu tiếp →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
