# Kiểm toán giáo trình Học máy

Ngày nghiệm thu 10/12/2026. Bản bàn giao chạy từ `index.html` trên Windows, với mạng bị tắt trong ngữ cảnh kiểm thử. [Mở giáo trình](../index.html)

## Kiểm kê học liệu

| Chương | Mục lý thuyết | Trắc nghiệm gốc | Trắc nghiệm mới | Bài mở gốc | Bài mở bổ sung | Bài có Python |
|---|---:|---:|---:|---:|---:|---:|
| 1 · Tổng quan và toán | 4 | 16 | 0 | 0 | 2 | 1 |
| 2 · Hồi quy và quá khớp | 5 | 22 | 0 | 5 | 0 | 1 |
| 3 · GD, Perceptron và ANN | 6 | 40 | 0 | 17 | 0 | 5 |
| 4 · ID3 và CART | 5 | 20 | 0 | 5 | 1 | 4 |
| 5 · Logistic và SVM | 6 | 20 | 0 | 5 | 0 | 2 |
| 6 · Phân cụm và PCA | 6 | 30 | 12 | 8 | 3 | 7 |
| 7 · Ensemble | 5 | 20 | 0 | 5 | 0 | 4 |
| 8 · Đánh giá | 6 | 2 | 18 | 1 | 4 | 1 |
| **Tổng** | **43** | **170** | **30** | **46** | **10** | **25** |

Có **200 câu trắc nghiệm**, **798 lời giải theo phương án** và **56 bài mở**. BT 6.10 là câu đúng/sai gồm hai lựa chọn. Mười bài mở bổ sung gồm hai bài nền tảng, bài dựng cây buys_computer cuối slide 4.1, ba bài PCA và bốn bài đánh giá. Cả 305 trang của 13 bộ slide đều có ảnh, diễn giải riêng và liên kết PDF.

## Kết quả kiểm tra

| Hạng mục | Kết quả | Phạm vi thực hiện |
|---|---|---|
| Mã bài và khóa sách | PASS | Đọc bảng in ở trang PDF 39–41, kiểm tra 170/170 khóa theo mã sách, đối chiếu chương đích, mã trùng, trang nguồn và ngoại lệ chấm |
| Nội dung và điều hướng | PASS | Kiểm đủ mã 46 bài mở gốc, phần bổ sung, lý do của mọi phương án, gợi ý và lời giải. Kiểm tra đích lý thuyết của cả 200 thẻ sau chấm và liên kết ngược từ 43 mục |
| Cú pháp và toán | PASS | Phân tích HTML5 ở chế độ nghiêm ngặt, biên dịch tất cả script ứng dụng, phân tích phần JSON trong module, render 210 biểu thức bằng KaTeX với chế độ ném lỗi. Quét dấu hiệu nội dung bỏ dở |
| Tính toán độc lập | PASS | Sai phân trung tâm cho gradient hai tầng ANN, entropy và gain, bốn bước GD, bề rộng lề, WCSS, trọng số AdaBoost, phương sai hình chiếu và F1 micro/macro |
| Python | PASS | Chạy riêng cả 25 ví dụ bằng Python 3.12, NumPy 2.5.5, scikit-learn 1.10.0, pandas 3.1.2 và Matplotlib 3.11.2. Giao diện hiển thị đầu ra mẫu. Thời gian huấn luyện phụ thuộc máy |
| Chạy từ tệp | PASS | Chrome 159.0.8154.58 và Edge 158.0.4370.61 mở bằng `file://`, tải font và KaTeX tại chỗ, giải mã đủ 305 ảnh slide. Thử đường dẫn có khoảng trắng và dấu tiếng Việt |
| Chấm và lưu | PASS | Chấm riêng B/C ở 5.2, làm lại câu sai, lưu nháp rồi tải lại giữa lượt, tổng kết lượt có 19 câu bỏ trống và lưu lịch sử sau nộp. Lưu dấu đã học, đã ôn, vị trí và giao diện. Thử cả khi trình duyệt chặn lưu |
| Giao diện và trợ năng | PASS | Kiểm tra tại 320, 375, 768, 1024, 1440 px ở hai chế độ màu. Kiểm tra tràn ngang, vùng bấm, phóng to 200%, menu di động, tìm có dấu và không dấu, biểu đồ PCA bằng bàn phím, sao chép mã và trả focus sau khi đóng hộp thoại |
| axe-core 4.14.1 | PASS | 20 trạng thái trên Edge, gồm trang chủ, tìm kiếm, lý thuyết có slide và công thức, câu đã chấm, bài mở có Python. Kiểm tra tên truy cập, cấu trúc tiêu đề, tương phản chữ và vùng cuộn bằng bàn phím |

