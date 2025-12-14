'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', label: 'Trang chủ', icon: '🏠' },
  { href: '/noi-dung', label: 'Nội dung', icon: '📖' },
  { href: '/timeline', label: 'Timeline', icon: '📈' },
  { href: '/quiz', label: 'Quiz', icon: '🎯' },
  { href: '/flashcard', label: 'Flashcard', icon: '⭐' },
  { href: '/tien-do', label: 'Tiến độ', icon: '📊' },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-primary shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-3xl">⭐</span>
            <div className="text-white">
              <h1 className="font-bold text-xl">Đại hội X</h1>
              <p className="text-xs text-gold-light">Lịch sử Đảng</p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative px-4 py-2 text-white hover:text-gold transition-colors"
                >
                  <span className="flex items-center space-x-1">
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gold"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu - can be expanded later */}
    </nav>
  );
}
