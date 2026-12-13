COURSE[7].quiz = [
  {
    "id": "8.1",
    "label": "BT 8.1",
    "topic": "ket-hop",
    "prompt": "Ý tưởng chính của ensemble learning là gì?",
    "options": [
      {
        "text": "Chỉ dùng một mô hình phức tạp",
        "why": "Đó là một estimator đơn."
      },
      {
        "text": "Kết hợp nhiều mô hình con để cải thiện dự đoán",
        "why": "Các mô hình có sai số khác nhau có thể bù lỗi khi phối hợp."
      },
      {
        "text": "Tăng số đặc trưng",
        "why": "Không bắt buộc thay đổi số chiều."
      },
      {
        "text": "Giảm tập huấn luyện để tránh quá khớp",
        "why": "Mục tiêu chính là cách phối hợp dự đoán."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 34
  },
  {
    "id": "8.2",
    "label": "BT 8.2",
    "topic": "bootstrap",
    "prompt": "Bootstrapping chuẩn với tập N quan sát là gì?",
    "options": [
      {
        "text": "Lấy mẫu không hoàn lại",
        "why": "Chọn đủ N không hoàn lại chỉ tạo hoán vị."
      },
      {
        "text": "Lấy ngẫu nhiên N lần có hoàn lại",
        "why": "Một quan sát có thể xuất hiện nhiều lần, một quan sát khác bị bỏ sót."
      },
      {
        "text": "Thêm nhiễu vào mẫu",
        "why": "Đây là tăng cường dữ liệu."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Thay thang đo không tạo mẫu tái lấy."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 34
  },
  {
    "id": "8.3",
    "label": "BT 8.3",
    "topic": "bootstrap",
    "prompt": "Xác suất một mẫu gốc vắng khỏi bootstrap kích thước n khi n lớn gần bằng bao nhiêu?",
    "options": [
      {
        "text": "0,5",
        "why": "Không phải tỷ lệ bỏ qua cố định một nửa."
      },
      {
        "text": "0,632",
        "why": "Đây là xác suất xuất hiện ít nhất một lần."
      },
      {
        "text": "0,368",
        "why": "Một lần bỏ qua có xác suất 1−1/n. Sau n lần là (1−1/n)ⁿ tiến đến e⁻¹≈0,367879."
      },
      {
        "text": "0,1",
        "why": "Không khớp giới hạn tính từ n lần rút."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 34
  },
  {
    "id": "8.4",
    "label": "BT 8.4",
    "topic": "ket-hop",
    "prompt": "Trong bagging, các mô hình con được huấn luyện thế nào?",
    "options": [
      {
        "text": "Tuần tự trên lỗi mô hình trước",
        "why": "Huấn luyện nối tiếp để sửa lỗi vòng trước là boosting. Mỗi mô hình trong bagging có thể fit riêng trên mẫu bootstrap của mình."
      },
      {
        "text": "Độc lập trên đúng cùng một tập mẫu",
        "why": "Thiếu biến thiên do bootstrap."
      },
      {
        "text": "Độc lập về quy trình trên các mẫu bootstrap khác nhau",
        "why": "Có thể fit song song, dù dự đoán có thể còn tương quan."
      },
      {
        "text": "Đồng thời chia sẻ trọng số",
        "why": "Mỗi estimator có tham số riêng."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 35
  },
  {
    "id": "8.5",
    "label": "BT 8.5",
    "topic": "ket-hop",
    "prompt": "Bagging hiệu quả nhất trong giảm thành phần sai số nào?",
    "options": [
      {
        "text": "Bias",
        "why": "Không phải tác động chính của trung bình hóa."
      },
      {
        "text": "Variance",
        "why": "Trung bình các dự đoán ít tương quan làm giảm nhạy với mẫu train."
      },
      {
        "text": "Nhiễu bất khả quy",
        "why": "Đến từ quá trình sinh dữ liệu."
      },
      {
        "text": "Bias và variance bằng nhau",
        "why": "Không có quy luật cân bằng như vậy."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35
  },
  {
    "id": "8.6",
    "label": "BT 8.6",
    "topic": "rung",
    "prompt": "Random Forest chọn ngẫu nhiên tập đặc trưng ở mỗi nút để làm gì?",
    "options": [
      {
        "text": "Tăng accuracy mỗi cây",
        "why": "Cây riêng thậm chí có thể yếu đi."
      },
      {
        "text": "Giảm tương quan giữa các cây",
        "why": "Tránh mọi cây đều chọn cùng biến mạnh ở gốc."
      },
      {
        "text": "Giảm bắt buộc số cây",
        "why": "Số cây là tham số riêng."
      },
      {
        "text": "Chỉ nhằm dự đoán nhanh hơn",
        "why": "Mục tiêu thống kê chính là đa dạng hóa cây."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35
  },
  {
    "id": "8.7",
    "label": "BT 8.7",
    "topic": "rung",
    "prompt": "Thường thử bao nhiêu đặc trưng ở một nút của Random Forest phân loại với p biến?",
    "options": [
      {
        "text": "p",
        "why": "Duyệt tất cả, giống cây thường ở bước này."
      },
      {
        "text": "Khoảng √p",
        "why": "Ví dụ p=100 thì thử khoảng 10 biến ngẫu nhiên tại nút."
      },
      {
        "text": "Luôn log₂p",
        "why": "Đây là một lựa chọn khác, không phải quy tắc đang hỏi."
      },
      {
        "text": "p/3",
        "why": "Là một kinh nghiệm khác thường nhắc trong hồi quy."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35
  },
  {
    "id": "8.8",
    "label": "BT 8.8",
    "topic": "rung",
    "prompt": "Ước lượng lỗi out-of-bag được tính bằng cách nào?",
    "options": [
      {
        "text": "Lỗi train của toàn bộ rừng",
        "why": "Có cây đã học chính mẫu đang đánh giá."
      },
      {
        "text": "Tập dữ liệu không được dùng trong một lần bootstrap",
        "why": "Đó là tập OOB của riêng cây, chưa mô tả cách tính lỗi."
      },
      {
        "text": "Với mỗi quan sát, chỉ dùng các cây đã bỏ nó khỏi bootstrap để dự đoán",
        "why": "Gộp các dự đoán ngoài túi rồi đối chiếu nhãn thật."
      },
      {
        "text": "Dùng một kỹ thuật chọn đặc trưng",
        "why": "OOB liên quan lấy mẫu quan sát."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 35,
    "note": "B mô tả tập OOB của một mẫu bootstrap. Đề luyện làm rõ rằng câu hỏi hướng đến phương pháp ước lượng lỗi, tương ứng C trong bảng in."
  },
  {
    "id": "8.9",
    "label": "BT 8.9",
    "topic": "ket-hop",
    "prompt": "Trong bagging hồi quy, dự đoán cuối thường là gì?",
    "options": [
      {
        "text": "Trung vị",
        "why": "Là biến thể tổng hợp bền vững, không phải cách chuẩn."
      },
      {
        "text": "Trung bình các dự đoán thành phần",
        "why": "Cộng B giá trị và chia B."
      },
      {
        "text": "Biểu quyết đa số",
        "why": "Áp dụng điển hình cho nhãn lớp."
      },
      {
        "text": "Dự đoán cây đầu",
        "why": "Bỏ mất thông tin các cây còn lại."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35
  },
  {
    "id": "8.10",
    "label": "BT 8.10",
    "topic": "ada",
    "prompt": "Các mô hình boosting được huấn luyện thế nào?",
    "options": [
      {
        "text": "Độc lập",
        "why": "Mô hình sau cần biết dự đoán/lỗi trước."
      },
      {
        "text": "Song song hoàn toàn",
        "why": "Có phụ thuộc giữa các vòng."
      },
      {
        "text": "Tuần tự, mô hình sau sửa lỗi hoặc phần còn thiếu của tổ hợp hiện tại",
        "why": "Mỗi vòng thêm một thành phần vào bộ dự đoán."
      },
      {
        "text": "Trên cùng một bootstrap bắt buộc",
        "why": "Boosting không định nghĩa bằng bootstrap."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 35
  },
  {
    "id": "8.11",
    "label": "BT 8.11",
    "topic": "ada",
    "prompt": "Trong AdaBoost, sau mỗi vòng đại lượng nào được cập nhật để học vòng sau?",
    "options": [
      {
        "text": "Nhãn thật",
        "why": "Không đổi nhãn mục tiêu."
      },
      {
        "text": "Trọng số các mẫu huấn luyện",
        "why": "Mẫu bị sai tăng trọng số tương đối, rồi chuẩn hóa tổng bằng 1."
      },
      {
        "text": "Số đặc trưng",
        "why": "Không cần đổi chiều X."
      },
      {
        "text": "Hàm mất mát",
        "why": "Dạng exponential loss cố định trong thuật toán chuẩn."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36
  },
  {
    "id": "8.12",
    "label": "BT 8.12",
    "topic": "ada",
    "prompt": "Với α=½ ln((1−ε)/ε) và ε=0,1, α xấp xỉ bao nhiêu?",
    "options": [
      {
        "text": "0",
        "why": "Muốn α=0 cần tỷ số $(1-\\epsilon)/\\epsilon=1$, tức ε=0,5. Trường hợp ε=0,1 cho log của 9 dương."
      },
      {
        "text": "1,1",
        "why": "(1−0,1)/0,1=9; ½ ln9≈1,0986."
      },
      {
        "text": "2,2",
        "why": "$\\ln(9)\\approx2.197$ mới là log tỷ số. AdaBoost nhị phân theo quy ước của đề còn nhân 1/2."
      },
      {
        "text": "0,5",
        "why": "Đây là ngưỡng lỗi đoán ngẫu nhiên, không phải α."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36
  },
  {
    "id": "8.13",
    "label": "BT 8.13",
    "topic": "ada",
    "prompt": "Điều kiện để thêm một weak learner có trọng số dương trong AdaBoost nhị phân?",
    "options": [
      {
        "text": "ε>0,5",
        "why": "Nếu ε>0,5 thì $(1-\\epsilon)/\\epsilon<1$ và α âm. Learner dự đoán kém hơn đoán ngẫu nhiên theo phân bố trọng số."
      },
      {
        "text": "ε<0,5",
        "why": "Bộ học tốt hơn đoán ngẫu nhiên theo trọng số. Nếu ε=0, xử lý riêng và dừng."
      },
      {
        "text": "ε=1",
        "why": "Tất cả mẫu bị dự đoán sai."
      },
      {
        "text": "Không phụ thuộc ε",
        "why": "Trọng số phiếu được tính trực tiếp từ ε."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36
  },
  {
    "id": "8.14",
    "label": "BT 8.14",
    "topic": "gradient-boost",
    "prompt": "Gradient Boosting khác AdaBoost cơ bản ở đâu?",
    "options": [
      {
        "text": "Dùng bagging",
        "why": "Cây ở vòng sau dùng thông tin từ dự đoán hiện tại, nên Gradient Boosting vẫn phải huấn luyện tuần tự."
      },
      {
        "text": "Khớp hướng giảm của hàm mất mát; với bình phương là phần dư",
        "why": "Có thể áp dụng cho nhiều loss khả vi."
      },
      {
        "text": "Chỉ dùng hồi quy",
        "why": "Cũng có gradient boosting phân loại."
      },
      {
        "text": "Không điều chỉnh trọng số",
        "why": "Cách diễn đạt này bỏ qua mục tiêu và bước cập nhật hàm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36
  },
  {
    "id": "8.15",
    "label": "BT 8.15",
    "topic": "gradient-boost",
    "prompt": "Với squared loss, cây mới trong Gradient Boosting khớp gì?",
    "options": [
      {
        "text": "Nhãn y ban đầu ở mọi vòng",
        "why": "Bỏ qua những gì tổ hợp đã học."
      },
      {
        "text": "Trọng số mẫu",
        "why": "Đây không phải đích hồi quy ở bước này."
      },
      {
        "text": "Phần dư y−F trước đó",
        "why": "Đạo hàm âm của ½(y−F)² theo F bằng y−F."
      },
      {
        "text": "Đặc trưng ngẫu nhiên",
        "why": "Đặc trưng là đầu vào, không phải giá trị đích."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 36
  },
  {
    "id": "8.16",
    "label": "BT 8.16",
    "topic": "rung",
    "prompt": "Vì sao rừng thường ít quá khớp hơn một cây sâu?",
    "options": [
      {
        "text": "Vì dùng ít cây hơn",
        "why": "Rừng thường có nhiều cây hơn mô hình cây đơn. Phương sai giảm nhờ lấy trung bình các dự đoán có sai số chưa hoàn toàn đồng biến."
      },
      {
        "text": "Trung bình nhiều cây và ngẫu nhiên hóa giảm phương sai",
        "why": "Lỗi không hoàn toàn đồng biến nên có thể bù trừ."
      },
      {
        "text": "Vì luôn dùng mọi đặc trưng tại mỗi nút",
        "why": "RF thường lấy tập con biến."
      },
      {
        "text": "Vì luôn cắt tỉa tất cả cây",
        "why": "Có thể dùng cây sâu mà vẫn giảm phương sai nhờ tổ hợp."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36
  },
  {
    "id": "8.17",
    "label": "BT 8.17",
    "topic": "gradient-boost",
    "prompt": "XGBoost là cải tiến của họ nào?",
    "options": [
      {
        "text": "Random Forest",
        "why": "RF dựa vào bagging và chọn biến ngẫu nhiên."
      },
      {
        "text": "Bagging",
        "why": "Các bước của XGBoost phụ thuộc tổ hợp đã có."
      },
      {
        "text": "Gradient Boosting",
        "why": "Dùng đạo hàm bậc một/bậc hai cùng phạt độ phức tạp cây."
      },
      {
        "text": "AdaBoost",
        "why": "Không dựa trên đúng quy tắc cập nhật trọng số mẫu của AdaBoost."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 36
  },
  {
    "id": "8.18",
    "label": "BT 8.18",
    "topic": "rung",
    "prompt": "Lỗi OOB có thể đảm nhiệm vai trò nào khi ước lượng lỗi tổng quát?",
    "options": [
      {
        "text": "Thay tập train",
        "why": "Vẫn cần train để dựng cây."
      },
      {
        "text": "Ước lượng hiệu năng ngoài mẫu như một tập giữ lại nội bộ",
        "why": "Dự đoán mỗi mẫu chỉ bằng cây chưa thấy nó. Nếu đã chọn mô hình theo OOB, vẫn nên có đánh giá độc lập cuối."
      },
      {
        "text": "Thay dữ liệu thô",
        "why": "Cần cả đặc trưng và nhãn gốc để tính lỗi."
      },
      {
        "text": "Thay ma trận nhầm lẫn",
        "why": "Có thể lập ma trận từ các dự đoán OOB."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 37
  },
  {
    "id": "8.19",
    "label": "BT 8.19",
    "topic": "rung",
    "prompt": "Xu hướng thường gặp khi tăng số cây của Random Forest đủ lớn?",
    "options": [
      {
        "text": "Overfit nhanh chỉ vì thêm cây",
        "why": "Thêm cây chủ yếu ổn định trung bình."
      },
      {
        "text": "Lỗi OOB luôn tăng",
        "why": "Không có quy luật tăng."
      },
      {
        "text": "Lỗi tổng quát thường giảm rồi ổn định",
        "why": "Trung bình hội tụ khi số cây tăng. Điểm lỗi đo hữu hạn vẫn có thể dao động nhỏ."
      },
      {
        "text": "Phương sai tổ hợp tăng mạnh",
        "why": "Lấy trung bình làm giảm phần phương sai do lấy mẫu cây."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 37
  },
  {
    "id": "8.20",
    "label": "BT 8.20",
    "topic": "ket-hop",
    "prompt": "Base learner có bias thấp và variance cao. Bagging chủ yếu giúp gì?",
    "options": [
      {
        "text": "Giảm riêng bias",
        "why": "Trung bình hóa chủ yếu xử lý dao động."
      },
      {
        "text": "Tăng bias để giảm variance bắt buộc",
        "why": "Không cần tăng bias trong lập luận trung bình hóa."
      },
      {
        "text": "Giảm variance, bias thường gần giữ nguyên",
        "why": "Cùng kỳ vọng nhưng dao động giữa các estimator được trung bình bớt."
      },
      {
        "text": "Tăng cả bias và variance",
        "why": "Trái với tác động kỳ vọng của bagging."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 37
  }
];
