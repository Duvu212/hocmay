# Bản đồ nguồn và bài tập môn Học máy

Thư mục `materials/` có **13 bộ slide, 305 trang**, và **một sách bài tập, 41 trang**. Đã kết xuất trang của cả 14 PDF, kiểm tra mục lục, ranh giới chương, cách đánh số bài, bảng đáp án và các ví dụ nêu dưới đây. Chỉ slide 4.2 và 8 có lớp văn bản trích xuất được. 11 bộ slide còn lại và sách bài tập cần đọc từ ảnh. Bản đồ này là mốc đối chiếu khi biên soạn lời giải từng câu.

## Mục lục slide

Số trang trong tài liệu này tính từ 1 theo trình xem PDF. Trong sách bài tập, trang in 1 là trang PDF 2. Các liên kết dưới đây trỏ đến bản gốc trong dự án.

| Chương web | Tệp | Trang | Mốc nội dung dùng để biên soạn |
|---|---|---:|---|
| 1 | [Introduction](../materials/Chapter%201-Introduction-sv.pdf) | 36 | 2–6 thông tin môn, vấn đáp 50%, Python. 7–15 ví dụ ứng dụng và khái niệm. 16–26 các loại học. 27–34 ký hiệu, chuyển vị, nghịch đảo và chuẩn. 35–36 dự đoán, suy diễn và mô hình |
| 2 | [Linear Regression](../materials/Chapter%202.1-Linear%20Regression-sv.pdf) | 18 | 3–13 mô hình, sai số, hàm mất mát, nghiệm. 14 bảng ba căn nhà, dự đoán tại (50, 2, 8). 15–16 chiều cao và cân nặng. 17–18 gộp hệ số chặn vào vector |
| 2 | [Overfitting](../materials/Chapter%202.2-Overfitting-sv.pdf) | 24 | 3–14 khớp đa thức, đánh giá và validation. 15–17 cross-validation. 18–24 regularization, early stopping, LASSO và Ridge |
| 3 | [Gradient Descent](../materials/Chapter%203.1-Gradient%20Descent-sv.pdf) | 22 | 3–12 cực trị, dấu đạo hàm, bước cập nhật. 13–17 ví dụ hàm một biến x² + 5 sin(x). 18–22 nhiều biến và hồi quy tuyến tính |
| 3 | [Perceptron Learning Algorithm](../materials/Chapter%203.2-Perceptron%20Learning%20Algorithm-sv.pdf) | 20 | 3–8 phân tách và quy tắc PLA. 9–15 xây dựng hàm mất mát và thuật toán. 16 Python. 17–20 liên hệ với nơ-ron, dẫn sang MLP trong sách |
| 4 | [ID3](../materials/Chapter%204.1-ID3-SV.pdf) | 31 | 4–16 cây, entropy, chọn thuộc tính. 17–30 xây cây với bảng thời tiết 14 mẫu. 31 bảng buys_computer 14 mẫu để tự dựng cây |
| 4 | [CART](../materials/Chapter%204.2-Cart.pdf) | 11 | 4–5 cây phân loại và hồi quy. 6–8 Gini tại nút, Gini có trọng số khi chia. 9–11 ví dụ theo thuộc tính thời tiết |
| 5 | [Logistic Regression](../materials/Chapter%205.1-Logistic%20Regression-sv.pdf) | 20 | 4–12 từ điểm tuyến tính đến xác suất. 13–17 hợp lý và hàm mất mát. 18–20 quyết định lớp, tối ưu và ví dụ Python |
| 5 | [SVM](../materials/Chapter%205.2-SVM-sv.pdf) | 20 | 4–9 mặt phân cách, khoảng cách và dấu. 10–17 xây bài toán tối ưu lề cứng. 18–20 dự đoán và tổng kết |
| 6 | [Clustering](../materials/Chapter%206.1-Clustering-sv.pdf) | 24 | 4–13 bài toán phân nhóm và ký hiệu. 14–19 khoảng cách, hàm mục tiêu và các bước K-means. 20–23 theo dõi gán cụm và cập nhật tâm |
| 6 | [PCA](../materials/Chapter%206.2-PCA-sv.pdf) | 36 | 4–6 động cơ giảm chiều. 7–15 chuẩn ma trận, đổi cơ sở, trace. 16–21 kỳ vọng và hiệp phương sai. 22–33 phép chiếu và các bước PCA. 34–36 ví dụ ảnh khuôn mặt Yale |
| 7 | [Ensemble Learning](../materials/Chapter%207%20Ensemble%20Learning-sv.pdf) | 14 | 4–8 kết hợp mô hình và bootstrap. 9–14 bagging, boosting, stacking và sơ đồ dự đoán |
| 8 | [Evaluation](../materials/Chapter%208-Evaluation-TQKhoat.pdf) | 29 | 3–6 đánh giá hệ thống. 7–13 hold-out, stratified, repeated hold-out, K-fold, LOOCV. 14–17 chọn tham số và ước lượng hiệu năng. 18–24 tiêu chí, ma trận nhầm lẫn, micro/macro, F1. 25–28 ví dụ phân loại tin tức và learning curves |

