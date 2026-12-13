COURSE[6].theory = [
  {
    "id": "kmeans",
    "title": "Gán điểm và cập nhật tâm",
    "slides": [
      [
        10,
        1,
        24
      ]
    ],
    "ext": false,
    "body": [
      "Phân cụm tìm các nhóm trong X khi không có nhãn đích. K-means cần số cụm K và đo mức không đồng nhất bằng tổng bình phương khoảng cách của từng điểm đến tâm cụm. Khoảng cách Euclid phụ thuộc đơn vị, nên cân nhắc chuẩn hóa trước khi chạy.",
      "Giữ tâm cố định, mỗi điểm chọn tâm gần nhất để giảm WCSS. Giữ nhãn cụm cố định, đạo hàm theo tâm bằng 2Σ(μ−xᵢ). Cho đạo hàm bằng 0 thu được trung bình. Xen kẽ hai bước đến khi phân hoạch ổn định. Mỗi lượt cần tính NK khoảng cách d chiều.",
      "K-medoids chọn một mẫu thực làm đại diện, thích hợp khi trung bình không có ý nghĩa. K-means có tâm không cần thuộc tập dữ liệu và nhạy với ngoại lai vì bình phương khoảng cách."
    ],
    "formula": "J=\\sum_{k=1}^K\\sum_{i:c_i=k}\\|x_i-\\mu_k\\|_2^2,\\quad c_i=\\arg\\min_k\\|x_i-\\mu_k\\|_2^2,\\quad\\mu_k=\\frac{\\sum_{i:c_i=k}x_i}{n_k}",
    "example": "Với {0,2} và {8,10}, hai tâm là 1 và 9. Mỗi điểm cách tâm 1 nên WCSS=4. Nếu tối thiểu tổng khoảng cách Euclid chưa bình phương, tâm trở thành trung vị hình học. Nếu đổi sang tổng khoảng cách Manhattan, nghiệm là trung vị theo từng tọa độ.",
    "trap": "Inertia là WCSS. Chi phí gán O(NKd). Số cụm, số chiều và số mẫu là ba đại lượng riêng.",
    "recall": "Một lượt gán tốn $O(NKd)$, tâm mới là trung bình theo từng tọa độ.",
    "condition": "Mục tiêu bình phương Euclid, K được ấn định và cần xử lý rõ cụm rỗng.",
    "extension": {
      "title": "Inertia, thang đo và tâm đại diện",
      "body": [
        "Trong scikit-learn, inertia của K-means là tổng bình phương khoảng cách tới tâm đã gán. Đổi thu nhập từ triệu đồng sang đồng làm bình phương khoảng cách ở trục này tăng 10¹² lần nếu giữ nguyên các trục khác. Khi muốn các trục có trọng lượng so sánh được, hãy chuẩn hóa trước khi tìm tâm. Với k-medoids, đại diện bắt buộc là một điểm trong mẫu."
      ]
    }
  },
  {
    "id": "hoi-tu",
    "title": "Khởi tạo, chọn K và giới hạn của Lloyd",
    "slides": [],
    "ext": true,
    "body": [
      "Hai bước tối ưu xen kẽ không làm tăng WCSS. Có hữu hạn cách gán trên tập hữu hạn, với quy tắc phá hòa ổn định và xử lý cụm rỗng thích hợp, thuật toán dừng ở một phân hoạch ổn định. Nghiệm có thể phụ thuộc tâm đầu. Chạy nhiều lần và so WCSS ở cùng K.",
      "K-means++ chọn tâm đầu ngẫu nhiên, các tâm sau ưu tiên điểm có khoảng cách bình phương lớn đến tâm gần nhất. Cụm rỗng có thể tái khởi tạo tại điểm có sai số lớn. Elbow so WCSS theo K và tìm chỗ lợi ích thêm một cụm giảm mạnh.",
      "Các miền gần tâm là miền Voronoi lồi, khó tách vành tròn đồng tâm. Hình dung K-means như gán cứng trong mô hình hỗn hợp Gaussian có phương sai cầu chung nhỏ. EM tổng quát gán trách nhiệm mềm cho mỗi cụm."
    ],
    "formula": "P(x_i\\text{ được chọn})=\\frac{D(x_i)^2}{\\sum_jD(x_j)^2}",
    "example": "Nếu hai ứng viên cách tâm gần nhất 1 và 3, xác suất tâm mới lần lượt là 1/(1+9)=0,1 và 0,9. Cách này ưu tiên vùng xa nhưng không bảo đảm tối ưu toàn cục.",
    "trap": "WCSS tối ưu không tăng khi K tăng; các lần chạy đơn có thể bị kẹt ở nghiệm khác nhau. K=N có thể cho WCSS=0 mà ít giá trị diễn giải.",
    "recall": "Với K-means++, điểm mới được chọn với xác suất tỷ lệ $D(x)^2$.",
    "condition": "Khi cập nhật chuẩn trên các cụm không rỗng, WCSS không tăng; phá hòa nhất quán để tránh đổi nhãn tùy tiện."
  },
  {
    "id": "dbscan",
    "title": "DBSCAN và cấu trúc theo mật độ",
    "slides": [],
    "ext": true,
    "body": [
      "DBSCAN (Density-Based Spatial Clustering of Applications with Noise) phân cụm theo mật độ. Chọn metric, bán kính ε và minPts. Đếm cả chính điểm trong lân cận đóng. Một điểm lõi có đủ minPts điểm. Điểm biên không phải lõi nhưng nằm trong lân cận của lõi. Điểm còn lại là nhiễu.",
      "Từ lõi chưa xét, mở rộng cụm qua các lõi nối được trong bán kính ε rồi gán các điểm biên kề. Điểm biên không được dùng làm cầu mở rộng. Điểm biên kề hai cụm có thể được gán tùy thứ tự duyệt. Số cụm phát sinh từ dữ liệu.",
      "DBSCAN tìm được cụm phi lồi và biểu diễn nhiễu riêng. ε quá nhỏ làm nhiều điểm bị coi là nhiễu, ε quá lớn nối các cụm. Cùng một ε có thể khó phù hợp khi mật độ hai cụm rất khác nhau.",
      "Hai điểm liên thông theo mật độ nếu có một điểm lõi từ đó đi được đến cả hai qua các bước đạt được theo mật độ. Một cụm là tập tối đại như vậy theo quy ước của đề. Một bước chỉ có thể mở rộng từ lõi, nên hai điểm biên sát nhau chưa đủ nối hai cụm."
    ],
    "formula": "N_\\varepsilon(x)=\\{z:d(x,z)\\le\\varepsilon\\},\\qquad x\\text{ là lõi}\\iff |N_\\varepsilon(x)|\\ge\\mathrm{minPts}",
    "example": "Với {1,2,3,10,11,12,50}, ε=2 và minPts=2, điểm 2 có lân cận {1,2,3} nên là lõi. Điểm 50 chỉ có chính nó nên là nhiễu.",
    "trap": "Tăng minPts giữ ε cố định chỉ có thể giảm hoặc giữ số lõi. Không ấn định K. Cần nêu rõ quy ước đếm chính mình.",
    "recall": "DBSCAN là Density-Based Spatial Clustering of Applications with Noise. Lõi khi $|N_\\varepsilon(x)|\\ge\\mathrm{minPts}$.",
    "condition": "Nêu metric, ε, minPts và quy ước đếm điểm đang xét trong lân cận."
  },
  {
    "id": "pca-co-so",
    "title": "Định tâm, hiệp phương sai và hệ cơ sở",
    "slides": [
      [
        11,
        1,
        6
      ],
      [
        11,
        12,
        21
      ],
      [
        11,
        28,
        30
      ]
    ],
    "ext": false,
    "body": [
      "PCA tìm hệ trực chuẩn để mô tả dữ liệu gọn hơn. Với U trực chuẩn, tọa độ của x là Uᵀx và có thể dựng lại x=UUᵀx nếu U là cơ sở đầy đủ. Trước khi tìm hướng biến thiên, dịch mỗi điểm về quanh trung bình.",
      "Trong slide, X∈ℝᵈˣᴺ có mỗi cột là một mẫu. S là trung bình các tích ngoài của độ lệch. Đường chéo là phương sai các chiều, phần ngoài đường chéo là hiệp phương sai. Covariance bằng 0 chỉ nói không tương quan tuyến tính. Nếu muốn so chiều có đơn vị khác nhau, cân nhắc chia tiếp cho độ lệch chuẩn trên train."
    ],
    "formula": "\\mu=\\frac1N\\sum_i x_i,\\quad \\hat X=[x_1-\\mu,\\ldots,x_N-\\mu],\\quad S=\\frac1N\\hat X\\hat X^\\top",
    "example": "Hai điểm (1,2) và (3,4) có trung bình (2,3), độ lệch (−1,−1) và (1,1). Mỗi tích ngoài là ma trận toàn 1, nên S toàn 1. Hai chiều đồng biến hoàn toàn.",
    "trap": "Quy ước 1/(N−1) làm trị riêng lớn hơn N/(N−1) lần, không đổi hướng riêng. Mẫu theo hàng cần viết X̂ᵀX̂/N.",
    "recall": "Với dữ liệu d×N theo cột, $S=\\hat X\\hat X^\\top/N$ có kích thước d×d.",
    "condition": "Định tâm bằng trung bình tập train, giữ cùng quy ước mẫu số khi so các trị riêng."
  },
  {
    "id": "pca-pho",
    "title": "Chuẩn ma trận, trị riêng và phương sai giữ lại",
    "slides": [
      [
        11,
        7,
        11
      ],
      [
        11,
        22,
        27
      ],
      [
        11,
        31,
        32
      ]
    ],
    "ext": false,
    "body": [
      "Chuẩn 2 cảm sinh là độ giãn dài lớn nhất của ma trận trên vector đơn vị. Bình phương chuẩn dẫn đến bài toán cực đại xᵀAᵀAx với xᵀx=1. Nhân tử Lagrange cho AᵀAx=λx, nên chuẩn bằng căn trị riêng lớn nhất của AᵀA.",
      "Áp dụng cho covariance đối xứng bán xác định dương: phương sai tọa độ uᵀx là uᵀSu. Cực đại trên hướng đơn vị cho vector riêng của trị riêng lớn nhất. Lần lượt lấy các hướng trực giao theo trị riêng giảm dần. Trace là tổng đường chéo và tổng trị riêng, chính là tổng phương sai.",
      "Khi trị riêng lặp, các hướng riêng trong không gian con có thể khác. Ngay cả khi trị riêng đơn, dấu của một trục là tùy ý."
    ],
    "formula": "Su_j=\\lambda_j u_j,\\quad \\lambda_1\\ge\\cdots\\ge\\lambda_d\\ge0,\\qquad r_K=\\frac{\\sum_{j=1}^K\\lambda_j}{\\operatorname{tr}(S)}",
    "example": "Phổ (9,4,2,1) cho tổng 16. Giữ trục đầu giữ 56,25%, hai trục đầu 81,25%. Nếu mục tiêu ít nhất 80%, K nhỏ nhất là 2.",
    "trap": "PCA ưu tiên phương sai cao, không dùng nhãn. Hướng phương sai lớn nhất không nhất thiết phân biệt lớp tốt nhất.",
    "recall": "Tỷ lệ giữ lại là $\\sum_{i\\le K}\\lambda_i/\\sum_i\\lambda_i$.",
    "condition": "Sắp trị riêng giảm dần, vector riêng trực chuẩn. Khi tổng phương sai bằng 0, tỷ lệ không xác định."
  },
  {
    "id": "pca-chieu",
    "title": "Phép chiếu, tái tạo và eigenfaces",
    "slides": [
      [
        11,
        33,
        36
      ]
    ],
    "ext": false,
    "body": [
      "Xếp K vector riêng đầu thành các cột Uₖ. Chiếu dữ liệu đã định tâm để được tọa độ K chiều. Khi tái tạo nhân trở lại Uₖ rồi cộng trung bình. Khoảng cách vuông góc tới không gian con là phần thông tin bị bỏ.",
      "Theo quy ước covariance 1/N, tổng bình phương sai số tái tạo chia N bằng tổng các trị riêng bị loại. Do đó giữ những trị riêng lớn nhất đồng thời cực tiểu sai số tái tạo bình phương ở cùng chiều K.",
      "Ví dụ Yale có 15 người, 11 ảnh mỗi người, ảnh 116×98 pixel. Vector gốc có 11.368 chiều, 165 ảnh định tâm có hạng tối đa 164. Slide chọn K=100. Mỗi ảnh được mô tả bằng 100 hệ số cùng một mặt trung bình và bộ cơ sở dùng chung."
    ],
    "formula": "Z=U_K^\\top\\hat X,\\qquad \\tilde x=\\mu+U_KU_K^\\top(x-\\mu),\\quad \\frac1N\\sum_i\\|x_i-\\tilde x_i\\|^2=\\sum_{j>K}\\lambda_j",
    "example": "Dùng thanh thay đổi hướng chiếu bên dưới. Khi trục đi theo đường y=x, các điểm trải rộng nhất; khi trục vuông góc với đường đó, mọi hình chiếu trùng tại tâm.",
    "trap": "Điểm số PCA khác với vector riêng. Đổi dấu vector riêng đồng thời đổi dấu điểm số nên ảnh tái tạo giữ nguyên.",
    "recall": "$z=U_K^\\top(x-\\mu)$ và $\\tilde x=\\mu+U_Kz$.",
    "condition": "Chỉ dùng μ và cơ sở đã fit trên train khi biến đổi mẫu mới."
  }
];
