COURSE[1].practice = [
  {
    "id": "nen-1",
    "label": "Tự biên soạn",
    "title": "Phân loại bài toán bằng T, E, P",
    "prompt": "Một bộ lọc thư rác được cập nhật hằng tuần. Trình bày mô tả học có giám sát và cách đánh giá khi dữ liệu thay đổi.",
    "steps": [
      "T là dự đoán nhãn rác/thường cho thư mới. E là các thư được người dùng hoặc chuyên viên gắn nhãn. P có thể là precision ở một mức recall đã định.",
      "Mã hóa thư thành vector số đếm. Tách train theo thời gian rồi học P(c) và xác suất từ theo lớp. Dùng tổng log để gán lớp có điểm cao nhất.",
      "Ưu điểm là giải thích được bằng tần suất, tính toán nhanh. Các từ phụ thuộc nhau và từ mới làm chất lượng giảm. Dùng Laplace và kiểm tra trên tuần sau để phát hiện thay đổi.",
      "Nếu 10 thư bị đánh dấu rác có 8 thư thật sự rác thì precision = 8/10 = 0,8. Cần biết tổng thư rác thật để tính recall."
    ],
    "page": 0,
    "hint": "Chọn đầu ra trước. Sau đó xác định điều gì được xem là kinh nghiệm và cách đo thành công trên mẫu mới."
  },
  {
    "id": "nen-2",
    "label": "Tự biên soạn",
    "title": "Tính tích vô hướng và kiểm lại bằng Python",
    "prompt": "Với x=(1,2,2), z=(2,0,1), tính độ dài, tích vô hướng và cosin góc.",
    "steps": [
      "Bình phương tọa độ x cho 1,4,4. Tổng 9 nên ‖x‖ = 3. Với z, tổng bình phương bằng 5 nên ‖z‖ = √5.",
      "Nhân theo cặp rồi cộng được 1×2 + 2×0 + 2×1 = 4. Do đó cos góc = 4/(3√5) ≈ 0,5963. Giá trị dương cho thấy góc nhọn.",
      "Đoạn Python tính từng đại lượng từ dữ liệu và kiểm tra cosin nằm trong [−1,1]."
    ],
    "page": 0,
    "code": "# Tính tích vô hướng rồi chia cho tích hai chuẩn để thu cosine.\nfrom math import sqrt\n\nx, z = (1, 2, 2), (2, 0, 1)\ndef dot(a, b):\n    return sum(i * j for i, j in zip(a, b, strict=True))\n\ncosine = dot(x, z) / sqrt(dot(x, x) * dot(z, z))\nassert -1 <= cosine <= 1\nprint(dot(x, z), round(cosine, 4))  # 4, 0.5963",
    "output": "4 0.5963",
    "hint": "Tính tích theo từng cặp tọa độ rồi tính hai độ dài riêng trước khi chia."
  }
];
