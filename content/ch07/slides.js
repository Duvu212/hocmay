COURSE[7].slides = {
  "12": [
    "Trang giới thiệu giảng viên của bài học kết hợp.",
    "Các nguồn đọc về kết hợp nhiều mô hình và nguyên lý tái lấy mẫu.",
    "Ensemble học nhiều bộ dự đoán rồi ghép đầu ra của chúng theo một quy tắc.",
    "Một mô hình đơn đòi hỏi chọn thuật toán và tham số. Tổ hợp mở thêm khả năng cải thiện bằng các sai số khác nhau giữa mô hình thành viên.",
    "Bias cao thường gắn với thiếu khớp. Variance cao thường gắn với thay đổi dự đoán mạnh khi đổi mẫu train. Hai thành phần cần cách xử lý khác nhau.",
    "Có hoàn lại nghĩa là sau mỗi lần rút, đưa quan sát trở lại tập. Một quan sát có thể xuất hiện nhiều lần hoặc vắng hẳn.",
    "Trong ví dụ năm quả bóng có thể rút 12 lượt do có hoàn lại. Bootstrap chuẩn để đánh giá một mẫu cỡ n thường lấy đúng n lượt.",
    "Sinh nhiều mẫu bootstrap, tính trên mỗi mẫu cùng một thống kê như trung bình. Phân bố các kết quả ước lượng độ biến thiên của thống kê.",
    "Bagging huấn luyện mô hình con độc lập trên các mẫu bootstrap. Trung bình dự đoán cho hồi quy hoặc bỏ phiếu cho phân loại.",
    "Trong sơ đồ, các tập tái lấy mẫu phải đến từ train. Mẫu mới chỉ đi vào sau khi đã fit các mô hình và quy tắc kết hợp.",
    "Boosting học tuần tự, mỗi vòng tập trung phần mô hình trước làm chưa tốt. Trong AdaBoost nhị phân, đầu ra cuối là tổng phiếu có trọng số của mọi vòng.",
    "Hình phóng to các điểm bị dự đoán sai để biểu thị trọng số cao hơn. Thuật toán có thể dùng trọng số trực tiếp hoặc lấy mẫu theo chúng.",
    "Stacking tạo đầu vào cho meta-model từ dự đoán của các mô hình nền. Dùng dự đoán ngoài fold khi huấn luyện tầng trên để hạn chế rò nhãn.",
    "Khi dự đoán mẫu mới, lấy đồng thời các đầu ra của tầng nền đã fit rồi chuyển vector đó qua meta-model. Thứ tự các cột phải giống lúc train."
  ]
};
