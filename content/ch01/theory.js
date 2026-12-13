COURSE[1].theory = [
  {
    "id": "hoc",
    "title": "Học từ kinh nghiệm",
    "slides": [
      [
        1,
        1,
        15
      ],
      [
        1,
        35,
        36
      ]
    ],
    "ext": false,
    "body": [
      "Một hệ học máy dùng kinh nghiệm để thay đổi cách thực hiện nhiệm vụ. Nêu rõ T (nhiệm vụ), E (kinh nghiệm) và P (thước đo) trước khi chọn thuật toán. Với chữ số viết tay, T là gán nhãn 0–9, E là ảnh đã ghi nhãn, P là tỷ lệ đúng trên người viết chưa gặp.",
      "Từ xe tự hành, gắn thẻ ảnh, trợ lý ảo đến gợi ý sản phẩm, đầu vào và tiêu chí sai có ý nghĩa khác nhau. Dự đoán quan tâm chất lượng trên mẫu mới. Suy diễn còn hỏi một đặc trưng liên hệ với kết quả thế nào. Một tương quan học được tự nó chưa xác lập quan hệ nhân quả.",
      "Quy trình thực nghiệm gồm đặt mục tiêu, lấy mẫu, tách dữ liệu, học tham số rồi đánh giá. Python hỗ trợ biểu diễn và kiểm tra lại phép tính. Thi vấn đáp cuối kỳ chiếm 50% điểm môn học."
    ],
    "formula": "\\hat y=f_\\theta(x),\\qquad \\hat R(f)=\\frac1N\\sum_{i=1}^N\\ell(f(x_i),y_i)",
    "example": "Nếu bộ nhận dạng đúng 92 trong 100 ảnh mới thì accuracy là 0,92. Đo lại với cùng giao thức sau khi bổ sung dữ liệu huấn luyện mới cho biết chất lượng có cải thiện hay không.",
    "trap": "Tăng CPU chỉ rút ngắn thời gian chạy. Khi gặp câu hỏi “hệ có học không?”, chỉ ra phần kinh nghiệm làm P thay đổi trên T.",
    "recall": "Đặt T, E, P. Nếu chọn accuracy, lấy số dự đoán đúng chia N.",
    "condition": "Đo cùng nhiệm vụ, cùng thước đo và trên mẫu đại diện."
  },
  {
    "id": "kieu-hoc",
    "title": "Các kiểu học và mục tiêu đầu ra",
    "slides": [
      [
        1,
        16,
        26
      ]
    ],
    "ext": false,
    "body": [
      "Học có giám sát nhận các cặp (x, y). Kiểu y quyết định nhiệm vụ. Giá nhà là một số, nên dùng hồi quy. Nhãn thư rác là một lớp, nên dùng phân loại. Một mã lớp viết bằng số vẫn là đại lượng phân loại.",
      "Học không giám sát chỉ cần X. K-means chia nhóm bằng khoảng cách. PCA tìm hệ tọa độ ít chiều giữ phần biến thiên quan trọng. Giảm chiều có thể làm mất một tín hiệu dự báo nhỏ nhưng hữu ích.",
      "Học bán giám sát phối hợp ít điểm có nhãn với nhiều điểm chưa gắn nhãn. Học tăng cường chọn hành động qua tương tác, đánh giá bằng phần thưởng tích lũy."
    ],
    "formula": "\\mathcal D_{\\rm sup}=\\{(x_i,y_i)\\}_{i=1}^N,\\qquad \\mathcal D_{\\rm unsup}=\\{x_i\\}_{i=1}^N",
    "example": "Một ngân hàng có lịch sử giao dịch. Dự báo số tiền là hồi quy, dự báo gian lận là phân loại, tìm nhóm khách có hành vi gần nhau là phân cụm. Cùng X nhưng câu hỏi và tín hiệu học khác nhau.",
    "trap": "Kiểm tra nhãn nào thực sự được cung cấp trong khi fit. Mã cụm tạo sau khi chạy K-means không biến nó thành học có giám sát.",
    "table": [
      "Chọn cách học",
      [
        "Tín hiệu",
        "Thuật toán/ví dụ",
        "Đầu ra"
      ],
      [
        "Có nhãn",
        "Cây quyết định",
        "Một lớp hoặc giá trị"
      ],
      [
        "Chưa có nhãn",
        "DBSCAN / PCA",
        "Nhóm mật độ / tọa độ"
      ],
      [
        "Một ít nhãn",
        "Bán giám sát",
        "Bộ dự đoán"
      ],
      [
        "Phần thưởng",
        "Tác tử chơi cờ",
        "Chính sách hành động"
      ]
    ],
    "recall": "Có y dạng số liên tục → hồi quy. Có y dạng lớp → phân loại. Chỉ có X → tìm cấu trúc.",
    "condition": "Xác định loại nhãn dựa trên ý nghĩa. Một nhãn lớp mã hóa 0,1,2 vẫn là nhãn phân loại.",
    "extension": {
      "title": "Khi nhãn tốn chi phí",
      "body": [
        "Trong học bán giám sát, một phần nhỏ dữ liệu có nhãn giúp định hướng, phần chưa gán nhãn giúp ước lượng cấu trúc của X. Chẳng hạn có 100 ảnh đã gán loài và 10.000 ảnh chưa gán. Nếu các nhóm trong X không tương ứng với lớp, nhãn giả sai có thể làm kết quả kém đi."
      ]
    }
  },
  {
    "id": "vector",
    "title": "Vector, ma trận và hình học",
    "slides": [
      [
        1,
        27,
        34
      ]
    ],
    "ext": false,
    "body": [
      "Vector x chứa đặc trưng của một điểm. Nếu mỗi mẫu là một hàng thì X có N hàng, d cột. Một số slide đặt mẫu theo cột nên luôn viết kích thước trước khi nhân. Chuyển vị đổi hàng thành cột. Ma trận đơn vị giữ nguyên vector. Nghịch đảo chỉ tồn tại cho ma trận vuông khả nghịch.",
      "Tích vô hướng đo độ thẳng hàng có tính tới độ dài. Góc vuông cho tích 0. Chuẩn Euclid đo độ dài, chuẩn của hiệu hai vector cho khoảng cách. Tích vô hướng càng lớn có thể do vector dài hơn dù góc giữ nguyên."
    ],
    "formula": "x^\\top z=\\sum_jx_jz_j=\\|x\\|_2\\|z\\|_2\\cos\\theta,\\qquad \\|x\\|_2=\\sqrt{\\sum_jx_j^2}",
    "example": "Lấy x = (3,4)ᵀ và z = (4,−3)ᵀ. Tích là 12 − 12 = 0 nên hai vector vuông góc. Chuẩn x bằng √(9+16) = 5. Với X gồm 10 hàng như vậy thì Xw có 10 phần tử khi w có 2 phần tử.",
    "trap": "Tính norm sau khi bình phương từng tọa độ. Tổng các tọa độ có thể bằng 0 với một vector khác 0. So kích thước trong và ngoài trước mọi phép nhân.",
    "recall": "$\\|x-z\\|_2^2=x^\\top x+z^\\top z-2x^\\top z$.",
    "condition": "Hai vector cùng số tọa độ. Cosine cần cả hai có độ dài dương."
  },
  {
    "id": "bayes",
    "title": "Bayes, Naive Bayes và làm mượt Laplace",
    "slides": [],
    "ext": true,
    "body": [
      "Xác suất tiên nghiệm P(c) mô tả lớp trước khi thấy x. Likelihood P(x∣c) mô tả bằng chứng trong lớp. Định lý Bayes đảo chiều điều kiện để tìm xác suất hậu nghiệm P(c∣x). Mẫu số là tổng P(x∣k)P(k) trên mọi lớp, giống nhau khi so các lớp cho cùng x.",
      "Naive Bayes giả sử các đặc trưng độc lập có điều kiện khi biết lớp. Với văn bản dạng số đếm, ước lượng xác suất từ theo từng lớp rồi cộng log xác suất để tránh tràn dưới. Lớp thắng có tổng log tiên nghiệm và log hợp lý lớn nhất.",
      "Laplace cộng một lần xuất hiện giả vào mỗi từ của từ vựng V. Nếu lớp có N token và từ t có n lần thì xác suất mới là (n+1)/(N+|V|). Cả phân phối vẫn có tổng bằng một."
    ],
    "formula": "P(c\\mid x)=\\frac{P(x\\mid c)P(c)}{P(x)},\\qquad \\hat c=\\arg\\max_c P(c)\\prod_jP(x_j\\mid c)",
    "example": "Trong 100 thư có 20 thư rác. Giả sử P(mua∣rác) = 0,6 và P(mua∣thường) = 0,1. Bằng chứng “mua” có xác suất 0,6×0,2 + 0,1×0,8 = 0,20. Hậu nghiệm thư rác là 0,12/0,20 = 0,60. Với 100 token rác, 20 từ trong từ vựng và một từ chưa thấy ở lớp, Laplace cho 1/120.",
    "trap": "Đọc vế phải dấu điều kiện trước. Độc lập theo lớp khác độc lập biên. Khi cộng α cho mỗi từ, mẫu số phải cộng α|V|.",
    "recall": "So lớp bằng $\\log P(c)+\\sum_j\\log P(x_j\\mid c)$. Với số đếm từ, Laplace cho $(n_{tc}+1)/(N_c+|V|)$.",
    "condition": "Bayes cần bằng chứng có xác suất dương. Naive Bayes dùng giả thiết độc lập có điều kiện theo lớp."
  }
];
