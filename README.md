# Giáo trình Học máy

Mở **index.html** bằng Chrome hoặc Edge để học ngoại tuyến. Khi chuyển sang máy khác, sao chép cả thư mục dự án để giữ các tệp nội dung, phông chữ, hình và PDF bên cạnh trang chính. [Mở giáo trình](index.html)

## Cách học

- Chọn một chương và đọc một mục lý thuyết. Trong **Đọc slide gốc**, chọn trang để xem hình, diễn giải và liên kết đến đúng trang PDF. Cuối mỗi mục có công thức tính nhanh, điều kiện áp dụng, bẫy và các câu luyện liên quan.
- Trong **Trắc nghiệm**, chọn **Kiểm tra đáp án** để chấm từng câu hoặc **Làm cả chương** để nộp một lượt. Sau khi chấm, xem lý do đúng/sai của từng phương án. Chọn **Ôn lại mục lý thuyết** để quay về đúng nội dung.
- Trong **Vấn đáp & thực hành**, đọc đề trước khi mở gợi ý hoặc lời giải. Bài lập trình có mã sao chép được và kết quả chạy mẫu. Tự đánh dấu **Đã ôn** khi có thể trình bày lại cách giải.
- Nhấn **Ctrl K** hoặc **⌘ K** để tìm theo thuật ngữ hay mã bài, kể cả các bài đã chuyển chương. Nút chế độ màu ở góc trên chuyển giữa hệ thống, tối và sáng.

Tiến độ được lưu bằng `localStorage` trong trình duyệt đang dùng. Mở lại cùng đường dẫn để tiếp tục. Nếu trình duyệt chặn lưu trữ, trang vẫn chấm bài và giữ kết quả trong phiên hiện tại.

## Nội dung

Có 8 chương, 43 mục lý thuyết, 200 câu trắc nghiệm và 56 bài vấn đáp, tính tay hoặc thực hành. Các trang PDF được đánh số từ 1 theo trình xem. Số in ở chân trang sách bài tập nhỏ hơn số trang PDF một đơn vị. [Bản đồ nguồn và khóa in](docs/ban-do-nguon.md)

- `content/ch01` đến `content/ch08` chứa lý thuyết, chú giải slide, đề trắc nghiệm và bài thực hành theo chương.
- `app` chứa điều hướng, tìm kiếm, trình đọc, bộ chấm và lưu tiến độ. `assets` và `vendor` cung cấp hình, chữ và KaTeX cục bộ.
- `materials` chứa 14 PDF gốc. `tools` chứa bộ kiểm toán và lệnh tạo lại chỉ mục tìm kiếm.

Kết quả đối chiếu, phiên bản trình duyệt và các lệnh chạy lại nằm trong báo cáo. [Kiểm toán bàn giao](docs/kiem-toan.md)
