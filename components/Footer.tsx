'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const teamMembers = [
    { name: 'Bùi Mạnh Hùng' },
    { name: 'Trần Tuấn Anh' },
    { name: 'Trung Nguyễn' },
  ];

  return (
    <footer className="bg-gradient-to-br from-historic-ink to-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="text-2xl mr-2">🏛️</span>
              Đại hội X của Đảng
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Sản phẩm sáng tạo về lịch sử Đảng Cộng sản Việt Nam,
              giúp học sinh, sinh viên học tập và ôn tập một cách
              hiệu quả.
            </p>
          </motion.div>

          {/* Features Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4">Tính năng</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="hover:text-gold transition-colors cursor-pointer">
                📖 Timeline tương tác
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                🎯 Quiz kiểm tra kiến thức
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                ⭐ Flashcard học tập
              </li>
              <li className="hover:text-gold transition-colors cursor-pointer">
                📊 Theo dõi tiến độ
              </li>
            </ul>
          </motion.div>

          {/* References Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4">Nguồn tham khảo</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>📚 Giáo trình Lịch sử Đảng - 2021</li>
              <li>📄 Tư liệu văn kiện Đảng Cộng sản Việt Nam</li>
              <li>📖 Tài liệu Đại hội X</li>
            </ul>
          </motion.div>
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="border-t border-gray-700 pt-8 mb-8"
        >
          <h3 className="text-xl font-bold mb-4 text-center">
            👥 Nhóm 11 - Thành viên thực hiện
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-3 hover:bg-white/20 transition-all"
              >
                <p className="font-semibold text-gold">{member.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Copyright Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-gray-400 text-sm border-t border-gray-700 pt-6"
        >
          <p>© 2025 Sản phẩm sáng tạo - Lịch sử Đảng. Được thực hiện với mục đích học tập.</p>
          <p className="mt-2">🎓 Made with ❤️ for learning Vietnamese Party History</p>
        </motion.div>
      </div>
    </footer>
  );
}