Đã xem ảnh chụp giao diện sáng/tối và di động. Bộ kiểm tra đọc cây trợ năng của trình duyệt để xác minh nội dung phản hồi. Phạm vi này bao gồm viewport mô phỏng trên Windows; thử nghiệm trực tiếp với người dùng trình đọc màn hình hoặc trên điện thoại vật lý nằm ngoài số đo tự động.

## Quy ước học thuật đã xử lý

- **BT 4.19, 4.20, 4.24, 4.25.** Bản in có ma trận đơn vị hai chiều ở tầng ẩn và hàng [1, 1] ở tầng cuối. Đầu ra bằng 3. Với y = 5, gradient tầng cuối là [−2, −4], gradient tầng ẩn có hai hàng [−2, −4].
- **BT 5.2.** Khóa in ghi B. Vì cả B và C đều là phát biểu sai về Information Gain, chọn riêng một trong hai được trọn điểm. Sau khi chấm, trang hiển thị khóa in, đính chính và lời giải cả bốn phương án.
- **ID3 và CART.** Bài dùng bit ghi rõ log₂. Ví dụ thời tiết của slide dùng ln nên có đơn vị nat. Trong trang ví dụ CART, chú giải phân biệt phép tính Gini cho nhiều nhóm với phép chia nhị phân của CART chuẩn.
- **BT 6.6 và 7.9.** Nêu rõ lề SVM toàn dải và khoảng cách một phía. Bổ sung điều kiện cho phát biểu về WCSS khi tăng K, kèm cách ghi của bản in. Các câu gốc có liên kết về trang đề để xem nguyên văn.
- **Sách Ch.8, Bài 4.** Dữ liệu có stump phân loại đúng ngay ở ngưỡng 3,5. Mã phát hiện lỗi bằng 0 và dừng sớm. Bài giải giải thích giới hạn của α trong trường hợp đó. [Đối chiếu nguồn và khóa in](ban-do-nguon.md)

## Chạy lại

Các lệnh dưới đây chạy từ thư mục chứa `index.html`. Node.js dùng các thư viện chuẩn và bản KaTeX đã đóng gói. Kiểm toán Python dùng thêm `html5lib`, `numpy`, `scikit-learn`, `pandas`, `matplotlib` và `playwright`. Đọc giáo trình chỉ cần trình duyệt.

```powershell
node tools/audit.cjs
python tools/check-calculations.py
python tools/check-python.py
python tools/check-browser.py
```

Để chọn một trình duyệt Chromium khác, truyền `--browser` và đường dẫn đến tệp thực thi. Để chạy bộ trợ năng, truyền đường dẫn đến bản `axe.min.js` đã cài. Ví dụ sau dùng axe-core trong `node_modules` của thư mục hiện tại.

```powershell
python tools/check-accessibility.py --axe node_modules/axe-core/axe.min.js
```

Sau khi sửa học liệu, chạy `node tools/build-search.cjs` rồi chạy lại kiểm toán. Bộ kiểm toán xác minh chỉ mục tìm kiếm khớp dữ liệu, đồng thời kiểm tra SHA-256 của PDF để phát hiện khi bản sách dùng làm chuẩn đã thay đổi.
