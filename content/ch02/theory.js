COURSE[2].theory = [
  {
    "id": "tuyen-tinh",
    "title": "Từ đặc trưng đến đường hồi quy",
    "slides": [
      [
        2,
        1,
        9
      ],
      [
        2,
        17,
        18
      ]
    ],
    "ext": false,
    "body": [
      "Một mô hình hồi quy dự báo đại lượng liên tục. Thêm một đơn vị vào đặc trưng j làm dự báo tăng wⱼ nếu các đặc trưng khác cố định. Hệ số chặn b đặt mức dự báo tại gốc tọa độ. Trong không gian ba chiều, một mô hình hai đặc trưng tạo thành mặt phẳng.",
      "Gộp b vào vector trọng số bằng cách thêm đặc trưng hằng 1 cho từng mẫu. Khi dùng ma trận có mẫu theo hàng, cả tập dự báo là tích Xw. Slide 2.1 còn dùng mẫu theo cột nên công thức nhân xuất hiện dưới dạng chuyển vị."
    ],
    "formula": "\\hat y=w^\\top x+b=\\begin{bmatrix}b&w^\\top\\end{bmatrix}\\begin{bmatrix}1\\\\x\\end{bmatrix}",
    "example": "Với hệ số giá nhà trong slide, x = (50,2,8) cho dự báo 3×50/70 + 46×2/7 − 4×8/7 = 75/7 ≈ 10,71. Đây là giá theo đơn vị của bảng dữ liệu.",
    "trap": "Biến đích liên tục quyết định đây là hồi quy. Bias b dịch cả mặt phẳng, còn w thay đổi độ dốc.",
    "recall": "$\\hat y=b+\\sum_jw_jx_j$. Tăng một đơn vị đặc trưng j làm dự đoán đổi $w_j$ khi giữ các biến khác cố định.",
    "condition": "Đầu ra thực, biểu thức tuyến tính theo tham số. Thêm bias theo đúng quy ước train."
  },
  {
    "id": "binh-phuong",
    "title": "Sai số, MSE và nghiệm bình phương tối thiểu",
    "slides": [
      [
        2,
        10,
        16
      ]
    ],
    "ext": false,
    "body": [
      "Phần dư mang dấu. Cộng trực tiếp có thể làm lỗi âm dương triệt tiêu, nên dùng bình phương. Hàm bậc hai khả vi nhưng nhạy với ngoại lai. Nhân loss với hằng số dương giữ nguyên nghiệm, song đổi độ lớn gradient.",
      "Với X có mẫu theo hàng, đạo hàm bằng 0 cho phương trình chuẩn XᵀXw = Xᵀy. Khi các cột phụ thuộc tuyến tính, dùng giả nghịch đảo hoặc giải least squares bằng SVD. Hình học của nghiệm là phép chiếu y lên không gian cột của X."
    ],
    "formula": "J(w)=\\frac{\\|Xw-y\\|_2^2}{2N},\\quad \\nabla J=\\frac{X^\\top(Xw-y)}N,\\quad w^*=X^\\dagger y",
    "example": "Slide cân nặng dùng hệ số b ≈ −33,73541021, w ≈ 0,55920496. Với 155 cm, dự báo −33,7354 + 0,559205×155 ≈ 52,94. Với 160 cm được 55,74. So các dự báo với những hàng được giữ lại để đo lỗi ngoài mẫu.",
    "trap": "MSE của hai sai số 1 và −3 là (1+9)/2 = 5. RMSE bằng √5, có cùng đơn vị với y. Phân biệt giả nghịch đảo và nghịch đảo thông thường.",
    "recall": "MSE bằng tổng bình phương phần dư chia N. Với mẫu theo hàng, $\\nabla L=X^\\top(Xw-y)/N$ cho nửa MSE.",
    "condition": "Nghịch đảo trực tiếp cần đủ hạng cột. Nếu thiếu hạng, dùng giả nghịch đảo."
  },
  {
    "id": "khop",
    "title": "Đọc dấu hiệu thiếu khớp và quá khớp",
    "slides": [
      [
        3,
        1,
        10
      ],
      [
        3,
        14,
        14
      ]
    ],
    "ext": false,
    "body": [
      "Xét các đa thức có bậc tăng dần. Đường bậc thấp có thể bỏ sót xu hướng cong, khiến lỗi trên cả train lẫn dữ liệu mới cao. Đường bậc cao có thể đi sát từng điểm nhiễu, làm lỗi train rất nhỏ trong khi dự báo ở giữa các điểm dao động mạnh.",
      "Tăng độ phức tạp mở rộng tập hàm có thể chọn. Lỗi train tối ưu không tăng nếu lớp hàm cũ nằm trong lớp mới. Tổng quát hóa phụ thuộc nhiễu, cỡ mẫu và thiên lệch phân bố. So sánh lỗi bằng cùng thước đo và cùng quy trình tiền xử lý."
    ],
    "formula": "\\Delta_{\\rm gen}=E_{\\rm val}-E_{\\rm train}",
    "example": "Với cùng đơn vị MSE, mô hình A đạt train 24, validation 26; B đạt 4 và 5; C đạt 0,1 và 30. A có thể thiếu khớp, B phù hợp hơn, C có khoảng cách lớn báo hiệu quá khớp.",
    "trap": "Khoảng cách nhỏ chưa đủ để kết luận mô hình tốt. Phải đọc cả mức lỗi. Không dùng test để thử hàng chục bậc đa thức.",
    "recall": "So chênh lệch $E_\\mathrm{val}-E_\\mathrm{train}$ và mức tuyệt đối của hai lỗi.",
    "condition": "Hai lỗi cần cùng thước đo và hai tập đại diện cho cùng nhiệm vụ."
  },
  {
    "id": "validation",
    "title": "Validation và kiểm định chéo",
    "slides": [
      [
        3,
        11,
        13
      ],
      [
        3,
        15,
        17
      ]
    ],
    "ext": false,
    "body": [
      "Giữ riêng test trước, chia dữ liệu phát triển thành train và validation. Dùng train để học tham số, dùng validation để chọn bậc đa thức hoặc λ. K-fold thay một lần chia bằng K lượt, mỗi mẫu được đánh giá một lần.",
      "Mỗi lượt phải fit lại bước chuẩn hóa và mô hình trên K−1 fold. Sau khi chốt cấu hình, có thể fit lại trên toàn bộ dữ liệu phát triển rồi đo một lần trên test. Nếu mẫu có quan hệ theo nhóm hoặc theo thời gian, quy tắc chia cũng phải tôn trọng quan hệ đó."
    ],
    "formula": "\\bar E_{\\rm CV}=\\frac1K\\sum_{k=1}^K E_k",
    "example": "Với 100 điểm và K=5, mỗi lượt train 80, validation 20. Nếu 5 lỗi là 2,3,4,2,4 thì CV trung bình bằng 15/5 = 3. Thử 3 cấu hình cần 15 lượt fit, chưa tính fit cuối.",
    "trap": "Chọn cấu hình theo validation nhỏ nhất với loss. Accuracy là điểm càng lớn càng tốt. Tách test khỏi toàn bộ vòng chọn.",
    "recall": "K fold, H cấu hình → KH lượt fit để chọn, thêm một lượt fit cấu hình cuối.",
    "condition": "Mọi biến đổi học từ dữ liệu cũng phải fit bên trong fold train."
  },
  {
    "id": "phat",
    "title": "Early stopping, LASSO và Ridge",
    "slides": [
      [
        3,
        18,
        24
      ]
    ],
    "ext": false,
    "body": [
      "Thêm một giá phải trả cho hệ số lớn giúp hạn chế nghiệm nhạy với nhiễu. λ điều khiển đánh đổi. Chuẩn hóa đặc trưng trước khi so kích thước hệ số, thường miễn phạt hệ số chặn.",
      "Đường đồng mức loss chạm miền L1 hình thoi có thể chạm ở đỉnh trên trục, làm một hệ số bằng đúng 0. Miền L2 là hình tròn hai chiều với biên trơn nên thường co các hệ số liên tục về gần 0. Early stopping hạn chế thời gian đi theo các hướng quá khớp."
    ],
    "formula": "\\min_w J(w)+\\lambda\\sum_j|w_j|\\quad\\text{hoặc}\\quad\\min_w J(w)+\\lambda\\sum_jw_j^2",
    "example": "Nếu validation loss theo epoch là 8 → 5 → 3 → 3,4 → 4, lưu trọng số epoch 3. Dừng theo patience cho phép dao động ngắn.",
    "trap": "λ quá lớn có thể gây thiếu khớp. LASSO có thể chọn biến, Ridge hợp khi nhiều biến tương quan cùng có tín hiệu.",
    "table": [
      "Các cách hạn chế độ phức tạp",
      [
        "Cách",
        "Điều khiển",
        "Tác động"
      ],
      [
        "Early stopping",
        "Epoch tốt nhất trên validation",
        "Giới hạn quãng đường tối ưu"
      ],
      [
        "LASSO",
        "Phạt L1",
        "Có thể cho nghiệm thưa"
      ],
      [
        "Ridge",
        "Phạt L2 bình phương",
        "Co hệ số và ổn định nghiệm"
      ]
    ],
    "recall": "LASSO cộng $\\lambda\\sum|w_j|$, Ridge cộng $\\lambda\\sum w_j^2$. Early stopping lưu epoch tốt nhất.",
    "condition": "Dùng cùng thang đặc trưng để so độ phạt và dùng validation để chọn λ hoặc epoch."
  }
];
