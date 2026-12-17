COURSE[7].theory = [
  {
    "id": "bootstrap",
    "title": "Lấy mẫu có hoàn lại",
    "slides": [
      [
        12,
        1,
        8
      ]
    ],
    "ext": true,
    "body": [
      "Từ n quan sát, rút n lần độc lập có hoàn lại để tạo một mẫu bootstrap. Cùng một điểm có thể xuất hiện nhiều lần. Mẫu có cùng kích thước n nhưng thường chỉ có khoảng 63,2% quan sát gốc phân biệt. Phần còn lại là ngoài túi đối với lần rút đó.",
      "Tính thống kê quan tâm trên nhiều mẫu bootstrap để ước lượng sự biến thiên. Ví dụ với trung bình, lấy các phân vị 2,5% và 97,5% của các trung bình bootstrap làm khoảng percentile 95%. Việc tái lấy mẫu cần phản ánh cấu trúc lấy mẫu ban đầu, dữ liệu phụ thuộc thời gian cần cách lấy theo khối phù hợp."
    ],
    "formula": "P(i\\notin B)=\\left(1-\\frac1n\\right)^n\\longrightarrow e^{-1}\\approx0.368",
    "example": "Với n=4, xác suất không rút một điểm cụ thể trong cả 4 lần là (3/4)⁴=81/256≈0,3164. Con số 0,368 là giới hạn khi n lớn.",
    "trap": "Mỗi bootstrap có n lượt rút. Số quan sát phân biệt thường ít hơn n, không phải cố định đúng 0,632n.",
    "recall": "Xác suất vắng sau n lượt là $(1-1/n)^n\\to e^{-1}$.",
    "condition": "Các lần rút độc lập, đều xác suất và có hoàn lại từ cùng n quan sát."
  },
  {
    "id": "ket-hop",
    "title": "Bagging, boosting và stacking",
    "slides": [
      [
        12,
        9,
        14
      ]
    ],
    "ext": false,
    "body": [
      "Bagging fit các mô hình độc lập về quy trình trên các mẫu bootstrap. Hồi quy lấy trung bình, phân loại thường bỏ phiếu hoặc trung bình xác suất. Với các mô hình có variance σ² và tương quan cặp ρ, tăng số mô hình làm giảm phần nhiễu riêng nhưng còn phần tương quan chung.",
      "Boosting xây mô hình theo chuỗi, mô hình mới học cách sửa sai của tổ hợp hiện tại. Dự đoán cuối dùng tổ hợp các thành phần; với AdaBoost là tổng phiếu có trọng số. Stacking dùng một mô hình tầng trên học cách tổng hợp dự đoán tầng dưới. Dùng dự đoán ngoài fold để huấn luyện tầng trên nhằm hạn chế rò rỉ."
    ],
    "formula": "\\operatorname{Var}(\\bar f)=\\sigma^2\\!\\left(\\rho+\\frac{1-\\rho}{B}\\right)",
    "example": "Nếu ba cây hồi quy cho 8,10,12 thì bagging dự đoán 10. Nếu các cây luôn dự đoán giống hệt nhau (ρ=1), thêm cây sao chép không giảm variance.",
    "trap": "Đừng trả lời rằng boosting luôn lấy riêng cây cuối. Mỗi thành phần bổ sung vào bộ dự đoán tích lũy.",
    "table": [
      "So sánh ba cách kết hợp",
      [
        "Phương pháp",
        "Cách fit",
        "Kết hợp"
      ],
      [
        "Bagging",
        "Song song trên bootstrap",
        "Mean/vote"
      ],
      [
        "Boosting",
        "Tuần tự theo lỗi",
        "Tổng có trọng số"
      ],
      [
        "Stacking",
        "Base models và dự đoán ngoài fold",
        "Meta-model"
      ]
    ],
    "recall": "Bagging hồi quy cho $\\hat y=\\sum_t h_t(x)/T$. Độ tương quan sai số thấp giúp giảm variance.",
    "condition": "Các dự đoán phải cùng nhãn, cùng đơn vị. Học meta-model trên đầu ra ngoài fold.",
    "extension": {
      "title": "Vì sao trung bình nhiều cây giúp giảm variance",
      "body": [
        "Giả sử T cây có cùng phương sai dự đoán $\\sigma^2$ và cùng tương quan từng cặp $\\rho$. Phương sai trung bình bằng $\\sigma^2[\\rho+(1-\\rho)/T]$. Với ρ=0,2 và T=10, tỷ lệ còn 0,28. Sai số hệ thống chung vẫn tồn tại sau khi lấy trung bình."
      ]
    }
  },
  {
    "id": "rung",
    "title": "Random Forest, chọn biến và OOB",
    "slides": [],
    "ext": true,
    "body": [
      "Mỗi cây thường dùng bootstrap và chỉ thử một tập con đặc trưng ngẫu nhiên tại từng nút. Hai nguồn ngẫu nhiên giúp giảm tương quan giữa cây. Với p biến ở bài phân loại, quy tắc thường dùng là khoảng √p ứng viên mỗi nút.",
      "Với mẫu i, gom dự đoán từ chính các cây mà bootstrap của chúng bỏ i. So kết quả tổng hợp với nhãn thật để ước lượng lỗi OOB. Một cây không có quyền bỏ phiếu OOB cho các mẫu đã thấy. Khi rừng còn nhỏ, một số mẫu có thể chưa có cây ngoài túi.",
      "Số cây tăng làm kết quả ổn định, nhưng không chữa được thiên lệch hệ thống, rò rỉ đặc trưng hoặc lệch phân bố. Nếu đã dùng OOB nhiều lần để chọn cấu hình, báo cáo ngoài mẫu cuối cần độc lập."
    ],
    "formula": "\\mathcal T_i=\\{t:i\\notin B_t\\},\\qquad \\hat y_i^{\\rm OOB}=\\operatorname{vote}\\{h_t(x_i):t\\in\\mathcal T_i\\}",
    "example": "Rừng 500 cây, kỳ vọng khoảng 500×0,368≈184 cây bỏ một mẫu cụ thể khỏi bootstrap khi n lớn. Chỉ những cây này tham gia dự đoán OOB của mẫu đó.",
    "trap": "Phân biệt mẫu ngoài túi của một cây với điểm OOB của toàn rừng. Mỗi nút chọn lại tập ứng viên đặc trưng.",
    "recall": "Phân loại thường thử khoảng $\\sqrt p$ đặc trưng mỗi nút. Với T cây, khoảng 0,368T cây OOB cho một mẫu khi n lớn.",
    "condition": "Cần bật bootstrap để tính OOB. Mỗi mẫu được dự đoán bởi đúng các cây chưa dùng mẫu ấy."
  },
  {
    "id": "ada",
    "title": "AdaBoost và sai số có trọng số",
    "slides": [],
    "ext": true,
    "body": [
      "Khởi tạo Dᵢ=1/N. Fit weak learner để giảm tổng trọng số mẫu sai. Với nhãn ±1, tính ε là tổng Dᵢ của các mẫu sai. Một weak learner có ε<0,5 nhận phiếu dương. Chuẩn hóa lại trọng số sau mỗi vòng.",
      "Mẫu đúng có yᵢhₜ(xᵢ)=1 nên nhân exp(−αₜ), mẫu sai nhân exp(+αₜ). Tỷ lệ trọng số sai/đúng tăng. Dự đoán cuối theo dấu tổng phiếu. Khi ε=0, stump phân loại hoàn hảo và cần xử lý dừng sớm thay vì lấy log chia 0."
    ],
    "formula": "\\alpha_t=\\tfrac12\\ln\\frac{1-\\epsilon_t}{\\epsilon_t},\\quad D_i'\\propto D_i e^{-\\alpha_t y_i h_t(x_i)},\\quad H(x)=\\operatorname{sign}\\sum_t\\alpha_t h_t(x)",
    "example": "ε=0,1 cho α≈1,099. Một mẫu sai nhân khoảng 3, một mẫu đúng nhân khoảng 1/3 trước chuẩn hóa. Tỷ lệ tương đối tăng 9 lần.",
    "trap": "Dùng lỗi theo trọng số hiện tại, không chỉ đếm mẫu sai. ε=0,5 cho α=0. Nhiễu nhãn có thể bị tăng trọng số liên tục.",
    "recall": "$\\alpha_t=\\tfrac12\\ln((1-\\epsilon_t)/\\epsilon_t)$.",
    "condition": "Với nhãn ±1, muốn trọng số hữu hạn dương cần $0<\\epsilon_t<0.5$. Dừng riêng khi lỗi bằng 0."
  },
  {
    "id": "gradient-boost",
    "title": "Gradient Boosting và XGBoost",
    "slides": [],
    "ext": true,
    "body": [
      "Khởi tạo F₀ bằng dự đoán hằng tối ưu. Mỗi vòng tính âm đạo hàm loss theo dự đoán hiện tại cho từng điểm. Fit một cây mới theo các giá trị này rồi cộng với tốc độ học ν. Với squared loss, âm gradient chính là y−F. Với các loss khác, phải tính pseudo-residual theo đúng đạo hàm.",
      "XGBoost mở rộng boosting cây bằng xấp xỉ Taylor bậc hai và phạt độ phức tạp. Mỗi mẫu có gradient g và Hessian h theo dự đoán cũ. Với tổng G,H trong lá, nghiệm trọng số lá có dạng −G/(H+λ). Thêm lá chỉ khi mức giảm mục tiêu đủ bù chi phí phạt γ.",
      "Shrinkage, độ sâu cây, số vòng và lấy mẫu ảnh hưởng đến mức khớp. Theo dõi validation để chọn số vòng. Các cây trong boosting có phụ thuộc theo thứ tự."
    ],
    "formula": "r_{im}=-\\frac{\\partial\\ell(y_i,F_i)}{\\partial F_i},\\quad F_m=F_{m-1}+\\nu h_m,\\quad w_{\\rm leaf}^*=-\\frac{\\sum g_i}{\\sum h_i+\\lambda}",
    "example": "Với y=(5,8), F=(4,6), phần dư là (1,2). Cây mới dự đoán đúng phần dư, ν=0,1 cho F mới=(4,1;6,2). Với XGBoost, G=−6,H=3,λ=1 cho trọng số lá 1,5.",
    "trap": "Gradient Boosting có thể giải phân loại. XGBoost thuộc họ gradient boosting. Random Forest thuộc họ bagging và có thể huấn luyện các cây song song.",
    "recall": "Squared loss cho mục tiêu mới $r_i=y_i-F(x_i)$. Lá XGBoost có trọng số $-G/(H+\\lambda)$ với phạt L2.",
    "condition": "Cần đạo hàm theo dự đoán cho boosting gradient. Công thức lá giả thiết tổng Hessian cộng λ dương."
  }
];
