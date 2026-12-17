COURSE[3].quiz = [
  {
    "id": "1.7",
    "label": "BT 1.7",
    "topic": "gd",
    "prompt": "Trong cập nhật w ← w − η∇L(w), η là gì?",
    "options": [
      {
        "text": "Gradient",
        "why": "Gradient là vector ∇L."
      },
      {
        "text": "Số vòng lặp",
        "why": "Số lần cập nhật thể hiện ở chỉ số t. η là hệ số nhân trực tiếp vào vector gradient trong mỗi bước."
      },
      {
        "text": "Tốc độ học",
        "why": "η nhân gradient để điều chỉnh độ dài bước."
      },
      {
        "text": "Giá trị loss",
        "why": "Loss là vô hướng L(w)."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 4,
    "note": "Bản in thiếu ký hiệu gradient trong công thức. Phép cập nhật đúng dùng đạo hàm của hàm mất mát."
  },
  {
    "id": "1.18",
    "label": "BT 1.18",
    "topic": "gd",
    "prompt": "Tốc độ học quá lớn thường gây điều gì?",
    "options": [
      {
        "text": "Loss giảm đều",
        "why": "Chỉ có thể kỳ vọng với bước đủ nhỏ trên hàm trơn."
      },
      {
        "text": "Loss dao động mạnh hoặc phân kỳ",
        "why": "Bước lớn vượt cực tiểu, có thể ngày càng xa nghiệm."
      },
      {
        "text": "Tự điều chỉnh η",
        "why": "GD cơ bản dùng η đã đặt."
      },
      {
        "text": "Chuyển sang underfitting",
        "why": "Thiếu khớp và mất ổn định tối ưu là hai hiện tượng khác nhau."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 5
  },
  {
    "id": "3.1",
    "label": "BT 3.1",
    "topic": "gd",
    "prompt": "Gradient Descent chủ yếu dùng để làm gì?",
    "options": [
      {
        "text": "Giảm chiều",
        "why": "Đây là mục tiêu của PCA."
      },
      {
        "text": "Tối ưu hàm mục tiêu bằng cách tìm cực tiểu",
        "why": "Đi theo hướng giảm cục bộ của hàm khả vi."
      },
      {
        "text": "Phân cụm",
        "why": "Phân cụm là nhiệm vụ học, GD là công cụ tối ưu."
      },
      {
        "text": "Trực quan hóa",
        "why": "GD trả về tham số đã cập nhật."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 10
  },
  {
    "id": "3.2",
    "label": "BT 3.2",
    "topic": "gd",
    "prompt": "η điều khiển gì trong Gradient Descent?",
    "options": [
      {
        "text": "Số mẫu",
        "why": "Số mẫu N ảnh hưởng cách tính trung bình loss. Tham số η điều khiển độ dài bước sau khi có gradient."
      },
      {
        "text": "Số vòng lặp",
        "why": "Số lần cập nhật có thể được đặt riêng."
      },
      {
        "text": "Kích thước bước cập nhật",
        "why": "Độ dời bằng η lần chuẩn gradient."
      },
      {
        "text": "Độ chính xác",
        "why": "Accuracy là thước đo dự đoán."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 10
  },
  {
    "id": "3.3",
    "label": "BT 3.3",
    "topic": "gd",
    "prompt": "Công thức cập nhật tham số của Gradient Descent?",
    "options": [
      {
        "text": "w ← w + η∇L",
        "why": "Dấu cộng đi lên theo gradient."
      },
      {
        "text": "w ← η∇L",
        "why": "Bỏ mất vị trí hiện tại và sai dấu."
      },
      {
        "text": "w ← w − η∇L",
        "why": "Trừ gradient nhân tốc độ học để bước xuống."
      },
      {
        "text": "w ← ∇L",
        "why": "Đây chỉ là gán giá trị gradient."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 10
  },
  {
    "id": "3.4",
    "label": "BT 3.4",
    "topic": "gd",
    "prompt": "Điều kiện dừng thường dùng là gì?",
    "options": [
      {
        "text": "Gradient xấp xỉ 0",
        "why": "Chuẩn gradient dưới ngưỡng cho biết đang gần điểm dừng."
      },
      {
        "text": "Dữ liệu huấn luyện hết",
        "why": "Có thể tiếp tục epoch mới."
      },
      {
        "text": "Sai số bằng 1",
        "why": "Không có ngưỡng 1 phổ quát cho loss."
      },
      {
        "text": "Learning rate bằng 0",
        "why": "Sẽ đứng yên ngay cả khi chưa đạt nghiệm."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 10
  },
  {
    "id": "3.5",
    "label": "BT 3.5",
    "topic": "gd",
    "prompt": "Nếu η dương nhưng quá nhỏ thì sao?",
    "options": [
      {
        "text": "Phân kỳ",
        "why": "Bước quá lớn mới thường gây mất ổn định."
      },
      {
        "text": "Hội tụ chậm",
        "why": "Mỗi cập nhật chỉ dịch một đoạn rất ngắn."
      },
      {
        "text": "Không cập nhật",
        "why": "Vẫn có cập nhật nếu gradient và η khác 0."
      },
      {
        "text": "Luôn tìm tối ưu toàn cục",
        "why": "Hàm không lồi có thể có nhiều điểm dừng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 10
  },
  {
    "id": "3.6",
    "label": "BT 3.6",
    "topic": "gd",
    "prompt": "Nếu learning rate quá lớn thì sao?",
    "options": [
      {
        "text": "Luôn hội tụ chậm",
        "why": "Với $f(x)=x^2/2$, η=3 cho $x_{t+1}=-2x_t$. Từ điểm khác 0, độ lớn x tăng gấp đôi mỗi lượt."
      },
      {
        "text": "Không ảnh hưởng",
        "why": "Độ dài thay đổi là $\\eta\\|\\nabla f\\|$. Nhân η lên 10 lần sẽ nhân độ dài của chính bước đó lên 10 nếu gradient giữ nguyên."
      },
      {
        "text": "Có thể dao động và bỏ qua điểm tối ưu",
        "why": "Ví dụ f=x², η>1 khiến độ lớn x tăng qua từng lượt."
      },
      {
        "text": "Gradient luôn bằng 0",
        "why": "Gradient do hàm và vị trí quyết định."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 10
  },
  {
    "id": "3.7",
    "label": "BT 3.7",
    "topic": "batch",
    "prompt": "Batch GD dùng dữ liệu nào cho một cập nhật?",
    "options": [
      {
        "text": "Một mẫu",
        "why": "Mỗi cập nhật chỉ dùng một mẫu thuộc SGD cổ điển. BGD tính trung bình gradient trên toàn tập trước khi cập nhật."
      },
      {
        "text": "Một mini-batch",
        "why": "Đây là MBGD khi batch nhỏ hơn N."
      },
      {
        "text": "Toàn bộ tập huấn luyện",
        "why": "Lấy trung bình gradient trên đủ N mẫu."
      },
      {
        "text": "Chỉ dữ liệu test",
        "why": "Test dành cho đánh giá."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11
  },
  {
    "id": "3.8",
    "label": "BT 3.8",
    "topic": "batch",
    "prompt": "Với chi phí mỗi mẫu cố định, một cập nhật Batch GD có độ phức tạp nào?",
    "options": [
      {
        "text": "O(1)",
        "why": "Không thể đọc đủ N mẫu với chi phí hằng."
      },
      {
        "text": "O(log N)",
        "why": "Không thực hiện tìm kiếm nhị phân."
      },
      {
        "text": "O(N)",
        "why": "Tính N đóng góp gradient rồi lấy trung bình."
      },
      {
        "text": "O(N²)",
        "why": "Không cần so từng cặp mẫu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11
  },
  {
    "id": "3.9",
    "label": "BT 3.9",
    "topic": "batch",
    "prompt": "SGD cổ điển cập nhật dựa trên gì?",
    "options": [
      {
        "text": "Toàn bộ dữ liệu",
        "why": "Tính gradient trên toàn bộ N mẫu trước mỗi lần đổi w là full-batch GD. SGD một mẫu có thể đổi w tới N lần mỗi epoch."
      },
      {
        "text": "Một mẫu ngẫu nhiên",
        "why": "Gradient mẫu là ước lượng gradient toàn tập khi lấy mẫu đều."
      },
      {
        "text": "Một mini-batch nhiều mẫu",
        "why": "Đây là mini-batch GD."
      },
      {
        "text": "Tập kiểm tra",
        "why": "Dẫn tới rò rỉ đánh giá."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 11
  },
  {
    "id": "3.10",
    "label": "BT 3.10",
    "topic": "batch",
    "prompt": "Ưu điểm nổi bật của SGD?",
    "options": [
      {
        "text": "Luôn đạt tối ưu toàn cục",
        "why": "Còn phụ thuộc loss, lịch bước và giả thiết hội tụ."
      },
      {
        "text": "Chi phí cập nhật thấp",
        "why": "Mỗi bước chỉ cần một mẫu nên phù hợp dữ liệu đến liên tục."
      },
      {
        "text": "Không cần tốc độ học",
        "why": "Vẫn phải điều khiển độ dài bước."
      },
      {
        "text": "Không phụ thuộc dữ liệu",
        "why": "Gradient chính là hàm của mẫu đang xét."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 11
  },
  {
    "id": "3.11",
    "label": "BT 3.11",
    "topic": "batch",
    "prompt": "Mini-batch GD kết hợp ưu điểm của hai cách nào?",
    "options": [
      {
        "text": "KNN và SVM",
        "why": "Đây là hai mô hình phân loại."
      },
      {
        "text": "SGD và cây quyết định",
        "why": "Cây thường chọn phép chia rời rạc."
      },
      {
        "text": "Batch GD và SGD",
        "why": "Trung bình trên nhóm nhỏ làm giảm nhiễu và tận dụng vector hóa."
      },
      {
        "text": "PCA và K-means",
        "why": "Đây là hai kỹ thuật không giám sát."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11
  },
  {
    "id": "3.12",
    "label": "BT 3.12",
    "topic": "pla",
    "prompt": "Ai đề xuất Perceptron?",
    "options": [
      {
        "text": "Geoffrey Hinton",
        "why": "Gắn với nghiên cứu mạng nhiều tầng."
      },
      {
        "text": "Yann LeCun",
        "why": "Gắn với mạng tích chập."
      },
      {
        "text": "Frank Rosenblatt",
        "why": "Ông đề xuất mô hình perceptron và quy tắc học dựa trên lỗi phân lớp."
      },
      {
        "text": "Andrew Ng",
        "why": "Không phải tác giả của Perceptron."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11
  },
  {
    "id": "3.13",
    "label": "BT 3.13",
    "topic": "pla",
    "prompt": "Perceptron nguyên thủy giải bài toán nào?",
    "options": [
      {
        "text": "Hồi quy tuyến tính",
        "why": "Hồi quy tuyến tính trả một số thực. PLA nguyên thủy lấy dấu điểm số để trả một trong hai nhãn."
      },
      {
        "text": "Phân lớp nhị phân",
        "why": "Một siêu phẳng chia không gian thành hai nửa tương ứng ±1."
      },
      {
        "text": "Phân cụm",
        "why": "PLA cần nhãn khi cập nhật."
      },
      {
        "text": "Giảm chiều",
        "why": "Không tối ưu khả năng bảo toàn thông tin khi chiếu."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 11
  },
  {
    "id": "3.14",
    "label": "BT 3.14",
    "topic": "pla",
    "prompt": "Với bias đã gộp, nhãn của x dựa trên gì?",
    "options": [
      {
        "text": "Khoảng cách Euclid",
        "why": "Độ lớn khoảng cách không chỉ ra phía của mặt phân cách."
      },
      {
        "text": "Dấu của wᵀx",
        "why": "Dương hoặc âm tương ứng hai nửa không gian."
      },
      {
        "text": "Giá trị trung bình",
        "why": "PLA không so điểm với trung bình lớp."
      },
      {
        "text": "Hàm sigmoid",
        "why": "Đây là ánh xạ xác suất logistic."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 12
  },
  {
    "id": "3.15",
    "label": "BT 3.15",
    "topic": "pla",
    "prompt": "Với mẫu dự đoán sai, η=1 và nhãn y∈{−1,+1}, chọn cập nhật PLA.",
    "options": [
      {
        "text": "w ← w − yx",
        "why": "Làm giảm điểm có dấu đúng của mẫu."
      },
      {
        "text": "w ← yxw",
        "why": "Tích này không có dạng cập nhật vector của PLA."
      },
      {
        "text": "w ← w + yw",
        "why": "Thiếu thông tin đặc trưng x."
      },
      {
        "text": "w ← w + yx",
        "why": "Điểm có dấu mới tăng thêm y²xᵀx = ‖x‖²."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 12
  },
  {
    "id": "3.16",
    "label": "BT 3.16",
    "topic": "pla",
    "prompt": "Điều kiện dữ liệu để định lý hội tụ PLA áp dụng?",
    "options": [
      {
        "text": "Phân tách tuyến tính được",
        "why": "Tồn tại siêu phẳng phân đúng với lề dương trên tập hữu hạn."
      },
      {
        "text": "Lớp cân bằng",
        "why": "Hai lớp cân bằng vẫn có thể là XOR."
      },
      {
        "text": "Dữ liệu chuẩn hóa",
        "why": "Chuẩn hóa không làm XOR tách tuyến tính."
      },
      {
        "text": "Learning rate nhỏ",
        "why": "Giảm bước không tạo ra siêu phẳng phân tách."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 12
  },
  {
    "id": "3.19",
    "label": "BT 3.19",
    "topic": "batch",
    "prompt": "Với 50.000 mẫu và nhu cầu cập nhật trực tuyến, chọn phương pháp nào?",
    "options": [
      {
        "text": "Batch GD",
        "why": "Chờ đủ toàn tập mới cập nhật."
      },
      {
        "text": "PLA với η=0",
        "why": "Trọng số không thay đổi."
      },
      {
        "text": "Giải đạo hàm bằng 0",
        "why": "Giải lại phương trình toàn cục không thuận tiện cho dòng dữ liệu."
      },
      {
        "text": "SGD",
        "why": "Có thể tiếp nhận một mẫu và cập nhật ngay."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 12
  },
  {
    "id": "3.20",
    "label": "BT 3.20",
    "topic": "batch",
    "prompt": "N=1000, mini-batch k=50. Một epoch có bao nhiêu cập nhật?",
    "options": [
      {
        "text": "50",
        "why": "Đây là số mẫu mỗi nhóm."
      },
      {
        "text": "1000",
        "why": "Là số bước của SGD batch 1."
      },
      {
        "text": "500",
        "why": "$1000/2=500$ cập nhật chỉ xảy ra nếu batch có hai mẫu. Đề cho batch gồm 50 mẫu."
      },
      {
        "text": "20",
        "why": "1000/50 = 20 nhóm, mỗi nhóm cập nhật một lần."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 12
  },
  {
    "id": "4.1",
    "label": "BT 4.1",
    "topic": "mlp",
    "prompt": "Trong nơ-ron nhân tạo, x₁,…,xₘ là gì?",
    "options": [
      {
        "text": "Trọng số",
        "why": "Các trọng số $w_i$ nhân với giá trị đầu vào. Chính $x_i$ là dữ kiện nhận từ mẫu hay từ tầng trước."
      },
      {
        "text": "Đầu vào",
        "why": "Mỗi xᵢ là một giá trị được đưa vào phép tổng có trọng số."
      },
      {
        "text": "Bias",
        "why": "Bias là số hạng cộng b."
      },
      {
        "text": "Đầu ra",
        "why": "Đầu ra xuất hiện sau phép kích hoạt."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 15
  },
  {
    "id": "4.2",
    "label": "BT 4.2",
    "topic": "mlp",
    "prompt": "Trong nơ-ron, wᵢ biểu diễn gì?",
    "options": [
      {
        "text": "Đầu vào",
        "why": "$x_i$ thay đổi theo mẫu. $w_i$ là hệ số mà quá trình huấn luyện điều chỉnh để thay đổi ảnh hưởng của đầu vào đó."
      },
      {
        "text": "Sai số",
        "why": "Sai số phụ thuộc nhãn và dự đoán."
      },
      {
        "text": "Trọng số kết nối",
        "why": "wᵢ nhân xᵢ, điều chỉnh đóng góp của đầu vào i."
      },
      {
        "text": "Đầu ra",
        "why": "Được tính sau khi cộng các đóng góp."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 15
  },
  {
    "id": "4.3",
    "label": "BT 4.3",
    "topic": "mlp",
    "prompt": "Bias thường dùng để làm gì?",
    "options": [
      {
        "text": "Tăng số mẫu",
        "why": "Bias không tạo dữ liệu."
      },
      {
        "text": "Dịch chuyển ngưỡng kích hoạt",
        "why": "Cộng b vào wᵀx giúp vị trí kích hoạt lệch khỏi gốc."
      },
      {
        "text": "Giảm số nơ-ron",
        "why": "Số nơ-ron do kiến trúc quy định."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa dùng thống kê đặc trưng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 15
  },
  {
    "id": "4.4",
    "label": "BT 4.4",
    "topic": "mlp",
    "prompt": "Tầng nào tiếp nhận trực tiếp dữ liệu bên ngoài?",
    "options": [
      {
        "text": "Hidden layer",
        "why": "Nhận tín hiệu từ tầng trước."
      },
      {
        "text": "Output layer",
        "why": "Output layer nhận biểu diễn từ tầng trước và tạo dự đoán cuối. Dữ liệu ngoài đi vào qua input layer."
      },
      {
        "text": "Input layer",
        "why": "Biểu diễn vector đặc trưng quan sát được."
      },
      {
        "text": "Activation layer",
        "why": "Thực hiện biến đổi phi tuyến."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 15
  },
  {
    "id": "4.5",
    "label": "BT 4.5",
    "topic": "mlp",
    "prompt": "Tầng nào cho dự đoán cuối?",
    "options": [
      {
        "text": "Input layer",
        "why": "Input layer mang các đặc trưng của mẫu. Muốn có dự đoán cuối phải thực hiện tiếp các phép biến đổi tới tầng output."
      },
      {
        "text": "Hidden layer",
        "why": "Tạo biểu diễn trung gian."
      },
      {
        "text": "Output layer",
        "why": "Trả về giá trị, xác suất hay vector điểm tùy nhiệm vụ."
      },
      {
        "text": "Bias layer",
        "why": "Bias là tham số cộng, không phải tầng dự đoán."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 15
  },
  {
    "id": "4.6",
    "label": "BT 4.6",
    "topic": "mlp",
    "prompt": "Tầng ẩn là tầng nào?",
    "options": [
      {
        "text": "Giữa đầu vào và đầu ra",
        "why": "Trung gian biến đổi biểu diễn trước khi dự đoán."
      },
      {
        "text": "Tạo kết quả cuối",
        "why": "Vai trò tạo kết quả cuối thuộc tầng output. Tầng ẩn cung cấp các biểu diễn trung gian cho tầng phía sau."
      },
      {
        "text": "Nhận trực tiếp dữ liệu thay cho input",
        "why": "Đề hỏi vai trò của tầng input."
      },
      {
        "text": "Chỉ chứa bias",
        "why": "Tầng ẩn có trọng số và kích hoạt."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 15
  },
  {
    "id": "4.7",
    "label": "BT 4.7",
    "topic": "mlp",
    "prompt": "Vì sao có tên “tầng ẩn”?",
    "options": [
      {
        "text": "Không có nơ-ron",
        "why": "Tầng có nhiều đơn vị tính."
      },
      {
        "text": "Giá trị trung gian không phải đầu vào hoặc nhãn quan sát trực tiếp",
        "why": "Giá trị do mạng suy ra và có thể đọc khi chạy forward."
      },
      {
        "text": "Giá trị luôn bằng 0",
        "why": "Kích hoạt phụ thuộc dữ liệu và trọng số."
      },
      {
        "text": "Không tham gia tính toán",
        "why": "Chính tầng này biến đổi biểu diễn."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 16
  },
  {
    "id": "4.8",
    "label": "BT 4.8",
    "topic": "mlp",
    "prompt": "Vai trò chính của tầng ẩn là gì?",
    "options": [
      {
        "text": "Lưu trữ dữ liệu train",
        "why": "Tham số mã hóa quy luật, không phải kho chứa mẫu."
      },
      {
        "text": "Học và trích xuất đặc trưng",
        "why": "Nhiều tầng có thể kết hợp các tín hiệu đơn giản thành đặc trưng phức hợp."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Có thể là một phép riêng, không phải định nghĩa tầng ẩn."
      },
      {
        "text": "Chia dữ liệu thành cụm",
        "why": "MLP không mặc định thực hiện phân cụm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 16
  },
  {
    "id": "4.9",
    "label": "BT 4.9",
    "topic": "mlp",
    "prompt": "hidden_layer_sizes=(3,2) nghĩa là gì?",
    "options": [
      {
        "text": "Một tầng có 5 nơ-ron",
        "why": "Tuple mô tả số nơ-ron từng tầng."
      },
      {
        "text": "Hai tầng đầu ra",
        "why": "Tham số chỉ mô tả tầng ẩn."
      },
      {
        "text": "Ba tầng ẩn",
        "why": "Số tầng bằng độ dài tuple, là 2."
      },
      {
        "text": "Hai tầng ẩn lần lượt có 3 và 2 nơ-ron",
        "why": "Mỗi phần tử là độ rộng của một tầng theo thứ tự forward."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 16
  },
  {
    "id": "4.10",
    "label": "BT 4.10",
    "topic": "mlp",
    "prompt": "Mục đích sử dụng nhiều tầng ẩn có kích hoạt phi tuyến?",
    "options": [
      {
        "text": "Học quan hệ phi tuyến phức tạp",
        "why": "Hợp thành các phép biến đổi cho phép biểu diễn phân cấp."
      },
      {
        "text": "Giảm số trọng số",
        "why": "Thêm tầng thường thêm tham số."
      },
      {
        "text": "Loại bỏ toàn bộ nhiễu",
        "why": "Mạng sâu còn có thể khớp nhiễu."
      },
      {
        "text": "Giảm kích thước dữ liệu",
        "why": "Độ rộng biểu diễn có thể tăng hoặc giảm."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 16
  },
  {
    "id": "4.11",
    "label": "BT 4.11",
    "topic": "mlp",
    "prompt": "Nếu mọi tầng ẩn dùng f(x)=x, thêm tầng sẽ ra sao?",
    "options": [
      {
        "text": "Luôn tăng accuracy",
        "why": "Không có bảo đảm tăng chất lượng."
      },
      {
        "text": "Giảm số trọng số",
        "why": "Thêm ma trận thường làm tăng số tham số."
      },
      {
        "text": "Loại bỏ overfitting",
        "why": "Nội dung dữ liệu và regularization vẫn quan trọng."
      },
      {
        "text": "Không tăng khả năng biểu diễn phi tuyến",
        "why": "W₂(W₁x+b₁)+b₂ vẫn là một ánh xạ affine."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 16
  },
  {
    "id": "4.12",
    "label": "BT 4.12",
    "topic": "mlp",
    "prompt": "Tầng kết nối đầy đủ có 3 đầu vào, 5 nơ-ron và không tính bias. Có bao nhiêu trọng số?",
    "options": [
      {
        "text": "8",
        "why": "Đây là cộng số đầu vào và đầu ra."
      },
      {
        "text": "10",
        "why": "Thiếu một đầu vào của mỗi nơ-ron."
      },
      {
        "text": "15",
        "why": "Mỗi nơ-ron có 3 kết nối, 5×3=15."
      },
      {
        "text": "20",
        "why": "Chỉ đúng nếu tính thêm 5 bias."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 16
  },
  {
    "id": "4.13",
    "label": "BT 4.13",
    "topic": "forward",
    "prompt": "Forward propagation thực hiện nhiệm vụ nào?",
    "options": [
      {
        "text": "Tính gradient",
        "why": "Đạo hàm thường tính trong backward."
      },
      {
        "text": "Tính đầu ra từ đầu vào",
        "why": "Lần lượt nhân trọng số, cộng bias và kích hoạt qua các tầng."
      },
      {
        "text": "Cập nhật trọng số",
        "why": "Đó là bước optimizer sau khi có gradient."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Đây là bước tiền xử lý riêng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 17
  },
  {
    "id": "4.14",
    "label": "BT 4.14",
    "topic": "backprop",
    "prompt": "Hàm mất mát được dùng để làm gì?",
    "options": [
      {
        "text": "Đo sai khác giữa dự đoán và giá trị thật",
        "why": "Loss tạo mục tiêu vô hướng để tính gradient."
      },
      {
        "text": "Tăng số nơ-ron",
        "why": "Kiến trúc quyết định số nơ-ron."
      },
      {
        "text": "Giảm kích thước dữ liệu",
        "why": "Loss không nén đầu vào."
      },
      {
        "text": "Tạo dữ liệu mới",
        "why": "Đây không phải chức năng của loss."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 17
  },
  {
    "id": "4.15",
    "label": "BT 4.15",
    "topic": "backprop",
    "prompt": "Backpropagation được dùng để làm gì?",
    "options": [
      {
        "text": "Tính đầu ra mạng",
        "why": "Tính đầu ra đi từ input qua từng tầng bằng forward propagation. Backprop cần đầu ra đã tính để truyền đạo hàm loss."
      },
      {
        "text": "Tính gradient của loss theo tham số",
        "why": "Quy tắc dây chuyền tái dùng đạo hàm từ tầng sau."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Không phải phép truyền gradient."
      },
      {
        "text": "Tăng số tầng",
        "why": "Đồ thị tính toán được giữ cố định."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 17
  },
  {
    "id": "4.16",
    "label": "BT 4.16",
    "topic": "backprop",
    "prompt": "Trong backpropagation, tín hiệu sai số đi theo hướng nào?",
    "options": [
      {
        "text": "Input đến output",
        "why": "Chiều từ input đến output dùng khi suy ra các kích hoạt. Để tính gradient, quy tắc dây chuyền truyền từ loss về phía tham số đầu."
      },
      {
        "text": "Input đến hidden",
        "why": "Chỉ là đoạn đầu forward."
      },
      {
        "text": "Output về input",
        "why": "Đi ngược đồ thị qua từng tầng để tính đạo hàm cục bộ."
      },
      {
        "text": "Ngẫu nhiên",
        "why": "Thứ tự do quan hệ phụ thuộc của đồ thị quyết định."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 17
  },
  {
    "id": "4.17",
    "label": "BT 4.17",
    "topic": "backprop",
    "prompt": "Vai trò của Gradient Descent khi huấn luyện mạng?",
    "options": [
      {
        "text": "Cập nhật trọng số nhằm giảm loss",
        "why": "Dùng gradient do backprop tính để di chuyển ngược hướng tăng."
      },
      {
        "text": "Tăng số mẫu",
        "why": "Bộ dữ liệu vẫn gồm các mẫu ban đầu. GD thay đổi trọng số theo hướng giảm loss trên những mẫu ấy."
      },
      {
        "text": "Chia cụm",
        "why": "Đây là nhiệm vụ phân cụm."
      },
      {
        "text": "Chuẩn hóa",
        "why": "GD cập nhật tham số chứ không chuẩn hóa đặc trưng."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 17
  },
  {
    "id": "4.18",
    "label": "BT 4.18",
    "topic": "backprop",
    "prompt": "Mục tiêu tối ưu khi huấn luyện mạng là gì?",
    "options": [
      {
        "text": "Tăng số tầng",
        "why": "Kiến trúc có thể giữ cố định."
      },
      {
        "text": "Tăng số trọng số",
        "why": "Không phải mục tiêu tối ưu."
      },
      {
        "text": "Giảm giá trị hàm mất mát",
        "why": "Đổi tham số để dự đoán phù hợp nhãn, theo dõi validation để kiểm soát quá khớp."
      },
      {
        "text": "Tăng số mẫu",
        "why": "Thu thập dữ liệu khác với tối ưu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 17
  },
  {
    "id": "4.19",
    "label": "BT 4.19",
    "topic": "forward",
    "prompt": "Mạng 2–2–1 dùng ReLU, không bias, $x=\\begin{bmatrix}1\\\\2\\end{bmatrix}$, $W^{(1)}=I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$, $W^{(2)}=\\begin{bmatrix}1&1\\end{bmatrix}$. Đầu ra là bao nhiêu?",
    "options": [
      {
        "text": "1",
        "why": "Chỉ lấy phần tử đầu của tầng ẩn."
      },
      {
        "text": "2",
        "why": "Chỉ lấy phần tử thứ hai."
      },
      {
        "text": "3",
        "why": "I₂x=(1,2)ᵀ, ReLU giữ cả hai, tích [1,1](1,2)ᵀ=1+2=3."
      },
      {
        "text": "4",
        "why": "Không có hệ số 2 nhân tọa độ thứ hai."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 18
  },
  {
    "id": "4.20",
    "label": "BT 4.20",
    "topic": "backprop",
    "prompt": "Mạng 2–2–1 với $x=\\begin{bmatrix}1\\\\2\\end{bmatrix}$, $W^{(1)}=I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$, $W^{(2)}=\\begin{bmatrix}1&1\\end{bmatrix}$, bias 0, ReLU, y=5 và J=½(y−ŷ)². Tính gradient theo W⁽²⁾.",
    "options": [
      {
        "text": "[2,4]",
        "why": "Đạo hàm theo dự đoán là $\\hat y-y=3-5=-2$. Dùng $y-\\hat y=2$ tạo [2,4] và đảo dấu cả hai phần tử."
      },
      {
        "text": "[1,2]",
        "why": "Mới có kích hoạt tầng ẩn, thiếu đạo hàm loss."
      },
      {
        "text": "[−1,−2]",
        "why": "Sai hệ số, đạo hàm ½(ŷ−y)² bằng ŷ−y."
      },
      {
        "text": "[−2,−4]",
        "why": "Forward được ŷ=3, δ=3−5=−2. Nhân δ với hàng [1,2] cho [−2,−4]."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 18
  }
];
