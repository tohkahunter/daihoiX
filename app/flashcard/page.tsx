'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { flashcards } from '@/data/flashcards';

export default function FlashcardPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [filter, setFilter] = useState<string>('all');

  const filteredCards = filter === 'all'
    ? flashcards
    : flashcards.filter(card => card.category === filter);

  const currentCard = filteredCards[currentIndex];
  const categories = ['all', ...Array.from(new Set(flashcards.map(c => c.category)))];

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 200);
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 200);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      handleFlip();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      handlePrevious();
    }
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-historic-paper to-white"
      onKeyDown={handleKeyPress}
      tabIndex={0}
    >
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            ⭐ Flashcard
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Ôn tập nhanh các kiến thức quan trọng
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  filter === cat
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {cat === 'all' ? 'Tất cả' : cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Card Counter */}
        <div className="text-center mb-6">
          <span className="text-gray-600 font-semibold">
            Thẻ {currentIndex + 1} / {filteredCards.length}
          </span>
        </div>

        {/* Flashcard */}
        <div className="perspective-1000 mb-8">
          <motion.div
            className="relative w-full h-96 cursor-pointer"
            onClick={handleFlip}
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`${currentCard.id}-${isFlipped}`}
                initial={{ rotateY: isFlipped ? -180 : 0, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: isFlipped ? 180 : -180, opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full h-full"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className={`w-full h-full rounded-3xl shadow-2xl p-8 flex flex-col items-center justify-center ${
                    isFlipped
                      ? 'bg-gradient-to-br from-gold to-gold-dark'
                      : 'bg-gradient-to-br from-primary to-primary-dark'
                  }`}
                >
                  {/* Category Badge */}
                  <span className="absolute top-6 left-6 px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-white text-sm font-semibold">
                    {currentCard.category}
                  </span>

                  {/* Flip Hint */}
                  <span className="absolute top-6 right-6 text-white text-opacity-60 text-sm">
                    {isFlipped ? '🔙 Nhấp để xem câu hỏi' : '💡 Nhấp để xem đáp án'}
                  </span>

                  {/* Content */}
                  <div className="text-center text-white">
                    {!isFlipped ? (
                      <>
                        <div className="text-6xl mb-6">❓</div>
                        <h2 className="text-3xl md:text-4xl font-bold leading-relaxed">
                          {currentCard.front}
                        </h2>
                      </>
                    ) : (
                      <>
                        <div className="text-6xl mb-6">✅</div>
                        <p className="text-xl md:text-2xl leading-relaxed whitespace-pre-line">
                          {currentCard.back}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between max-w-md mx-auto">
          <button
            onClick={handlePrevious}
            className="bg-white text-gray-800 px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
          >
            <span>←</span>
            <span className="hidden sm:inline">Trước</span>
          </button>

          <button
            onClick={handleFlip}
            className="bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            {isFlipped ? 'Xem câu hỏi' : 'Xem đáp án'}
          </button>

          <button
            onClick={handleNext}
            className="bg-white text-gray-800 px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
          >
            <span className="hidden sm:inline">Tiếp</span>
            <span>→</span>
          </button>
        </div>

        {/* Keyboard Shortcuts Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="font-bold text-lg mb-4 text-historic-ink">⌨️ Phím tắt</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-gray-100 rounded font-mono">Space</kbd>
              <span>Lật thẻ</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-gray-100 rounded font-mono">←</kbd>
              <span>Thẻ trước</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-3 py-1 bg-gray-100 rounded font-mono">→</kbd>
              <span>Thẻ tiếp theo</span>
            </div>
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <div className="mt-8">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentIndex + 1) / filteredCards.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
