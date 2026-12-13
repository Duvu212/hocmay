COURSE[8].theory = [
  {
    "id": "chia",
    "title": "Hold-out, phân tầng và kiểm định chéo",
    "slides": [
      [
        13,
        1,
        13
      ]
    ],
    "ext": false,
    "body": [
      "Đánh giá thực nghiệm hỏi mô hình sẽ thực hiện tốt thế nào trên mẫu chưa gặp. Hold-out chia rời train và test. Nếu dùng validation để chọn mô hình thì giữ test riêng thêm. Một lần chia rẻ nhưng nhạy với việc mẫu khó rơi vào tập nào. Stratified split bảo toàn gần đúng tỷ lệ lớp, đặc biệt hữu ích khi ít mẫu hoặc lệch lớp.",
      "Repeated hold-out tạo nhiều lần chia, kết quả lấy trung bình nhưng các tập test có thể chồng nhau. K-fold chia thành K fold rời nhau; mỗi fold làm validation một lần. LOOCV là K=N, mỗi lượt chỉ giữ một mẫu, tận dụng dữ liệu nhưng tốn nhiều lần fit và các tập train rất giống nhau.",
      "Đánh giá lý thuyết có thể nghiên cứu giới hạn sai số hay độ phức tạp dưới giả thiết. Đánh giá thực nghiệm cần mẫu đại diện, giao thức lặp lại được và thước đo phù hợp. Nếu một người có nhiều bản ghi hoặc dữ liệu có thời gian, chọn cách chia tương ứng để mẫu liên quan không rò qua hai phía."
    ],
    "formula": "\\widehat R_{\\rm CV}=\\frac1N\\sum_{k=1}^K\\sum_{i\\in V_k}\\ell(f_{-k}(x_i),y_i)",
    "example": "120 mẫu, K=6: mỗi lượt 100 train, 20 kiểm định. Với LOOCV cho 120 mẫu cần 120 lần fit, mỗi lần train 119 mẫu và đánh giá trên 1 mẫu.",
    "trap": "Phân tầng giữ tỷ lệ, không cân bằng cưỡng bức về 50/50. Các fold đánh giá rời nhau trong một chu kỳ K-fold.",
    "recall": "K-fold cần K lần fit cho một cấu hình, LOOCV cần N lần.",
    "condition": "Mẫu trong một fold đánh giá phải rời train cùng lượt. Giữ nguyên nhóm hoặc thứ tự thời gian khi nhiệm vụ đòi hỏi."
  },
  {
    "id": "chon",
    "title": "Chọn mô hình và đánh giá quy trình đã chọn",
    "slides": [
      [
        13,
        14,
        19
      ]
    ],
    "ext": false,
    "body": [
      "Model selection so các họ mô hình hoặc siêu tham số trên validation. Model assessment ước lượng hiệu năng của lựa chọn đã chốt trên test độc lập. Nếu đọc test nhiều lần để đổi mô hình, test trở thành validation và kết quả báo cáo có xu hướng lạc quan.",
      "Tách test, định trước độ đo và tập ứng viên. Với mỗi ứng viên, fit mọi biến đổi như chuẩn hóa hoặc PCA trong train từng fold. Chọn theo điểm validation, fit lại trên dữ liệu phát triển rồi đo test một lần. Nested CV dùng vòng trong chọn cấu hình, vòng ngoài đo cả quy trình.",
      "Ngoài accuracy, slide yêu cầu cân nhắc thời gian và bộ nhớ, khả năng chịu nhiễu/thiếu dữ liệu, khả năng mở rộng, diễn giải và độ phức tạp của mô hình."
    ],
    "formula": "\\lambda^*=\\arg\\min_{\\lambda\\in\\Lambda}\\widehat R_{\\rm val}(\\lambda),\\quad \\widehat R_{\\rm final}=\\widehat R_{\\rm test}(f_{\\lambda^*})",
    "example": "Trong ví dụ SVM phân loại tin tức, dùng 10-fold để chọn C. Sau khi lựa chọn, mới so SVM và Random Forest theo một giao thức đánh giá chung. Khi thước đo là accuracy thì đổi argmin loss thành argmax score.",
    "trap": "Thông tin test có thể rò qua scaler trước cả lúc fit classifier. Thống kê của test chỉ dùng để tính kết quả cuối.",
    "recall": "H cấu hình, K fold và một lần fit cuối → $HK+1$ lần fit.",
    "condition": "Tách mọi quyết định chọn tham số, ngưỡng và tiền xử lý khỏi test cuối."
  },
  {
    "id": "nham-lan",
    "title": "Ma trận nhầm lẫn, precision và recall",
    "slides": [
      [
        13,
        20,
        22
      ]
    ],
    "ext": false,
    "body": [
      "Quy ước hàng là nhãn thật, cột là dự đoán và chỉ rõ lớp dương. TP là số ca dương thật được tìm thấy, FN là dương bị bỏ sót. FP là âm bị báo dương, TN là âm được loại đúng. Tổng bốn ô bằng N.",
      "Precision trả lời “trong những ca báo dương, bao nhiêu ca thật sự dương?”. Recall trả lời “trong những ca dương thật, tìm thấy bao nhiêu?”. Khi lớp dương hiếm, luôn đoán âm vẫn có thể đạt accuracy cao.",
      "Đối với hồi quy, đầu ra số cần sai số khoảng cách. Slide minh họa MAE bằng trung bình |d(x)−o(x)| trên tập test. Ma trận nhầm lẫn chỉ hình thành khi mục tiêu và dự đoán là lớp."
    ],
    "formula": "\\mathrm{Acc}=\\frac{TP+TN}{N},\\quad P=\\frac{TP}{TP+FP},\\quad R=\\frac{TP}{TP+FN}",
    "example": "TP=18,FP=6,FN=12,TN=64. Accuracy=82/100=0,82. Precision=18/24=0,75. Recall=18/30=0,60. Có 12 ca thật bị bỏ sót.",
    "trap": "Đừng đổi FP với FN khi xoay bảng. Nếu mẫu số bằng 0, ghi rõ chỉ số không xác định hoặc quy ước tính đã dùng.",
    "table": [
      "Quy ước của slide",
      [
        "Nhãn thật",
        "Dự đoán dương",
        "Dự đoán âm"
      ],
      [
        "Dương",
        "TP",
        "FN"
      ],
      [
        "Âm",
        "FP",
        "TN"
      ]
    ],
    "recall": "$P=TP/(TP+FP)$, $R=TP/(TP+FN)$, accuracy $=(TP+TN)/N$.",
    "condition": "Xác định lớp dương, trục thật/dự đoán và kiểm tra mẫu số."
  },
  {
    "id": "f1",
    "title": "F1 khi phải cân bằng precision và recall",
    "slides": [
      [
        13,
        24,
        24
      ]
    ],
    "ext": false,
    "body": [
      "F1 là trung bình điều hòa giữa precision và recall. Nó chỉ cao khi cả hai chỉ số đều cao. Viết F1 theo số đếm thường tránh sai số làm tròn trung gian. F1 nhấn vào lớp dương và không dùng TN trong công thức.",
      "Chọn độ đo theo hậu quả của lỗi. Khi bỏ sót có chi phí cao, theo dõi recall cùng một mức precision chấp nhận được. Khi báo động gây tốn nhân lực, precision có thể quan trọng hơn. Ngưỡng dự đoán phải được chọn trước trên validation."
    ],
    "formula": "F_1=\\frac{2PR}{P+R}=\\frac{2TP}{2TP+FP+FN}",
    "example": "Với TP=18,FP=6,FN=12 ta có F1=36/(36+6+12)=2/3. Trung bình cộng (0,75+0,60)/2=0,675 cho kết quả khác.",
    "trap": "F1 là trung bình điều hòa. F1 dương không thể vượt cả precision lẫn recall đồng thời. Báo thêm số mẫu dương để tránh diễn giải quá mức.",
    "recall": "$F_1=2TP/(2TP+FP+FN)$.",
    "condition": "Khi TP=FP=FN=0 phải công bố quy ước hoặc báo chưa xác định."
  },
  {
    "id": "macro",
    "title": "Từ chỉ số từng lớp đến micro và macro",
    "slides": [
      [
        13,
        23,
        23
      ]
    ],
    "ext": false,
    "body": [
      "Đối với từng lớp k, coi k là dương và tất cả lớp khác là âm. TPₖ là ô chéo, FPₖ là tổng cột k trừ TPₖ, FNₖ là tổng hàng k trừ TPₖ. Macro tính chỉ số từng lớp rồi trung bình đều; lớp hiếm có tiếng nói ngang lớp lớn.",
      "Micro cộng số đếm trước, sau đó tính tỷ lệ toàn cục. Trong bài đơn nhãn có đủ tất cả lớp, mỗi lỗi sinh đúng một FP và một FN. Khi đó micro-precision, micro-recall, micro-F1 bằng accuracy. Macro-F1 chuẩn là trung bình các F1ₖ."
    ],
    "formula": "P_{\\rm micro}=\\frac{\\sum_k TP_k}{\\sum_k(TP_k+FP_k)},\\quad R_{\\rm macro}=\\frac1K\\sum_k\\frac{TP_k}{TP_k+FN_k}",
    "example": "Lớp A có 90 mẫu, recall 0,9. Lớp B có 10 mẫu, recall 0,3. Macro-recall=(0,9+0,3)/2=0,6; micro-recall=(81+3)/100=0,84. Macro phản ánh rõ lớp B đang bị bỏ sót.",
    "trap": "Không lấy F1 của macro-P và macro-R thay cho trung bình F1 theo lớp. Ghi quy ước xử lý lớp vắng trong một fold.",
    "recall": "Micro cộng số đếm trước, macro chia trung bình số lớp sau khi tính từng điểm số.",
    "condition": "Trong phân loại đơn nhãn đủ mọi lớp, micro-F1 bằng accuracy. Macro-F1 lấy trung bình F1 từng lớp."
  },
  {
    "id": "duong-hoc",
    "title": "Đọc learning curves và so sánh có kiểm soát",
    "slides": [
      [
        13,
        25,
        29
      ]
    ],
    "ext": false,
    "body": [
      "Đọc tên trục, loại điểm số, quy trình chia và chú giải trước khi so đường. Đường cong học thường vẽ hiệu năng theo số mẫu train. Nếu có cả train và validation, gap lớn có thể là variance cao; cả hai thấp và gần nhau có thể là bias cao. Đồ thị có nhiều cấu hình không tự động là cặp train/validation.",
      "Ví dụ có 1.135 tin, 25.199 chiều và 10 lớp, đánh giá bằng 10-fold. Trang 25 so SVM C=1 và rừng 250 cây. Trang 26 cho thấy C=0,1 thấp hơn nhóm C≥1 trong thí nghiệm này. Trang 27 minh họa linear vượt RBF với các cấu hình đã thử. Không thể khái quát kết quả đó sang mọi bài phân loại.",
      "Trang 28 giữ linear kernel và C=1, thay cỡ tập tối đa. Hãy so các đường ở cùng hoành độ và xem độ biến thiên. Tách mô tả quan sát khỏi kết luận nhân quả."
    ],
    "formula": "\\Delta(n)=\\mathrm{score}_{\\rm train}(n)-\\mathrm{score}_{\\rm val}(n)",
    "example": "Nhìn trang 28, đường dùng tối đa 1.135 tin đạt khoảng 0,87–0,88 gần đầu bên phải. Độ dốc nhỏ dần so với vùng ít mẫu. Đây là số đọc xấp xỉ từ đồ thị, không phải bảng số đo chính xác.",
    "trap": "Đầu mút của hai đường có thể ở hai cỡ train khác nhau. Không so hai đầu mút rồi quy tất cả khác biệt cho thuật toán.",
    "recall": "Đọc cùng kích thước train trước khi so hai đường. Chênh lệch train–validation phải tính ở cùng hoành độ.",
    "condition": "Muốn giải thích khoảng cách hai đường cần có đủ điểm train và validation, với cùng quy trình và thước đo."
  }
];
