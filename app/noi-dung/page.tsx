'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const sections = [
  {
    id: 'boi-canh',
    title: '1. Bối cảnh tổ chức Đại hội X',
    content: [
      {
        subtitle: 'Bối cảnh thế giới',
        text: 'Hòa bình, hợp tác và phát triển vẫn là xu thế lớn; song những cuộc chiến tranh cục bộ, xung đột vũ trang, xung đột sắc tộc, tôn giáo, chạy đua vũ trang tiếp tục diễn ra ở nhiều nơi với tính chất phức tạp.'
      },
      {
        subtitle: 'Bối cảnh trong nước',
        text: 'Sau 20 năm đổi mới, đất nước đã thoát khỏi khủng hoảng kinh tế - xã hội, có sự thay đổi cơ bản và toàn diện. Kinh tế tăng trưởng khá nhanh, văn hóa và xã hội có tiến bộ, công tác xóa đói giảm nghèo đạt kết quả tốt.'
      }
    ]
  },
  {
    id: 'chu-de',
    title: '2. Chủ đề Đại hội',
    content: [
      {
        subtitle: 'Chủ đề',
        text: '"Nâng cao năng lực lãnh đạo và sức chiến đấu của Đảng, phát huy sức mạnh toàn dân tộc, đẩy mạnh toàn diện công cuộc đổi mới, sớm đưa nước ta ra khỏi tình trạng kém phát triển"',
        highlight: true
      },
      {
        subtitle: 'Thông tin cơ bản',
        text: 'Đại hội diễn ra từ 18-25/04/2006 tại Hà Nội với 1.176 đại biểu, đại diện hơn 3,1 triệu đảng viên. Đồng chí Nông Đức Mạnh được bầu làm Tổng bí thư.'
      }
    ]
  },
  {
    id: 'noi-dung',
    title: '3. Nội dung chính của văn kiện',
    content: [
      {
        subtitle: '1. Kiên định mục tiêu',
        text: 'Độc lập dân tộc và chủ nghĩa xã hội trên nền tảng chủ nghĩa Mác - Lênin và tư tưởng Hồ Chí Minh'
      },
      {
        subtitle: '2. Đổi mới toàn diện',
        text: 'Đổi mới toàn diện, đồng bộ, có kế thừa, có bước đi, hình thức và cách làm phù hợp'
      },
      {
        subtitle: '3. Vì lợi ích nhân dân',
        text: 'Đổi mới phải vì lợi ích của nhân dân, dựa vào nhân dân, phát huy vai trò chủ động, sáng tạo của nhân dân'
      },
      {
        subtitle: '4. Kết hợp nội - ngoại lực',
        text: 'Phát huy cao độ nội lực, đồng thời ra sức khai thác ngoại lực, kết hợp sức mạnh dân tộc với sức mạnh thời đại'
      },
      {
        subtitle: '5. Nâng cao năng lực Đảng',
        text: 'Không ngừng đổi mới tổ chức và hoạt động của hệ thống chính trị, xây dựng và hoàn thiện nền dân chủ xã hội chủ nghĩa'
      }
    ]
  },
  {
    id: 'nhiem-vu',
    title: '4. Nhiệm vụ then chốt',
    content: [
      {
        subtitle: 'Xây dựng, chỉnh đốn Đảng',
        text: 'Nhiệm vụ then chốt đầu tiên là xây dựng, chỉnh đốn Đảng toàn diện về chính trị, tư tưởng, tổ chức, từ đội ngũ đến phương thức lãnh đạo.',
        highlight: true
      },
      {
        subtitle: 'Quan điểm mới về đảng viên',
        text: 'Cho phép đảng viên làm kinh tế tư nhân, kể cả tư bản tư nhân nhưng yêu cầu phải tuân theo Điều lệ Đảng, nghị quyết của Đảng, pháp luật của Nhà nước.'
      },
      {
        subtitle: 'Phát huy sức mạnh toàn dân tộc',
        text: 'Xóa bỏ mọi mặc cảm, định kiến, phân biệt đối xử về quá khứ, thành phần giai cấp. Tôn trọng những ý kiến khác nhau không trái với lợi ích dân tộc.'
      }
    ]
  },
  {
    id: 'thanh-tuu',
    title: '5. Thành tựu nổi bật',
    content: [
      {
        subtitle: 'Giai đoạn 2006-2010',
        text: '• Gia nhập WTO (11/2006) - thành viên thứ 150\n• Đăng cai APEC lần thứ 14 (11/2006)\n• Quan hệ với 230 nước và vùng lãnh thổ (2010)\n• Hoàn thành phân giới với Trung Quốc\n• Kiều hối 8 tỷ USD (2010)'
      },
      {
        subtitle: 'Giai đoạn 2021-nay',
        text: '• Tăng trưởng GDP 6-7%/năm\n• GDP đầu người trên 5.000 USD (2025)\n• Tỷ lệ hộ nghèo < 3%\n• Xếp thứ 32 thế giới, thứ 4 ASEAN\n• Kiểm soát đại dịch hiệu quả'
      }
    ]
  },
  {
    id: 'y-nghia',
    title: '6. Ý nghĩa',
    content: [
      {
        subtitle: 'Ý nghĩa lịch sử',
        text: 'Đại hội X là dấu mốc tổng kết 20 năm đổi mới, khẳng định đường lối đổi mới là đúng đắn, sáng tạo, phù hợp quy luật phát triển và thực tiễn Việt Nam, từ đó củng cố niềm tin của nhân dân đối với Đảng.',
        highlight: true
      }
    ]
  }
];

export default function NoiDungPage() {
  const [activeSection, setActiveSection] = useState('boi-canh');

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
            📖 Nội dung Đại hội X
          </h1>
          <p className="text-gray-600 text-lg">
            Tổng hợp các nội dung chính từ văn kiện Đại hội X của Đảng
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-xl shadow-lg p-4">
              <h3 className="font-bold text-lg mb-4 text-primary">Mục lục</h3>
              <nav className="space-y-2">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                      activeSection === section.id
                        ? 'bg-primary text-white'
                        : 'hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    {section.title.split('. ')[1] || section.title}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-8">
              {sections.map((section) => (
                <motion.div
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`bg-white rounded-2xl shadow-xl p-8 ${
                    activeSection === section.id ? 'ring-4 ring-primary ring-opacity-50' : ''
                  }`}
                >
                  <h2 className="text-3xl font-bold text-primary mb-6 flex items-center">
                    <span className="text-gold mr-3">★</span>
                    {section.title}
                  </h2>

                  <div className="space-y-6">
                    {section.content.map((item, idx) => (
                      <div
                        key={idx}
                        className={`${
                          item.highlight
                            ? 'bg-gradient-to-r from-gold-light to-gold-dark bg-opacity-10 p-6 rounded-xl border-l-4 border-gold'
                            : 'p-4'
                        }`}
                      >
                        <h3 className="font-bold text-xl mb-3 text-historic-ink">
                          {item.subtitle}
                        </h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary to-primary-light text-white p-8 rounded-2xl text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Đã hiểu nội dung?</h3>
          <p className="mb-6">Kiểm tra kiến thức của bạn qua các bài quiz!</p>
          <a
            href="/quiz"
            className="inline-block bg-gold text-primary px-8 py-3 rounded-lg font-bold hover:bg-gold-light transition-all transform hover:scale-105"
          >
            Làm Quiz ngay 🎯
          </a>
        </motion.div>
      </div>
    </div>
  );
}
