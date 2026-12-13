COURSE[2].quiz = [
  {
    "id": "1.8",
    "label": "BT 1.8",
    "topic": "binh-phuong",
    "prompt": "Hàm mất mát nào thường dùng cho hồi quy?",
    "options": [
      {
        "text": "Cross-entropy",
        "why": "Đo độ phù hợp của xác suất dự đoán lớp."
      },
      {
        "text": "Hinge loss",
        "why": "Phạt vi phạm lề trong phân loại."
      },
      {
        "text": "Mean Squared Error",
        "why": "Bình phương sai lệch số rồi lấy trung bình nên sai lệch lớn bị phạt mạnh."
      },
      {
        "text": "Accuracy",
        "why": "Đếm dự đoán đúng nhãn rời rạc."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 4
  },
  {
    "id": "1.11",
    "label": "BT 1.11",
    "topic": "khop",
    "prompt": "Khi nào mô hình bị overfitting?",
    "options": [
      {
        "text": "Quá đơn giản, bỏ sót quy luật",
        "why": "Mô hình quá đơn giản bỏ sót cả quy luật chính và thường sai ngay trên train. Đó là dấu hiệu thiếu khớp."
      },
      {
        "text": "Học cả nhiễu của tập train, dự đoán kém trên dữ liệu mới",
        "why": "Khoảng cách giữa lỗi huấn luyện thấp và lỗi ngoài mẫu cao báo hiệu tổng quát hóa kém."
      },
      {
        "text": "Tập train quá nhỏ nên không thể học",
        "why": "Ít mẫu làm tăng nguy cơ nhưng không định nghĩa hiện tượng."
      },
      {
        "text": "Learning rate quá cao gây phân kỳ",
        "why": "Đây là lỗi tối ưu hóa."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 4
  },
  {
    "id": "2.1",
    "label": "BT 2.1",
    "topic": "tuyen-tinh",
    "prompt": "Mục tiêu của Linear Regression là gì?",
    "options": [
      {
        "text": "Phân loại dữ liệu",
        "why": "Phân loại trả về nhãn."
      },
      {
        "text": "Dự báo giá trị liên tục",
        "why": "Hàm dự đoán trả về một số thực theo tổ hợp tuyến tính của đặc trưng."
      },
      {
        "text": "Giảm số lượng dữ liệu",
        "why": "Huấn luyện không nhằm loại mẫu."
      },
      {
        "text": "Tăng số chiều dữ liệu",
        "why": "Tạo đặc trưng là tiền xử lý."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6
  },
  {
    "id": "2.2",
    "label": "BT 2.2",
    "topic": "tuyen-tinh",
    "prompt": "Hồi quy tuyến tính đơn theo biến x có dạng nào?",
    "options": [
      {
        "text": "y = wx² + b",
        "why": "Đây là hàm bậc hai theo x."
      },
      {
        "text": "y = wx + b",
        "why": "Đường thẳng có độ dốc w và tung độ gốc b."
      },
      {
        "text": "y = ln(x + b)",
        "why": "Logarit làm quan hệ phi tuyến theo x."
      },
      {
        "text": "y = exp(wx + b)",
        "why": "Hàm mũ không phải đường thẳng theo x."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6
  },
  {
    "id": "2.3",
    "label": "BT 2.3",
    "topic": "tuyen-tinh",
    "prompt": "Trong hồi quy tuyến tính, w biểu diễn gì?",
    "options": [
      {
        "text": "Sai số mô hình",
        "why": "Sai số là hiệu giữa dự đoán và quan sát."
      },
      {
        "text": "Trọng số các đặc trưng",
        "why": "Mỗi hệ số cho biết dự đoán thay đổi bao nhiêu khi đặc trưng tương ứng tăng một đơn vị, các biến khác giữ cố định."
      },
      {
        "text": "Số lượng dữ liệu",
        "why": "Đó là kích thước N của tập mẫu."
      },
      {
        "text": "Giá trị đầu ra",
        "why": "Đầu ra được tính từ w, x và b."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6
  },
  {
    "id": "2.4",
    "label": "BT 2.4",
    "topic": "tuyen-tinh",
    "prompt": "Tham số b thường được gọi là gì?",
    "options": [
      {
        "text": "Weight",
        "why": "Trong ký hiệu tách riêng, w nhân với đặc trưng."
      },
      {
        "text": "Learning rate",
        "why": "Tốc độ học điều khiển bước tối ưu."
      },
      {
        "text": "Bias (intercept)",
        "why": "Khi các x bằng 0, dự đoán bằng b."
      },
      {
        "text": "Loss function",
        "why": "Hàm mất mát đo sai lệch."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 6
  },
  {
    "id": "2.5",
    "label": "BT 2.5",
    "topic": "binh-phuong",
    "prompt": "Loss phổ biến của Linear Regression là gì?",
    "options": [
      {
        "text": "Cross-entropy",
        "why": "Dùng với xác suất lớp."
      },
      {
        "text": "MSE",
        "why": "Trung bình các bình phương phần dư cho mục tiêu bình phương tối thiểu."
      },
      {
        "text": "Accuracy",
        "why": "Là tỷ lệ đúng trong phân loại."
      },
      {
        "text": "Hinge loss",
        "why": "Gắn với điều kiện lề của bộ phân loại."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6
  },
  {
    "id": "2.6",
    "label": "BT 2.6",
    "topic": "binh-phuong",
    "prompt": "Trong huấn luyện hồi quy bằng bình phương tối thiểu, ta muốn làm gì?",
    "options": [
      {
        "text": "Tối thiểu hóa MSE",
        "why": "Chọn w và b sao cho tổng bình phương phần dư nhỏ nhất, chia N giữ nguyên nghiệm."
      },
      {
        "text": "Tối đa hóa MSE",
        "why": "Sẽ làm dự đoán xa nhãn thật hơn."
      },
      {
        "text": "Tăng số đặc trưng",
        "why": "Không phải biến tối ưu của bài toán đã cho."
      },
      {
        "text": "Giảm kích thước dữ liệu",
        "why": "Không thuộc mục tiêu sai số."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 7
  },
  {
    "id": "2.7",
    "label": "BT 2.7",
    "topic": "khop",
    "prompt": "Training error là gì?",
    "options": [
      {
        "text": "Sai số trên tập huấn luyện",
        "why": "Đánh giá trên chính các điểm dùng để khớp tham số."
      },
      {
        "text": "Sai số trên tập kiểm tra",
        "why": "Chấm trên các điểm giữ riêng cho kiểm tra sẽ cho test error. Training error phải lấy trung bình trên những điểm dùng để fit."
      },
      {
        "text": "Sai số trên validation",
        "why": "Đây là validation error."
      },
      {
        "text": "Sai số trung bình toàn bộ dữ liệu",
        "why": "Có thể bao gồm cả mẫu chưa dùng để huấn luyện."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 7
  },
  {
    "id": "2.8",
    "label": "BT 2.8",
    "topic": "validation",
    "prompt": "Test error được tính trên tập nào?",
    "options": [
      {
        "text": "Training set",
        "why": "Đã tham gia ước lượng tham số."
      },
      {
        "text": "Validation set",
        "why": "Dùng để so sánh cấu hình."
      },
      {
        "text": "Test set",
        "why": "Tập giữ riêng đến khi mô hình và quy trình đã chốt."
      },
      {
        "text": "Toàn bộ dữ liệu",
        "why": "Trộn cả dữ liệu đã học làm sai ý nghĩa đánh giá ngoài mẫu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 7
  },
  {
    "id": "2.9",
    "label": "BT 2.9",
    "topic": "khop",
    "prompt": "Cặp sai số nào thường báo hiệu quá khớp?",
    "options": [
      {
        "text": "Train cao, test thấp",
        "why": "Không biểu hiện ghi nhớ tập train."
      },
      {
        "text": "Train thấp, test cao",
        "why": "Mô hình khớp cả đặc thù của train, khó dự đoán ngoài mẫu."
      },
      {
        "text": "Train cao, test cao",
        "why": "Gợi ý thiếu khớp nếu cả hai cao so với chuẩn."
      },
      {
        "text": "Train thấp, test thấp",
        "why": "Gợi ý khớp dữ liệu và tổng quát tốt."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 7
  },
  {
    "id": "2.10",
    "label": "BT 2.10",
    "topic": "khop",
    "prompt": "Cặp sai số nào thường báo hiệu thiếu khớp?",
    "options": [
      {
        "text": "Train thấp, test cao",
        "why": "Điển hình của quá khớp."
      },
      {
        "text": "Train cao, test cao",
        "why": "Mô hình chưa nắm được quy luật ngay cả trên tập đã học."
      },
      {
        "text": "Train thấp, test thấp",
        "why": "Không có dấu hiệu thiếu năng lực mô hình."
      },
      {
        "text": "Train cao, test thấp",
        "why": "Không phải mẫu hình điển hình của thiếu khớp."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 7
  },
  {
    "id": "2.11",
    "label": "BT 2.11",
    "topic": "khop",
    "prompt": "Khi tăng độ phức tạp mô hình, training error thường thay đổi thế nào?",
    "options": [
      {
        "text": "Không đổi",
        "why": "Có thể bằng nhau nhưng mô hình linh hoạt thường khớp tốt hơn."
      },
      {
        "text": "Dao động ngẫu nhiên",
        "why": "Không mô tả xu hướng khi tối ưu trên cùng dữ liệu."
      },
      {
        "text": "Tăng",
        "why": "Nếu lớp mô hình mới chứa lớp cũ, nghiệm cũ vẫn khả thi."
      },
      {
        "text": "Giảm",
        "why": "Lớp hàm rộng hơn có thể giảm lỗi huấn luyện tối ưu, hoặc giữ bằng nếu đã tối ưu."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 7
  },
  {
    "id": "2.12",
    "label": "BT 2.12",
    "topic": "validation",
    "prompt": "Validation được dùng để làm gì?",
    "options": [
      {
        "text": "Giảm số đặc trưng",
        "why": "Có thể so sánh cách chọn biến nhưng validation tự nó không xóa biến."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Tham số chuẩn hóa được học trên train."
      },
      {
        "text": "Tăng kích thước dữ liệu",
        "why": "Chia tập không sinh mẫu mới."
      },
      {
        "text": "Đánh giá khả năng tổng quát hóa để chọn mô hình",
        "why": "So các cấu hình trên mẫu không dùng để khớp tham số."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 8
  },
  {
    "id": "2.13",
    "label": "BT 2.13",
    "topic": "validation",
    "prompt": "Sau khi giữ riêng test set, validation set thường lấy từ đâu?",
    "options": [
      {
        "text": "Test set",
        "why": "Tái sử dụng test gây thiên lệch khi chọn cấu hình."
      },
      {
        "text": "Toàn bộ dữ liệu kể cả test",
        "why": "Làm mất tập đánh giá độc lập."
      },
      {
        "text": "Training set ban đầu",
        "why": "Tách một phần dữ liệu phát triển làm validation trước khi fit."
      },
      {
        "text": "Dữ liệu mới bắt buộc phải thu thêm",
        "why": "Có thể tách ngay từ dữ liệu phát triển."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 8
  },
  {
    "id": "2.14",
    "label": "BT 2.14",
    "topic": "validation",
    "prompt": "Trong các mô hình ứng viên, nên chọn theo tiêu chí nào?",
    "options": [
      {
        "text": "Validation error lớn nhất",
        "why": "Sai lệch lớn báo hiệu kém hơn."
      },
      {
        "text": "Training error lớn nhất",
        "why": "Không tối ưu cả khả năng khớp."
      },
      {
        "text": "Validation error nhỏ nhất",
        "why": "Dùng cùng thước đo trên dữ liệu giữ lại để chọn cấu hình."
      },
      {
        "text": "Test error lớn nhất",
        "why": "Không dùng test để chọn và lỗi lớn cũng không tốt."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 8
  },
  {
    "id": "2.15",
    "label": "BT 2.15",
    "topic": "validation",
    "prompt": "Trong K-fold cross-validation, dữ liệu được chia thành gì?",
    "options": [
      {
        "text": "2 phần",
        "why": "Hai fold chỉ là trường hợp đặc biệt K=2. K có thể là 5, 10 hoặc một giá trị thích hợp khác."
      },
      {
        "text": "3 phần",
        "why": "Ba fold chỉ ứng với K=3. K-fold tổng quát dùng số phần do người làm thí nghiệm chọn."
      },
      {
        "text": "K phần có kích thước bằng hoặc gần bằng nhau",
        "why": "Nếu N không chia hết cho K thì kích thước chênh tối đa một mẫu theo cách chia đều."
      },
      {
        "text": "N phần ngẫu nhiên",
        "why": "Tương ứng trường hợp đặc biệt LOOCV khi K = N."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 8
  },
  {
    "id": "2.16",
    "label": "BT 2.16",
    "topic": "validation",
    "prompt": "Mỗi lượt K-fold để chọn cấu hình sử dụng dữ liệu thế nào?",
    "options": [
      {
        "text": "Train toàn bộ",
        "why": "Không còn mẫu độc lập trong lượt."
      },
      {
        "text": "Một fold làm validation",
        "why": "Huấn luyện trên K−1 fold, đánh giá fold còn lại rồi luân phiên."
      },
      {
        "text": "Một fold làm test cuối cùng",
        "why": "Fold dùng lặp lại để chọn mô hình, tập test cuối giữ độc lập."
      },
      {
        "text": "Không cần validation",
        "why": "Thiếu điểm để so sánh các cấu hình."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 8
  },
  {
    "id": "2.17",
    "label": "BT 2.17",
    "topic": "validation",
    "prompt": "Cross-validation đặc biệt hữu ích khi nào?",
    "options": [
      {
        "text": "Có rất nhiều dữ liệu",
        "why": "Chia một lần có thể đã đủ ổn định và rẻ hơn."
      },
      {
        "text": "Dữ liệu ít",
        "why": "Mọi mẫu được đánh giá một lần và góp phần train ở các lượt khác."
      },
      {
        "text": "Không có nhiễu",
        "why": "CV không yêu cầu dữ liệu hết nhiễu."
      },
      {
        "text": "Chỉ có một đặc trưng",
        "why": "Số đặc trưng không quyết định việc dùng CV."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 8
  },
  {
    "id": "2.18",
    "label": "BT 2.18",
    "topic": "phat",
    "prompt": "Regularization nhằm mục đích chính gì?",
    "options": [
      {
        "text": "Tăng lượng dữ liệu",
        "why": "Phạt tham số không sinh thêm quan sát."
      },
      {
        "text": "Giảm độ phức tạp hiệu dụng",
        "why": "Phạt hệ số lớn để hạn chế các nghiệm quá nhạy với train."
      },
      {
        "text": "Tăng số tham số",
        "why": "Kích thước vector trọng số có thể giữ nguyên."
      },
      {
        "text": "Loại bỏ training set",
        "why": "Vẫn cần dữ liệu để tính hàm mất mát."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 9
  },
  {
    "id": "2.19",
    "label": "BT 2.19",
    "topic": "phat",
    "prompt": "Trong early stopping, khi nào nên dừng?",
    "options": [
      {
        "text": "Khi test error giảm",
        "why": "Test cần độc lập với quyết định dừng."
      },
      {
        "text": "Khi epoch bằng 0",
        "why": "Mô hình chưa có cơ hội học."
      },
      {
        "text": "Khi training error tăng",
        "why": "Tín hiệu lựa chọn dùng validation và có thể có nhiễu."
      },
      {
        "text": "Khi validation error có xu hướng tăng",
        "why": "Theo dõi số lượt không cải thiện và phục hồi trọng số ở validation tốt nhất."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 9
  },
  {
    "id": "2.20",
    "label": "BT 2.20",
    "topic": "phat",
    "prompt": "Regularized loss tối ưu điều gì?",
    "options": [
      {
        "text": "Chỉ training error",
        "why": "Bỏ qua ràng buộc độ phức tạp."
      },
      {
        "text": "Chỉ số hạng phạt",
        "why": "Có thể thu được hệ số 0 dù dự đoán rất kém."
      },
      {
        "text": "Loss dữ liệu kết hợp với số hạng phạt",
        "why": "Tối thiểu hóa tổng L + λΩ, cân bằng độ khớp và độ lớn tham số."
      },
      {
        "text": "Tăng số feature",
        "why": "Không phải mục tiêu của hàm phạt."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 9
  }
];
