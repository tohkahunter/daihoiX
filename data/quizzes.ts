import { Quiz } from '@/types';

export const quizzes: Quiz[] = [
  {
    id: 'quiz-1-boi-canh',
    title: 'Bối cảnh Đại hội X',
    description: 'Kiểm tra kiến thức về bối cảnh trong và ngoài nước khi tổ chức Đại hội X',
    category: 'Bối cảnh',
    questions: [
      {
        id: 'q1',
        question: 'Đại hội đại biểu toàn quốc lần thứ X của Đảng diễn ra vào thời gian nào?',
        options: [
          '18-25/04/2005',
          '18-25/04/2006',
          '18-25/04/2007',
          '18-25/04/2008'
        ],
        correctAnswer: 1,
        explanation: 'Đại hội X diễn ra tại Hà Nội từ ngày 18 đến 25/04/2006.'
      },
      {
        id: 'q2',
        question: 'Đại hội X có bao nhiêu đại biểu tham dự?',
        options: [
          '976 đại biểu',
          '1.076 đại biểu',
          '1.176 đại biểu',
          '1.276 đại biểu'
        ],
        correctAnswer: 2,
        explanation: 'Đại hội có 1.176 đại biểu tham dự, thay mặt cho hơn 3,1 triệu đảng viên.'
      },
      {
        id: 'q3',
        question: 'Ai được bầu làm Tổng bí thư tại Đại hội X?',
        options: [
          'Nguyễn Phú Trọng',
          'Nông Đức Mạnh',
          'Nguyễn Minh Triết',
          'Lê Khả Phiêu'
        ],
        correctAnswer: 1,
        explanation: 'Đồng chí Nông Đức Mạnh được bầu làm Tổng bí thư của Đảng tại Đại hội X.'
      },
      {
        id: 'q4',
        question: 'Bối cảnh thế giới khi tổ chức Đại hội X được đặc trưng bởi?',
        options: [
          'Hoàn toàn hòa bình, không có xung đột',
          'Hòa bình, hợp tác và phát triển vẫn là xu thế lớn nhưng vẫn có nhiều xung đột',
          'Chiến tranh thế giới sắp xảy ra',
          'Các nước xã hội chủ nghĩa sụp đổ hoàn toàn'
        ],
        correctAnswer: 1,
        explanation: 'Hòa bình, hợp tác và phát triển vẫn là xu thế lớn; song những cuộc chiến tranh cục bộ, xung đột vũ trang vẫn diễn ra.'
      },
      {
        id: 'q5',
        question: 'Sau 20 năm đổi mới đến thời điểm Đại hội X, tình hình trong nước như thế nào?',
        options: [
          'Vẫn trong tình trạng khủng hoảng kinh tế - xã hội',
          'Đã thoát khỏi khủng hoảng, có sự thay đổi cơ bản và toàn diện',
          'Không có thay đổi gì đáng kể',
          'Kinh tế phát triển nhưng xã hội suy thoái'
        ],
        correctAnswer: 1,
        explanation: 'Đất nước đã thoát khỏi khủng hoảng kinh tế - xã hội, có sự thay đổi cơ bản và toàn diện.'
      },
      {
        id: 'q5a',
        question: 'Việc Trung Quốc gia nhập WTO năm 2001 tác động đến Việt Nam như thế nào?',
        options: [
          'Không có tác động gì đến Việt Nam',
          'Thúc đẩy Việt Nam đẩy nhanh đàm phán gia nhập WTO và cải cách thể chế',
          'Làm suy giảm nền kinh tế Việt Nam',
          'Chỉ ảnh hưởng đến quan hệ ngoại giao'
        ],
        correctAnswer: 1,
        explanation: 'Việc Trung Quốc gia nhập WTO tạo áp lực cạnh tranh và động lực cho Việt Nam tăng tốc đàm phán, đẩy mạnh cải cách thể chế để hội nhập kinh tế quốc tế.'
      },
      {
        id: 'q5b',
        question: 'So sánh với các Đại hội trước, điểm mới nổi bật nhất của bối cảnh Đại hội X là gì?',
        options: [
          'Đất nước đang trong tình trạng chiến tranh',
          'Việt Nam đang trong giai đoạn đẩy mạnh hội nhập quốc tế sâu rộng (sắp gia nhập WTO)',
          'Nền kinh tế hoàn toàn kế hoạch hóa tập trung',
          'Chưa có chính sách đổi mới'
        ],
        correctAnswer: 1,
        explanation: 'Đại hội X diễn ra trong bối cảnh Việt Nam chuẩn bị gia nhập WTO (11/2006), đánh dấu bước ngoặt lớn trong hội nhập kinh tế quốc tế.'
      }
    ]
  },
  {
    id: 'quiz-2-chu-de-noi-dung',
    title: 'Chủ đề và Nội dung Đại hội X',
    description: 'Các câu hỏi về chủ đề, nội dung chính và quan điểm của Đại hội X',
    category: 'Nội dung',
    questions: [
      {
        id: 'q6',
        question: 'Chủ đề của Đại hội X là gì?',
        options: [
          'Đẩy mạnh công nghiệp hóa, hiện đại hóa',
          'Nâng cao năng lực lãnh đạo và sức chiến đấu của Đảng, phát huy sức mạnh toàn dân tộc',
          'Xây dựng chủ nghĩa xã hội',
          'Hội nhập kinh tế quốc tế'
        ],
        correctAnswer: 1,
        explanation: 'Chủ đề: "Nâng cao năng lực lãnh đạo và sức chiến đấu của Đảng, phát huy sức mạnh toàn dân tộc, đẩy mạnh toàn diện công cuộc đổi mới, sớm đưa nước ta ra khỏi tình trạng kém phát triển".'
      },
      {
        id: 'q7',
        question: 'Nhiệm vụ then chốt đầu tiên mà Đại hội X xác định là gì?',
        options: [
          'Phát triển kinh tế',
          'Xây dựng, chỉnh đốn Đảng',
          'Hội nhập quốc tế',
          'Xóa đói giảm nghèo'
        ],
        correctAnswer: 1,
        explanation: 'Nhiệm vụ then chốt là "xây dựng, chỉnh đốn Đảng" toàn diện về chính trị, tư tưởng, tổ chức.'
      },
      {
        id: 'q8',
        question: 'Quan điểm mới nổi bật của Đại hội X về đảng viên làm kinh tế là gì?',
        options: [
          'Cấm đảng viên làm kinh tế tư nhân',
          'Cho phép đảng viên làm kinh tế tư nhân nhưng phải tuân thủ Điều lệ Đảng và pháp luật',
          'Khuyến khích mọi đảng viên làm kinh tế tư nhân',
          'Chỉ cho phép cán bộ cấp cao làm kinh tế'
        ],
        correctAnswer: 1,
        explanation: 'Đại hội cho phép "đảng viên làm kinh tế tư nhân, kể cả tư bản tư nhân nhưng yêu cầu phải tuân theo Điều lệ Đảng, nghị quyết của Đảng, pháp luật của Nhà nước".'
      },
      {
        id: 'q9',
        question: 'Nội dung nào KHÔNG phải là một trong năm nội dung chính của các văn kiện Đại hội X?',
        options: [
          'Kiên định mục tiêu độc lập dân tộc và chủ nghĩa xã hội',
          'Đổi mới toàn diện, đồng bộ, có kế thừa',
          'Phát triển kinh tế thị trường tư bản chủ nghĩa',
          'Phát huy cao độ nội lực, đồng thời khai thác ngoại lực'
        ],
        correctAnswer: 2,
        explanation: 'Việt Nam phát triển kinh tế thị trường định hướng xã hội chủ nghĩa, không phải tư bản chủ nghĩa.'
      },
      {
        id: 'q10',
        question: 'Ba "thành tố" trong chủ đề Đại hội X là gì?',
        options: [
          'Đảng - Nhà nước - Nhân dân',
          'Xây dựng Đảng - Phát huy sức mạnh toàn dân tộc - Đẩy mạnh đổi mới',
          'Kinh tế - Chính trị - Văn hóa',
          'Độc lập - Tự do - Hạnh phúc'
        ],
        correctAnswer: 1,
        explanation: 'Ba thành tố: 1) Xây dựng, chỉnh đốn Đảng, 2) Phát huy sức mạnh toàn dân tộc, 3) Đẩy mạnh toàn diện công cuộc đổi mới.'
      },
      {
        id: 'q10a',
        question: 'Tại sao Đại hội X lại đặt "xây dựng, chỉnh đốn Đảng" là nhiệm vụ then chốt đứng đầu?',
        options: [
          'Vì Đảng là lực lượng duy nhất của xã hội',
          'Vì Đảng là lực lượng lãnh đạo, yếu tố quyết định mọi thắng lợi của cách mạng',
          'Vì muốn kiểm soát chặt chẽ xã hội',
          'Vì truyền thống lịch sử'
        ],
        correctAnswer: 1,
        explanation: 'Đảng là lực lượng lãnh đạo, yếu tố quyết định mọi thắng lợi. Xây dựng Đảng trong sạch, vững mạnh là tiền đề cho mọi thành công.'
      },
      {
        id: 'q10b',
        question: 'Kinh tế thị trường định hướng xã hội chủ nghĩa khác gì với kinh tế thị trường tư bản chủ nghĩa?',
        options: [
          'Hoàn toàn giống nhau, chỉ khác tên gọi',
          'Có nhiều thành phần kinh tế nhưng định hướng xã hội chủ nghĩa, đặt mục tiêu "dân giàu, nước mạnh, dân chủ, công bằng, văn minh"',
          'Chỉ có kinh tế nhà nước',
          'Không cho phép kinh tế tư nhân'
        ],
        correctAnswer: 1,
        explanation: 'Kinh tế thị trường định hướng XHCN có đầy đủ các yếu tố của kinh tế thị trường nhưng được định hướng vì mục tiêu xã hội chủ nghĩa: dân giàu, nước mạnh, dân chủ, công bằng, văn minh.'
      },
      {
        id: 'q10c',
        question: 'Phân tích ý nghĩa của việc cho phép đảng viên làm kinh tế tư nhân theo Đại hội X?',
        options: [
          'Đảng từ bỏ chủ nghĩa xã hội',
          'Thể hiện tư duy đổi mới, phù hợp với kinh tế thị trường, nhưng vẫn đảm bảo nguyên tắc Đảng và pháp luật',
          'Khuyến khích tham nhũng',
          'Chỉ áp dụng cho cán bộ cấp cao'
        ],
        correctAnswer: 1,
        explanation: 'Đây là tư duy đột phá, thừa nhận vai trò của kinh tế tư nhân, động viên đảng viên tham gia phát triển kinh tế nhưng vẫn đặt trong khuôn khổ Điều lệ Đảng và pháp luật Nhà nước.'
      }
    ]
  },
  {
    id: 'quiz-3-nhiem-vu-giai-phap',
    title: 'Nhiệm vụ và Giải pháp',
    description: 'Câu hỏi về các nhiệm vụ, giải pháp và nghị quyết sau Đại hội X',
    category: 'Nhiệm vụ',
    questions: [
      {
        id: 'q11',
        question: 'Quan điểm chỉ đạo về nông nghiệp, nông dân, nông thôn là gì?',
        options: [
          'Nông nghiệp không còn quan trọng trong thời kỳ công nghiệp hóa',
          'Nông nghiệp, nông dân, nông thôn có vị trí chiến lược trong công nghiệp hóa, hiện đại hóa',
          'Chỉ tập trung vào công nghiệp, bỏ qua nông nghiệp',
          'Nông nghiệp chỉ cần phát triển tự nhiên'
        ],
        correctAnswer: 1,
        explanation: 'Nông nghiệp, nông dân, nông thôn có vị trí chiến lược trong sự nghiệp công nghiệp hóa, hiện đại hóa.'
      },
      {
        id: 'q12',
        question: 'Nghị quyết số 17-NQ/TW ngày 1/8/2007 của Hội nghị Trung ương 5 khóa X nói về vấn đề gì?',
        options: [
          'Xây dựng Đảng',
          'Cải cách hành chính',
          'Phát triển kinh tế',
          'Giáo dục đào tạo'
        ],
        correctAnswer: 1,
        explanation: 'Nghị quyết số 17-NQ/TW về đẩy mạnh "Cải cách hành chính".'
      },
      {
        id: 'q13',
        question: 'Nghị quyết số 25-NQ/TW ngày 25/7/2008 của Hội nghị Trung ương 7 khóa X nói về vấn đề gì?',
        options: [
          'Công tác nông nghiệp',
          'Công tác thanh niên',
          'Công tác giáo dục',
          'Công tác quốc phòng'
        ],
        correctAnswer: 1,
        explanation: 'Nghị quyết về tăng cường sự lãnh đạo của Đảng đối với công tác thanh niên.'
      },
      {
        id: 'q14',
        question: 'Theo Nghị quyết 25, thanh niên được nhận định như thế nào?',
        options: [
          'Là tương lai của đất nước',
          'Là rường cột của nước nhà, chủ nhân tương lai, lực lượng xung kích',
          'Cần được đào tạo thêm',
          'Là nguồn lực dự trữ'
        ],
        correctAnswer: 1,
        explanation: '"Thanh niên là rường cột của nước nhà, chủ nhân tương lai của đất nước, là lực lượng xung kích trong xây dựng và bảo vệ Tổ quốc".'
      },
      {
        id: 'q15',
        question: 'Trung ương nhận thức như thế nào về trí thức?',
        options: [
          'Hiền tài là nguyên khí quốc gia',
          'Trí thức cần được quản lý chặt chẽ',
          'Trí thức không quan trọng bằng công nhân',
          'Trí thức là giai tầng trung gian'
        ],
        correctAnswer: 0,
        explanation: 'Nhận thức sâu sắc "hiền tài là nguyên khí quốc gia", Trung ương đã đầu tư xây dựng đội ngũ trí thức.'
      },
      {
        id: 'q15a',
        question: 'Khủng hoảng tài chính toàn cầu 2008 ảnh hưởng đến Việt Nam như thế nào?',
        options: [
          'Không có ảnh hưởng gì',
          'Việt Nam phải điều chỉnh chính sách tài khóa, tiền tệ, triển khai gói kích cầu để ổn định kinh tế',
          'Làm Việt Nam sụp đổ hoàn toàn',
          'Chỉ ảnh hưởng đến xuất khẩu'
        ],
        correctAnswer: 1,
        explanation: 'Khủng hoảng 2008 tác động mạnh đến xuất khẩu và tăng trưởng. Chính phủ đã triển khai gói kích cầu 1.000 tỷ đồng, điều chỉnh chính sách để ổn định kinh tế vĩ mô.'
      },
      {
        id: 'q15b',
        question: 'Vì sao nông nghiệp, nông dân, nông thôn lại được xác định có "vị trí chiến lược"?',
        options: [
          'Vì đa số dân số là nông dân',
          'Vì nông nghiệp là nền tảng an ninh lương thực, ổn định xã hội, thị trường nội địa lớn cho công nghiệp hóa',
          'Vì truyền thống văn hóa',
          'Vì áp lực quốc tế'
        ],
        correctAnswer: 1,
        explanation: 'Nông nghiệp đảm bảo an ninh lương thực, nông thôn là thị trường tiêu thụ lớn cho công nghiệp, nông dân chiếm đa số dân số - là nền tảng ổn định chính trị xã hội.'
      },
      {
        id: 'q15c',
        question: 'Liên hệ thực tiễn: Nghị quyết 25-NQ/TW về thanh niên (2008) có ý nghĩa gì trong bối cảnh hiện nay?',
        options: [
          'Đã lỗi thời, không còn phù hợp',
          'Vẫn có giá trị định hướng đào tạo, phát huy vai trò thanh niên trong công nghiệp hóa, chuyển đổi số',
          'Chỉ mang tính tuyên truyền',
          'Chỉ áp dụng cho Đoàn Thanh niên'
        ],
        correctAnswer: 1,
        explanation: 'Nghị quyết khẳng định thanh niên là lực lượng xung kích, nguồn nhân lực quan trọng. Trong bối cảnh chuyển đổi số, cách mạng công nghiệp 4.0, vai trò này càng quan trọng hơn.'
      }
    ]
  },
  {
    id: 'quiz-4-thanh-tuu',
    title: 'Thành tựu sau Đại hội X',
    description: 'Kiểm tra kiến thức về các thành tựu đạt được sau Đại hội X',
    category: 'Thành tựu',
    questions: [
      {
        id: 'q16',
        question: 'Việt Nam trở thành thành viên thứ bao nhiêu của WTO?',
        options: [
          'Thành viên thứ 140',
          'Thành viên thứ 150',
          'Thành viên thứ 160',
          'Thành viên thứ 170'
        ],
        correctAnswer: 1,
        explanation: 'Tháng 11/2006, Việt Nam chính thức trở thành thành viên thứ 150 của WTO.'
      },
      {
        id: 'q17',
        question: 'Việt Nam gia nhập WTO sau bao nhiêu năm đàm phán?',
        options: [
          'Hơn 5 năm',
          'Hơn 8 năm',
          'Hơn 10 năm',
          'Hơn 15 năm'
        ],
        correctAnswer: 2,
        explanation: 'Sau hơn 10 năm đàm phán, Việt Nam chính thức trở thành thành viên của WTO.'
      },
      {
        id: 'q18',
        question: 'Tuần lễ cao cấp APEC lần thứ 14 được tổ chức tại Việt Nam vào thời gian nào?',
        options: [
          '11/2005',
          '11/2006',
          '11/2007',
          '11/2008'
        ],
        correctAnswer: 1,
        explanation: 'Tháng 11/2006, Việt Nam đăng cai tổ chức thành công tuần lễ cao cấp APEC lần thứ 14.'
      },
      {
        id: 'q19',
        question: 'Đến năm 2010, Việt Nam có quan hệ thương mại đầu tư với bao nhiêu nước và vùng lãnh thổ?',
        options: [
          '180 nước',
          '200 nước',
          '230 nước',
          '250 nước'
        ],
        correctAnswer: 2,
        explanation: 'Đến năm 2010, quan hệ thương mại đầu tư với 230 nước và vùng lãnh thổ.'
      },
      {
        id: 'q20',
        question: 'Kiều hối về nước năm 2010 đạt bao nhiêu?',
        options: [
          '5 tỷ USD',
          '6 tỷ USD',
          '8 tỷ USD',
          '10 tỷ USD'
        ],
        correctAnswer: 2,
        explanation: 'Kiều hối về nước đạt 8 tỷ USD năm 2010.'
      },
      {
        id: 'q21',
        question: 'Tăng trưởng GDP bình quân giai đoạn 15 năm sau (2021-nay) là bao nhiêu?',
        options: [
          '4-5%/năm',
          '5-6%/năm',
          '6-7%/năm',
          '7-8%/năm'
        ],
        correctAnswer: 2,
        explanation: 'Tăng trưởng GDP bình quân 6-7%/năm trong giai đoạn này.'
      },
      {
        id: 'q22',
        question: 'GDP bình quân đầu người năm 2025 ước đạt bao nhiêu?',
        options: [
          'Trên 3.000 USD',
          'Trên 4.000 USD',
          'Trên 5.000 USD',
          'Trên 6.000 USD'
        ],
        correctAnswer: 2,
        explanation: 'GDP bình quân đầu người trên 5.000 USD, bước vào nhóm thu nhập trung bình cao.'
      },
      {
        id: 'q22a',
        question: 'So sánh tăng trưởng GDP năm 2007 (8.5%) với năm 2009 (5.3%), nguyên nhân chính của sự chênh lệch là gì?',
        options: [
          'Chính sách trong nước thất bại',
          'Tác động của khủng hoảng tài chính toàn cầu 2008',
          'Thiên tai nghiêm trọng',
          'Xung đột chính trị'
        ],
        correctAnswer: 1,
        explanation: 'Năm 2009 chịu tác động nặng nề của khủng hoảng tài chính 2008, xuất khẩu giảm, nhưng VN vẫn duy trì tăng trưởng dương (5.3%) nhờ chính sách linh hoạt và thị trường nội địa.'
      },
      {
        id: 'q22b',
        question: 'Ý nghĩa lịch sử của việc Việt Nam đăng cai APEC 2006 là gì?',
        options: [
          'Chỉ để tổ chức hội nghị',
          'Khẳng định vị thế Việt Nam trong khu vực châu Á - Thái Bình Dương, tạo uy tín quốc tế sau khi gia nhập WTO',
          'Thu hút khách du lịch',
          'Để phô trương sức mạnh quân sự'
        ],
        correctAnswer: 1,
        explanation: 'APEC 2006 diễn ra cùng thời điểm VN gia nhập WTO, khẳng định Việt Nam là thành viên tích cực của cộng đồng quốc tế, tăng uy tín và thu hút đầu tư.'
      },
      {
        id: 'q22c',
        question: 'Phân tích: Tại sao xuất khẩu VN năm 2010 đạt 71.6 tỷ USD là thành tựu đáng chú ý?',
        options: [
          'Vì con số này cao nhất thế giới',
          'Vì phục hồi mạnh sau khủng hoảng 2008, chứng tỏ sức bền của nền kinh tế và hiệu quả hội nhập WTO',
          'Vì nhận được viện trợ quốc tế',
          'Vì giá hàng hóa tăng'
        ],
        correctAnswer: 1,
        explanation: 'Chỉ sau 2 năm khủng hoảng (2008-2009), xuất khẩu phục hồi mạnh nhờ hội nhập WTO, mở rộng thị trường (230 nước), chứng tỏ sức bền và khả năng thích ứng của nền kinh tế.'
      },
      {
        id: 'q22d',
        question: 'Bài học nào từ giai đoạn Đại hội X có thể áp dụng cho hiện nay?',
        options: [
          'Không có bài học nào',
          'Tiếp tục đổi mới, hội nhập sâu rộng nhưng chủ động, linh hoạt; xây dựng Đảng trong sạch vững mạnh',
          'Đóng cửa, không hội nhập',
          'Chỉ tập trung phát triển kinh tế, bỏ qua chính trị'
        ],
        correctAnswer: 1,
        explanation: 'Bài học: Đổi mới toàn diện, hội nhập chủ động, linh hoạt ứng phó với biến động (như khủng hoảng 2008), đặt xây dựng Đảng làm then chốt - vẫn còn nguyên giá trị hiện nay.'
      }
    ]
  }
];