## Phân bổ đúng 8 chương web

Cột trắc nghiệm (TN) và tự luận/tính tay/Python (bài mở) chỉ tính đề trong sách. Những bài có mã 2.21, 3.25 hoặc 4.24 là bài mở. “Bài 1” ở ba chương cuối sách có ba định danh riêng. Các trang giao nhau ở chỗ một chương kết thúc giữa trang và chương sau bắt đầu ngay bên dưới. [Sách bài tập, đề ở trang PDF 3–38, đáp án ở 39–41](../materials/B%C3%A0i%20t%E1%BA%ADp%20H%E1%BB%8Dc%20m%C3%A1y%20v6-Image.pdf)

| Chương web | Mã trong sách chuyển vào | TN | Bài mở | Bổ sung ngoài sách |
|---|---|---:|---:|---|
| 1 · Tổng quan và toán cơ sở | 1.1–1.6, 1.9–1.10, 1.12–1.17, 1.19–1.20 | 16 | 0 | Đánh dấu phần Bayes, Naive Bayes, làm mượt Laplace là mở rộng. Soạn hoạt động vấn đáp, tính tích vô hướng và kiểm tra bằng Python |
| 2 · Hồi quy tuyến tính và quá khớp | 2.1–2.25, thêm 1.8 và 1.11 | 22 | 5 | Gắn bảng dữ liệu, phép tính dự đoán và hình học L1/L2 với ví dụ slide |
| 3 · GD, Perceptron và ANN | 3.1–3.16, 3.19–3.24, 3.26–3.30, thêm 1.7, 1.18 và toàn bộ 4.1–4.28 | 40 | 17 | Nối PLA với MLP, ReLU, lan truyền xuôi/ngược. Phân biệt tính đạo hàm và cập nhật trọng số |
| 4 · ID3 và CART | 5.1–5.25 | 20 | 5 | Thêm bài dựng tay cây buys_computer từ trang 31 slide 4.1, liên kết sang bài Python 5.22 |
| 5 · Logistic và SVM | 6.1–6.20, Bài 1–5 sách Ch.6 | 20 | 5 | Biến bù, tham số C, kernel trick, đối chiếu lề cứng và lề mềm |
| 6 · Phân cụm và PCA | 7.1–7.30, Bài 1–8 sách Ch.7 | 30 | 8 | DBSCAN trong sách. Đề xuất biên soạn 12 câu TN và 3 bài mở PCA |
| 7 · Ensemble Learning | 8.1–8.20, Bài 1–5 sách Ch.8 | 20 | 5 | Random Forest, OOB, AdaBoost, Gradient Boosting, XGBoost. Gắn với từng câu và ví dụ bootstrap |
| 8 · Đánh giá hiệu năng | 3.17, 3.18 và bài mở 3.25 | 2 | 1 | Đề xuất biên soạn 18 câu TN và 4 bài mở về đánh giá |
| **Tổng từ sách** | **216 đề có định danh riêng** | **170** | **46** | **Sau bổ sung PCA và đánh giá có 200 TN** |

