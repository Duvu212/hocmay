const SOURCES = [
  "Bài tập Học máy v6-Image.pdf",
  "Chapter 1-Introduction-sv.pdf",
  "Chapter 2.1-Linear Regression-sv.pdf",
  "Chapter 2.2-Overfitting-sv.pdf",
  "Chapter 3.1-Gradient Descent-sv.pdf",
  "Chapter 3.2-Perceptron Learning Algorithm-sv.pdf",
  "Chapter 4.1-ID3-SV.pdf",
  "Chapter 4.2-Cart.pdf",
  "Chapter 5.1-Logistic Regression-sv.pdf",
  "Chapter 5.2-SVM-sv.pdf",
  "Chapter 6.1-Clustering-sv.pdf",
  "Chapter 6.2-PCA-sv.pdf",
  "Chapter 7 Ensemble Learning-sv.pdf",
  "Chapter 8-Evaluation-TQKhoat.pdf"
];
const CHAPTERS = [
  {
    "id": 1,
    "title": "Tổng quan & toán cơ sở",
    "short": "Nền tảng học máy",
    "desc": "Từ một ví dụ học có giám sát đến cách biểu diễn dữ liệu bằng vector và ma trận.",
    "icon": "layers",
    "num": "01",
    "quiz": 16
  },
  {
    "id": 2,
    "title": "Hồi quy tuyến tính & quá khớp",
    "short": "Hồi quy tuyến tính",
    "desc": "Khớp một đường thẳng, đo sai số và kiểm soát độ phức tạp của mô hình.",
    "icon": "chart-line",
    "num": "02",
    "quiz": 22
  },
  {
    "id": 3,
    "title": "Gradient Descent, Perceptron & ANN",
    "short": "Tối ưu & mạng nơ-ron",
    "desc": "Theo dõi từng bước cập nhật trọng số, từ một đường biên đến mạng nhiều tầng.",
    "icon": "network",
    "num": "03",
    "quiz": 40
  },
  {
    "id": 4,
    "title": "Cây quyết định ID3 & CART",
    "short": "Cây quyết định",
    "desc": "Dựng cây từ dữ liệu và giải thích mỗi lần chọn một phép chia.",
    "icon": "git-branch",
    "num": "04",
    "quiz": 20
  },
  {
    "id": 5,
    "title": "Hồi quy Logistic & SVM",
    "short": "Logistic & SVM",
    "desc": "Đi từ xác suất dự đoán đến hình học của siêu phẳng và khoảng lề.",
    "icon": "chart-scatter",
    "num": "05",
    "quiz": 20
  },
  {
    "id": 6,
    "title": "Phân cụm & giảm chiều",
    "short": "Phân cụm & PCA",
    "desc": "Tìm cấu trúc dữ liệu bằng K-means, DBSCAN và phép chiếu PCA.",
    "icon": "boxes",
    "num": "06",
    "quiz": 42
  },
  {
    "id": 7,
    "title": "Học kết hợp",
    "short": "Ensemble Learning",
    "desc": "Khám phá cách lấy mẫu và phối hợp nhiều mô hình để cải thiện dự đoán.",
    "icon": "workflow",
    "num": "07",
    "quiz": 20
  },
  {
    "id": 8,
    "title": "Đánh giá hiệu năng mô hình",
    "short": "Đánh giá mô hình",
    "desc": "Đọc ma trận nhầm lẫn, chọn quy trình đánh giá và lý giải đường cong học.",
    "icon": "target",
    "num": "08",
    "quiz": 20
  }
];
const SECTION_COUNTS = [4,5,6,5,6,6,5,6];
const PRACTICE_COUNTS = [2,5,17,6,5,11,5,5];
const COURSE = Object.fromEntries(CHAPTERS.map(c => [c.id, {}]));
