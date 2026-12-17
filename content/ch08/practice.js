COURSE[8].practice = [
  {
    "id": "3.25",
    "label": "BT 3.25",
    "title": "Chọn thước đo theo hậu quả của sai số",
    "prompt": "Trình bày accuracy, precision, recall và F1. Khi phân loại trong y tế hoặc phát hiện gian lận, thước đo nào đáng chú ý và vì sao?",
    "steps": [
      "Chọn lớp cần phát hiện là dương. TP là dương nhận đúng, FN là dương bị bỏ sót, FP là âm bị báo nhầm, TN là âm nhận đúng.",
      "Accuracy = (TP+TN)/N đếm mọi dự đoán đúng. Precision = TP/(TP+FP) trả lời bao nhiêu cảnh báo là thật. Recall = TP/(TP+FN) đo tỷ lệ các trường hợp thật sự dương được tìm thấy.",
      "F1 = 2TP/(2TP+FP+FN) là trung bình điều hòa của precision và recall. Nếu mẫu số bằng 0, báo chưa xác định hoặc nêu rõ quy ước phần mềm.",
      "Ví dụ 1.000 giao dịch có 10 gian lận. Luôn dự đoán bình thường đạt accuracy 990/1000 = 99% nhưng recall = 0/10 = 0. Với TP=8, FP=12, mô hình mới có precision=8/20=0,40, recall=8/10=0,80, F1=16/(16+12+2)=0,533.",
      "Khi chi phí bỏ sót lớn, dùng recall có ràng buộc về precision hay công suất kiểm tra. Khi báo nhầm gây gián đoạn lớn, theo dõi precision. Chọn ngưỡng trên validation theo chi phí, báo các đại lượng trên test với lớp dương đã nêu."
    ],
    "page": 13,
    "hint": "Đặt tên lớp dương và so hậu quả của bỏ sót với hậu quả báo nhầm."
  },
  {
    "id": "eval-tl1",
    "label": "Evaluation · Tự luận 1",
    "title": "Dựng ma trận nhầm lẫn và đổi ngưỡng",
    "prompt": "Trong 200 mẫu có 30 dương thật. Bộ phân loại báo dương 40 lần, đúng 24 lần. Lập ma trận, tính bốn chỉ số và phân tích việc hạ ngưỡng khi thêm 3 TP và 12 FP.",
    "steps": [
      "Hàng biểu diễn nhãn thật (+,−), cột là nhãn dự đoán (+,−). TP=24, FN=30−24=6, FP=40−24=16, TN=170−16=154. Ma trận là [[24,6],[16,154]].",
      "Accuracy=(24+154)/200=0,89. Precision=24/40=0,60. Recall=24/30=0,80. F1=48/(48+16+6)=48/70≈0,686.",
      "Ngưỡng mới cho TP=27, FN=3, FP=28, TN=142. Accuracy=169/200=0,845; precision=27/55≈0,491; recall=27/30=0,90; F1=54/(54+28+3)≈0,635.",
      "Thêm 15 cảnh báo giúp tìm 3 dương trước đó bị bỏ sót. Nếu chi phí bỏ sót là 10 và báo nhầm là 1, tổn thất cũ=6×10+16=76, mới=3×10+28=58. Nếu hai lỗi có chi phí bằng nhau thì ngưỡng cũ tốt hơn."
    ],
    "page": 0,
    "hint": "Từ số dương thật và dương dự đoán có thể suy ra FN và FP trước khi tìm TN.",
    "slide": [
      13,
      21
    ]
  },
  {
    "id": "eval-tl2",
    "label": "Evaluation · Tự luận 2",
    "title": "Từ ma trận ba lớp đến micro và macro",
    "prompt": "Cho ma trận có ba hàng nhãn thật A, B, C lần lượt là (8,1,1), (2,3,0), (1,1,3). Cột theo thứ tự dự đoán A, B, C. Tính precision, recall, F1 theo lớp và hai cách lấy trung bình.",
    "steps": [
      "Tổng hàng là 10,5,5. Tổng cột là 11,5,4. Tổng đường chéo bằng 14 và N=20. Với mỗi lớp k, TP là ô chéo k, FP bằng tổng cột k trừ TP, FN bằng tổng hàng k trừ TP.",
      "Lớp A: TP=8, FP=3, FN=2. Precision=8/11≈0,7273; recall=8/10=0,8; F1=16/(16+3+2)=16/21≈0,7619.",
      "Lớp B: TP=3, FP=2, FN=2. Precision=3/5=0,6; recall=3/5=0,6; F1=6/10=0,6. Lớp C: TP=3, FP=1, FN=2. Precision=3/4=0,75; recall=3/5=0,6; F1=6/9≈0,6667.",
      "Macro cho mỗi lớp một phiếu: precision=(8/11+0,6+0,75)/3≈0,6924; recall=(0,8+0,6+0,6)/3≈0,6667; F1=(16/21+0,6+2/3)/3≈0,6762.",
      "Micro cộng các bộ đếm trước: TP=14, FP=6, FN=6 nên cả precision, recall và F1 đều bằng 14/20=0,70. Trong bài đơn nhãn lấy tất cả lớp, mỗi dự đoán sai đóng góp đúng một FP và một FN."
    ],
    "page": 0,
    "code": "import numpy as np\n\n# Mỗi hàng là một nhãn thật, mỗi cột là một nhãn dự đoán.\ncm = np.array([[8, 1, 1], [2, 3, 0], [1, 1, 3]])\ntp = cm.diagonal()\nactual = cm.sum(axis=1)\npredicted = cm.sum(axis=0)\nprecision, recall = tp / predicted, tp / actual\nf1 = 2 * tp / (actual + predicted)\nprint(\"Macro P, R, F1:\", *(round(x.mean(), 4) for x in (precision, recall, f1)))\nprint(\"Micro P, R, F1:\", tp.sum() / cm.sum())",
    "output": "Macro P, R, F1: 0.6924 0.6667 0.6762\nMicro P, R, F1: 0.7",
    "hint": "Với mỗi lớp, tổng hàng bằng TP+FN, tổng cột bằng TP+FP.",
    "slide": [
      13,
      23
    ]
  },
  {
    "id": "eval-tl3",
    "label": "Evaluation · Tự luận 3",
    "title": "Thiết kế đánh giá có phân tầng và chọn mô hình",
    "prompt": "Có 1.000 mẫu độc lập, trong đó 50 mẫu dương. Giữ 20% làm test và thử ba giá trị siêu tham số trên phần còn lại. Nêu cách chia, số lần fit và quy trình tránh rò dữ liệu.",
    "steps": [
      "Tỷ lệ dương là 5%. Hold-out phân tầng giữ 200 mẫu test (10 dương, 190 âm). Còn lại 800 mẫu để phát triển mô hình (40 dương, 760 âm). Cất riêng test ngay lúc này.",
      "Chia 800 mẫu thành 5 fold phân tầng, mỗi fold có 160 mẫu (8 dương, 152 âm). Mỗi lượt fit dùng 640 mẫu (32 dương, 608 âm). Bộ chuẩn hóa, PCA và mô hình đều chỉ fit trên phần train của lượt đó.",
      "Mỗi siêu tham số cần 5 lượt fit. Ba ứng viên cần 15 lượt. Chọn tiêu chí phù hợp trước khi so điểm, chẳng hạn macro-F1. Tính điểm kiểm định của từng ứng viên qua 5 fold rồi chốt ứng viên.",
      "Fit lại toàn bộ pipeline đã chọn trên 800 mẫu (lượt thứ 16). Chấm đúng một lần trên 200 mẫu giữ riêng. Nếu dùng LOOCV trên 800 mẫu thì một ứng viên cần 800 lượt fit, mỗi lượt huấn luyện trên 799 mẫu. Một fold LOOCV chỉ có một mẫu nên cần gom dự đoán trước khi tính F1."
    ],
    "page": 0,
    "hint": "Cất tập test trước. Đếm số mẫu dương còn lại ở từng fold kiểm định.",
    "slide": [
      13,
      17
    ]
  },
  {
    "id": "eval-tl4",
    "label": "Evaluation · Tự luận 4",
    "title": "Đọc đường cong học của bộ phân loại tin tức",
    "prompt": "Đọc đồ thị cuối slide Evaluation (trang 25–28). Xác định trục, mục đích khi thay đổi số tài liệu huấn luyện, xu hướng quan sát được và giới hạn của kết luận.",
    "steps": [
      "Bài toán có 1.135 tài liệu tin tức, 10 lớp, 25.199 đặc trưng. Slide minh họa SVM tuyến tính với C=1 và giao thức 10-fold. Trục ngang là kích thước tập huấn luyện, trục dọc là độ chính xác dự đoán.",
      "Đọc đường theo chiều tăng số tài liệu. Gần mốc 400 mẫu, độ chính xác vào khoảng 0,81; về phía kích thước lớn nhất đường đạt khoảng 0,87–0,88. Đây là giá trị đọc xấp xỉ từ hình.",
      "Cắt bớt nguồn dữ liệu xuống các mốc 908, 681, 454 cho phép quan sát đường cong ngắn hơn. Khi so hai đường tại một kích thước, đọc cùng hoành độ. So hai đầu mút khác hoành độ sẽ trộn ảnh hưởng của lượng dữ liệu.",
      "Phần cuối thoải hơn phần đầu, nên lợi ích biên của dữ liệu trong khoảng quan sát nhỏ dần. Đồ thị này chỉ cho thấy kết quả đánh giá. Muốn chẩn đoán underfit hay overfit qua khoảng cách train–validation, cần thu thêm điểm train ở cùng kích thước. Muốn quyết định mua thêm dữ liệu, lặp phép chia và ước lượng độ biến thiên."
    ],
    "page": 0,
    "slide": [
      13,
      28
    ],
    "hint": "Đọc chú giải, hai trục và giá trị tại cùng một hoành độ trước khi so sánh các đường."
  }
];