Trong PDF **sách bài tập**, Ch.1 nằm ở trang 3–5, Ch.2 ở 6–9, Ch.3 ở 10–14, Ch.4 ở 15–20, Ch.5 ở 20–25, Ch.6 ở 25–28, Ch.7 ở 29–34 và Ch.8 ở 34–38. Mỗi đề thuộc đúng một chương chính trên web. Đề có thể được dẫn chiếu từ nhiều bài học.

## Bảng đáp án in để soát khi nhập liệu

Mỗi ô ghi đáp án theo thứ tự tăng dần của mã trong **chương sách**. Bảng này chép từ ảnh trang gốc. Đáp án dùng để chấm còn cần đối chiếu đề và phép giải. Sách chỉ cung cấp bảng cho phần TN.

| Chương sách | Câu 1–10 | Câu 11–20 | Câu 21–30 | Trang PDF |
|---|---|---|---|---:|
| 1 | C C B C C B C C B A | B C B C B C C B B C | — | 39 |
| 2 | B B B C B A A C B B | D D C C C B B B D C | — | 39 |
| 3 | B C C A B C C C B B | C C B B D A B A D D | — | 39 |
| 4 | B C B C C A B B D A | D C B A B C A C C D | — | 39 |
| 5 | C B A B C C D B C C | B A B B B A B C C B | — | 40 |
| 6 | C B B C B C C B B B | B A C A B C D B C C | — | 40 |
| 7 | B C B C C B C B B B | B A A B B C B C B B | A C B B B A B B B B | 40 |
| 8 | B B C C B B B C B C | B B B B C B C B C C | — | 41 |

## Điểm đã đối chiếu trực tiếp

