COURSE[2].practice = [
  {
    "id": "2.21",
    "label": "BT 2.21",
    "title": "Chẩn đoán thiếu khớp và quá khớp",
    "prompt": "Trình bày hai khái niệm và cách nhận biết qua lỗi train và test.",
    "steps": [
      "Thiếu khớp xảy ra khi họ hàm quá hạn chế hoặc chưa học đủ. Đường thẳng xấp xỉ một parabol có sai số hệ thống trên cả train lẫn dữ liệu mới.",
      "Quá khớp là học chi tiết ngẫu nhiên của train. Đa thức bậc cao đi qua mọi điểm có thể cho train gần 0 nhưng test tăng mạnh.",
      "Đọc hai mức lỗi và khoảng cách. So với mô hình cơ sở, kiểm tra phân bố giữa hai tập. Dùng validation để quyết định tăng độ phức tạp hoặc regularization rồi mới đánh giá test."
    ],
    "page": 9,
    "hint": "Hãy vẽ hai cột lỗi train và validation cho ba trường hợp ít khớp, vừa khớp và quá khớp."
  },
  {
    "id": "2.22",
    "label": "BT 2.22",
    "title": "Trình bày K-fold cross-validation",
    "prompt": "Giải thích cách tạo fold, đánh giá và tổng hợp kết quả.",
    "steps": [
      "Chia tập phát triển thành K phần rời nhau gần bằng nhau. Ví dụ N=50, K=5 cho 5 fold, mỗi fold 10 mẫu.",
      "Ở lượt j, fit toàn bộ pipeline trên 40 mẫu thuộc bốn fold còn lại. Dự đoán 10 mẫu của fold j và lưu lỗi. Làm đủ năm lượt để mỗi mẫu nhận một dự đoán ngoài fold.",
      "Nếu lỗi là 1,2,3,2,2 thì trung bình = 10/5 = 2. Chọn siêu tham số theo kết quả CV rồi fit lại. Ưu điểm là tận dụng dữ liệu ít, chi phí là K lần huấn luyện."
    ],
    "page": 9,
    "hint": "Vẽ năm ô rồi lần lượt chuyển vai trò kiểm định giữa các ô."
  },
  {
    "id": "2.23",
    "label": "BT 2.23",
    "title": "Vì sao dừng sớm có tác dụng regularization?",
    "prompt": "Diễn giải quy tắc early stopping và tín hiệu dùng để chọn epoch.",
    "steps": [
      "Tách validation trước khi bắt đầu. Sau mỗi epoch tính validation loss, lưu checkpoint có loss thấp nhất.",
      "Ví dụ các loss là 0,60 → 0,45 → 0,39 → 0,42 → 0,44. Với patience bằng 2, kết thúc sau epoch 5 và phục hồi epoch 3.",
      "Hạn chế số bước làm mô hình ít có cơ hội khớp nhiễu. Quá sớm có thể thiếu khớp. Tập test chỉ phục vụ kiểm tra cuối."
    ],
    "page": 9,
    "hint": "Theo dõi hai đường loss theo epoch. Thời điểm ra lệnh dừng và epoch cần khôi phục có thể khác nhau."
  },
  {
    "id": "2.24",
    "label": "BT 2.24",
    "title": "So sánh LASSO với Ridge",
    "prompt": "Đối chiếu công thức, cơ chế, lựa chọn đặc trưng và trường hợp sử dụng.",
    "steps": [
      "Chuẩn hóa x bằng thống kê train. Cả hai tối thiểu hóa loss dữ liệu cộng λΩ. LASSO dùng Ω = Σ|wⱼ|. Ridge dùng Ω = Σwⱼ².",
      "Với w=(2,−1), phạt L1 bằng 3λ, L2 bình phương bằng 5λ. Miền L1 có góc trên trục nên nghiệm thường có hệ số bằng 0. Biên trơn của L2 làm các hệ số nhỏ đi.",
      "Chọn LASSO khi cần nghiệm thưa và khả năng diễn giải. Ridge hữu ích khi nhiều biến tương quan cùng mang tín hiệu. Chọn λ bằng CV và chỉ chuẩn hóa theo fold train."
    ],
    "page": 9,
    "hint": "Vẽ miền ràng buộc trong hai chiều rồi xét nơi đường đồng mức đầu tiên chạm biên."
  },
  {
    "id": "2.25",
    "label": "BT 2.25",
    "title": "Xây mô hình hồi quy và báo cáo bốn độ đo",
    "prompt": "Dùng một tập dữ liệu hồi quy, chọn mô hình và báo cáo R², NSE, MAE, RMSE theo ký hiệu in trong đề.",
    "steps": [
      "Dùng bộ dữ liệu diabetes có sẵn trong scikit-learn. Tách test 20% với seed cố định. So sánh λ của Ridge qua cross-validation trên train, đặt chuẩn hóa trong pipeline.",
      "Dự đoán test một lần. SSE là tổng bình phương phần dư. SST là tổng bình phương khoảng cách từ y thật đến trung bình test. R² và Nash–Sutcliffe efficiency (NSE) cùng bằng 1−SSE/SST khi dùng cùng mẫu và cùng mốc trung bình.",
      "MAE là trung bình độ lớn phần dư. RMSE lấy căn MSE, nhấn mạnh sai số lớn. Đọc hai độ đo này theo đơn vị đích, R² theo tỷ lệ phương sai giải thích."
    ],
    "page": 9,
    "code": "# Tìm mức phạt trong các fold train. Tập giữ riêng chỉ dùng để báo cáo.\nimport numpy as np\nfrom sklearn.datasets import load_diabetes\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\n\nX, y = load_diabetes(return_X_y=True)\nxt, xv, yt, yv = train_test_split(X, y, test_size=.2, random_state=7)\nmodel = GridSearchCV(make_pipeline(StandardScaler(), Ridge()),\n                     {\"ridge__alpha\": [.1, 1, 10, 100]}, cv=5,\n                     scoring=\"neg_mean_squared_error\")\nmodel.fit(xt, yt)\nresidual = yv - model.predict(xv)\nnse = 1 - residual @ residual / np.sum((yv - yv.mean()) ** 2)\nprint(model.best_params_, {\"R2\": nse, \"NSE\": nse,\n      \"MAE\": np.abs(residual).mean(), \"RMSE\": np.sqrt(np.mean(residual**2))})",
    "output": "{'ridge__alpha': 0.1} {'R2': 0.40471832205878844, 'NSE': 0.40471832205878844, 'MAE': 42.09291942858697, 'RMSE': 54.442326548095956}",
    "hint": "Tách tập đánh giá trước khi tìm mức phạt. Kiểm tra bốn chỉ số có dùng cùng tập y thật hay không."
  }
];