- **[BT 4.19–4.20 và 4.24–4.25], PDF 18–19.** Bản in cho vector cột x = (1, 2)ᵀ, W⁽¹⁾ = I₂ và W⁽²⁾ = [1, 1]. Với bias bằng 0, z⁽¹⁾ = a⁽¹⁾ = (1, 2)ᵀ, z⁽²⁾ = ŷ = 3. BT 4.19 khớp **C**. Khi y = 5, J = ½(ŷ − y)² = 2, đạo hàm theo đầu ra là −2. Gradient theo W⁽²⁾ là hàng [−2, −4], khớp **D** cho 4.20. Với 4.25, sai số tầng ẩn là (−2, −2)ᵀ, nên gradient theo W⁽¹⁾ là ma trận 2×2 có cả hai hàng bằng [−2, −4]. Dòng yêu cầu ở 4.24 có ký hiệu tầng lặp, cần ghi chú khi trình bày trọn chuỗi lan truyền xuôi.
- **Slide 4.1 trang 19, 22 và [BT 5.1].** Bảng thời tiết có 5/14 và 9/14. Kết quả slide khoảng 0,65 tương ứng 0,6518 nat khi dùng ln, hoặc 0,9403 bit khi dùng log₂. Ở trang 22, hai xác suất của nhánh rainy là 2/5 và 3/5, nên hai trọng số trong tổng entropy phải là 2/5 và 3/5. Với tỷ lệ 70/30 của BT 5.1, kết quả là 0,8813 bit, khớp C. Đổi cơ số nhân mọi gain với cùng một hằng số dương nên thứ tự chọn thuộc tính giữ nguyên.
- **[BT 5.2], đề PDF 20, đáp án PDF 40.** Gain là entropy trước chia trừ tổng entropy các nút con có trọng số. B đảo phép trừ, C nói ID3 chọn gain nhỏ nhất. Đề yêu cầu chọn *phát biểu sai*, sách ghi B. Giữ nguyên bốn lựa chọn, chấm đúng khi chọn riêng B hoặc C và hiển thị đính chính sau khi nộp.
- **[BT 5.22], PDF 24 và slide 4.1 trang 31.** Cả hai bảng mua máy tính có 14 hàng. Slide dùng nhãn tiếng Anh, sách dùng nhãn tiếng Việt và yêu cầu viết hai hàm dựng cây, dự đoán. Dùng chung dữ liệu đã đối chiếu từng hàng, giữ hai đầu bài và hai nguồn để luyện tay rồi kiểm tra bằng Python.
- **[BT 6.6], PDF 25 và slide 5.2 trang 19.** Ở chuẩn hóa hard-margin, khoảng cách từ mặt quyết định đến siêu phẳng đỡ gần nhất là 1/‖w‖. Bề rộng giữa hai siêu phẳng đỡ là 2/‖w‖. Sách chọn C theo bề rộng hai biên. Khi biên tập cần nêu quy ước ngay trong đề, giữ cách viết gốc trong chú thích.
- **PCA, slide 6.2 trang 29–33.** Slide đặt mỗi mẫu trong một cột, trừ vector trung bình, tính S = X̂X̂ᵀ/N, rồi Z = UₖᵀX̂. Bài Python cần nói rõ chiều ma trận khi dùng cách đặt mẫu theo hàng và mẫu số nếu so với hiệp phương sai mẫu.
- **[BT 7.9], PDF 30.** Bảng khóa ghi B (“luôn giảm”). Giá trị WCSS tối ưu không tăng khi thêm tâm và có thể giữ nguyên, chẳng hạn khi WCSS đã bằng 0. Quá trình chạy với khởi tạo riêng có thể rơi vào các nghiệm cục bộ khác nhau. Khi biên tập phương án cần bảo toàn bản in và ghi rõ điều kiện của phát biểu đã chỉnh.
- **Chương sách 8, Bài 4, PDF 38.** Tám mẫu theo thứ tự đã cho có nhãn −1 ở x = 1, 2, 3 và +1 ở x = 4 đến 8. Một decision stump có ngưỡng 3,5 phân loại đúng hết ngay vòng đầu. Bài yêu cầu T = 3, nhưng trọng số AdaBoost chứa log((1 − ε)/ε) với ε = 0. Lời giải cần xử lý dừng sớm khi đã phân loại hoàn hảo, tránh tạo hai vòng cập nhật giả.

## Phạm vi phần tự biên soạn

| Chủ đề | Phân bổ TN | Bài mở dự kiến |
|---|---|---|
| PCA · 12 câu | 3 câu về định tâm, đổi cơ sở, hiệp phương sai. 3 về trị riêng, trực giao, trace. 3 về phép chiếu và dựng lại. 3 về phương sai giữ lại, chọn K, diễn giải ví dụ ảnh | (1) Tính PCA 2D từ dữ liệu thô đến tọa độ chiếu. (2) Chọn K từ phổ trị riêng, tính sai số tái tạo và giải thích bằng hình. (3) Kiểm tra phép chiếu và tái tạo bằng NumPy, đối chiếu quy ước với ví dụ Yale |
| Đánh giá · 18 câu | 5 câu về ma trận nhầm lẫn, accuracy, precision, recall, F1. 3 về micro/macro. 5 về hold-out, stratified, repeated hold-out, K-fold và LOOCV. 3 về chọn tham số, tách tập test. 2 về đọc learning curves | (1) Tính tay chỉ số nhị phân và giải thích chi phí bỏ sót. (2) Từ ma trận 3 lớp tính theo lớp, micro và macro. (3) Thiết kế quy trình chọn mô hình cho tập lệch lớp, chỉ rõ dữ liệu ở từng bước. (4) Đọc đồ thị accuracy theo cỡ mẫu ở slide 8 trang 28 và phân tích giới hạn của kết luận |

Khi lập chỉ mục, dùng nhãn riêng như [PCA 01] và [ĐG 01] cho câu mới. Tên chương trên web, mã sách và trang PDF là ba trường độc lập. Các hoạt động ôn vấn đáp do người biên soạn thêm cũng có xuất xứ riêng.
