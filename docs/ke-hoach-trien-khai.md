# Kế hoạch triển khai giáo trình Học máy tương tác

**Sản phẩm bàn giao cho sinh viên** là một thư mục có thể mở bằng cách nhấp đúp `index.html`. Từ một bài đọc, sinh viên có thể xem công thức và ví dụ trong slide, thử một câu trắc nghiệm liên quan, rồi tự trình bày và mở lời giải vấn đáp. Bài cuối kỳ vấn đáp chiếm 50% điểm môn học, nên phân hệ vấn đáp có vị trí ngang với lý thuyết và trắc nghiệm ngay từ chương 1.

Hai tài liệu dùng khi triển khai là [Design System](../design-system/MASTER.md) và [bản đồ slide, mã bài, đáp án in và đính chính](ban-do-nguon.md). Giai đoạn đầu đã hoàn thành kiểm kê và thiết kế. Các tệp ứng dụng trong sơ đồ dưới đây là **cấu trúc đề xuất**.

## Cấu trúc thư mục

```text
index.html                         Điểm mở duy nhất cho sinh viên
assets/
  css/                             Token sáng/tối, bố cục, thành phần sư phạm
  fonts/                           Font đọc, tiêu đề, mã và các giấy phép
  icons/                           Nguồn SVG dùng để đóng gói icon trong trang
  figures/                         Sơ đồ hình học, biểu đồ kèm nhãn và mô tả
vendor/katex/                      Bộ hiển thị toán và font đi kèm, lưu cục bộ
app/
  shell.js                         Danh mục, định tuyến hash, mục lục, tải phân hệ
  lesson.js                        Bài đọc, hình, bảng, accordion và khối Python
  math.js                          Hiển thị toán cho nội dung vừa mở
  quiz.js                          Chọn đáp án, nộp bài, phản hồi và luyện lại
  search.js                        Tìm theo mã, thuật ngữ, tên chương và kỹ năng
  progress.js                      Vị trí học, trạng thái từng mục và lượt làm
content/
  catalog.js                       Danh mục chương và đường dẫn nội dung
  search-index.js                  Chỉ mục nhẹ sinh từ dữ liệu biên soạn
  sources.js                       Mã tài liệu, tên PDF, quy ước số trang
  ch01/ … ch08/                    Mỗi chương có ba tệp bên dưới
    theory.js                      Tiểu mục, diễn giải, ví dụ và chỉ dẫn về slide
    quiz.js                        Đề gốc, khóa sách, đáp án đã xét, lời giải
    practice.js                    Vấn đáp, bài tính tay và bài Python
tools/                             Công cụ biên soạn và kiểm định khi phát triển
materials/                         Bộ PDF gốc dùng để đối chiếu
design-system/MASTER.md            Quy chuẩn thiết kế đã lập
docs/                              Bản đồ nguồn và kế hoạch này
```

**Đường dẫn dự kiến** `index.html#/chuong/4/trac-nghiem/bt-5-2` đưa thẳng tới câu 5.2 trong chương Cây quyết định. Dùng liên kết tương đối và tệp JS kiểu script cổ điển để mở ở cả `file://` và máy chủ tĩnh. Nội dung đăng ký theo mã chương/phân hệ. Trang đầu chỉ cần danh mục, chỉ mục tìm kiếm và bộ điều hướng. Khi mở phân hệ mới, nạp đúng tệp, chỉ hiển thị kết quả cho đường dẫn đang hoạt động. Đổi chương nhanh hoặc bấm Quay lại khi tệp đang nạp vẫn phải tới đúng bài.

KaTeX, font và hình đi cùng thư mục phát hành. Thực hiện kiểm thử ngoại tuyến từ lần mở đầu, kể cả font toán và icon SVG. Nếu trình duyệt mục tiêu chặn font cục bộ, đóng gói font cần thiết thành dữ liệu nhúng trong CSS phát hành. Công cụ sinh chỉ mục và kiểm định chỉ dành cho người biên soạn. Sinh viên đọc, làm bài, xem kết quả và sao chép ví dụ Python ngay trên trình duyệt. Mã Python được chạy kiểm tra ở khâu biên soạn.

## Định danh và nguồn học thuật

| Đối tượng | Dữ liệu cần có | Ví dụ hoặc quy tắc |
|---|---|---|
| Một tiểu mục lý thuyết | Mã ổn định, chương, mục tiêu, khối nội dung, trang nguồn, bài liên quan | Phần PCA nối trang 29 về định tâm, trang 30 về hiệp phương sai và trang 33 về phép chiếu |
| Một câu trắc nghiệm | Mã, nhãn hiển thị, chương web, nguồn đề và trang, nội dung đầy đủ, danh sách lựa chọn có mã, khóa in và trang đáp án, lựa chọn chấp nhận sau kiểm chứng, lý do từng lựa chọn | `bt-5-2` hiện [BT 5.2] ở chương 4. Khóa in B, chấp nhận B hoặc C. `bt-6-10` chỉ có hai lựa chọn Đúng/Sai |
| Một bài mở | Mã nguồn, các ý của đề, loại bài, gợi ý, từng bước hoặc khung trả lời, code và kết quả kiểm tra nếu có | `bt-3-25` ở chương web 8. `sach-6-bai-1` và `sach-7-bai-1` chỉ hai đề khác nhau |
| Một câu tự biên soạn | Mã riêng, chủ đề, mục tiêu kiểm tra, trang slide làm cơ sở, lời giải độc lập | `pca-q01` hiển thị [PCA 01]. Trường khóa in để trống theo loại nguồn |
| Một lời đính chính | Phiên bản gốc, cách diễn đạt khi luyện, lý do và ảnh/trang đối chiếu | Khi đề dùng từ “margin”, ghi rõ khoảng cách một phía hoặc bề rộng hai phía. Khi phép tính không xác định, nêu điều kiện và cách xử lý |

Lưu số chương trong sách độc lập với chương đang dạy. Một mã có đúng một bản ghi chính, mọi liên kết và tiến độ cùng trỏ về mã đó. Nếu phải sửa câu sau phát hành, giữ mã, tăng phiên bản nội dung và tính lại kết quả từ lựa chọn đã lưu khi còn tương thích. Ghi nguồn đến trang và tiểu mục cho cả bảng dữ liệu lẫn hình vẽ lại.

## Luồng học và cách chấm

1. **Đọc.** Mở tiểu mục theo mục lục. Mỗi khái niệm có ký hiệu, lý do dùng, trực giác hoặc hình học, ví dụ gốc, điều kiện và giới hạn áp dụng. Đặt câu “Nếu thay đổi dữ kiện này thì sao?” ngay sau ví dụ phù hợp. Liên kết “Luyện câu liên quan” đi đến đúng mã BT.
2. **Luyện từng câu.** Chọn phương án rồi bấm “Kiểm tra” để chấm ngay. Hiện phép tính cho câu số và giải thích riêng từng lựa chọn hiện có. Với bài có nhiều phương án hợp lệ như 5.2, mỗi phương án hợp lệ đều nhận trọn điểm. Giữ nguyên thứ tự A/B/C/D để sinh viên tra bản in.
3. **Làm cả chương.** Lưu lựa chọn tạm, giữ kín lời giải đến lúc nộp. Khi nộp, hiển thị số đúng/tổng số câu của lượt, số sai và số bỏ trống. Một câu bỏ trống có 0 điểm và trạng thái riêng. Nộp lặp hoặc tải lại màn hình kết quả không tạo lượt mới.
4. **Ôn sai.** Lọc theo kết quả đã chấm gần nhất. Khởi tạo lượt luyện lại bằng danh sách mã tại thời điểm bắt đầu. Điểm của lượt mới có mẫu số riêng, vẫn xem được kết quả lượt trước. Không có câu sai thì hiển thị kết quả hiện tại và đường về chương.
5. **Vấn đáp và thực hành.** Sinh viên tự nói hoặc tính trước khi mở gợi ý, sau đó mở lời giải. Bài lý thuyết có khung khái niệm, nguyên lý, các bước, ưu/nhược điểm và ví dụ. Bài tính tay hiện dữ kiện rồi lần lượt đến kết quả. Bài lập trình có đầu vào tái lập được, code Python đầy đủ, chú thích, cách đọc đầu ra và nút sao chép.
6. **Quay lại học.** Lưu theme, vị trí đọc, mục đã học, bài đã tự ôn, lựa chọn nháp và lượt đã chấm trong `localStorage` có phiên bản. Kiểm tra khả năng ghi/đọc thực tế, bảo vệ dữ liệu khi thay đổi cấu trúc và khôi phục phần đọc được khi có lỗi. Khi trình duyệt chặn lưu trên thiết bị, vẫn làm bài được bằng bộ nhớ trong phiên và hiển thị “Tiến độ chỉ lưu trong phiên này”. Hành vi lưu trữ trên URL `file:` phụ thuộc trình duyệt. [Tài liệu Web Storage của MDN](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

Tìm kiếm lập chỉ mục cả tiêu đề, nội dung câu hỏi, từ khóa Anh–Việt và mã nguồn, trả về đoạn trích có dấu. Chuẩn hóa truy vấn để “hoi quy”, “cay quyet dinh”, “[BT 5.14]” và “5.14” tới được mục phù hợp. Tra cứu không làm lộ đáp án khi sinh viên đang làm cả chương. Khi nhảy sang đọc lại lý thuyết, giữ các lựa chọn nháp.

## Thứ tự thực hiện

| Đợt | Công việc | Sản phẩm dùng để nghiệm thu |
|---|---|---|
| 1 · Khung và một bài hoàn chỉnh | Dựng shell, theme, tìm kiếm, tiến độ, KaTeX, quiz và accordion. Dùng entropy và BT 5.2 làm bài thử xuyên suốt | Mở từ ổ đĩa khi ngắt mạng, tìm 5.2, chọn C, xem giải thích, tra PDF, tải lại và thấy kết quả. Kiểm tra riêng chế độ nộp cả chương |
| 2 · Chương 1–2 | Soạn tổng quan, toán, hồi quy và quá khớp. Dùng ví dụ ba căn nhà và bài chiều cao/cân nặng. Làm rõ Bayes mở rộng, chuẩn bị hình học LASSO/Ridge | 38 TN gốc, 5 bài mở gốc, đủ ba phân hệ cho cả hai chương, đối chiếu từng bảng và ví dụ |
| 3 · Chương 3–4 | Nối GD với PLA và ANN, tính gradient bằng tay và đối chiếu sai phân. Hoàn thành ID3/CART, dựng và kiểm tra cây buys_computer | 60 TN gốc, 22 bài mở gốc, thêm bài từ slide 4.1. Kiểm tra riêng nhóm ma trận 4.19–4.25 và đính chính về gain |
| 4 · Chương 5–6 | Từ sigmoid đến lề SVM, K-means, DBSCAN, PCA. Phục hồi từng bộ dữ kiện tính tay và gắn nguồn cho ví dụ PCA | 50 TN gốc, 13 bài mở gốc, thêm 12 TN và 3 bài mở PCA. Kiểm tra trực tiếp phép chiếu và dựng lại |
| 5 · Chương 7–8 | Bootstrap, ba cách kết hợp, Random Forest/OOB và các thuật toán boosting. Hoàn thành quy trình chọn mô hình, micro/macro và learning curves | 22 TN gốc, 6 bài mở gốc, thêm 18 TN và 4 bài mở đánh giá. Đối chiếu kết quả tính tay với Python |
| 6 · Nghiệm thu | Rà chỉ mục, nguồn, khóa đáp án, công thức, ví dụ Python, trình duyệt và checklist thiết kế | Biên bản cho từng chương, liên kết lỗi đã sửa và kết quả kiểm thử ngoại tuyến, hai theme, bàn phím và màn hình nhỏ |

## Điều kiện nghiệm thu bản hoàn chỉnh

- **Độ phủ.** Đối chiếu từng trang của 13 slide với tiểu mục tương ứng, đánh dấu riêng trang bìa, thông tin môn, tham khảo hoặc liên hệ. Đối chiếu mọi định nghĩa, bảng số, biểu đồ, ví dụ và bài cuối slide với bản gốc. Mỗi trang có ý nghĩa học thuật cần có mục tiếp nhận trong giáo trình.
- **Ngân hàng.** Đủ 170 mã TN và 46 mã bài mở từ sách, mỗi mã thuộc một chương. Đối chiếu cả tập định danh và số lượng, kể cả ba nhóm Bài 1–5/1–8/1–5. Sau phần tự biên soạn có 200 TN. Kiểm riêng 7 bài mở mới PCA/đánh giá, bài buys_computer và hoạt động ôn tập của chương 1.
- **Đáp án.** Đọc ảnh đề → phục hồi ký hiệu và quy ước → giải độc lập → so với khóa in → ghi kết luận và nguyên nhân nếu lệch. Kiểm đủ từng lựa chọn đang có và mọi ý a/b/c của bài mở. Kiểm phép tính bằng cách thứ hai khi có thể, như sai phân hữu hạn cho gradient hoặc thử dự đoán trên từng hàng của bảng cây.
- **Toán và Python.** Duyệt toàn bộ chuỗi LaTeX bằng KaTeX với chế độ báo lỗi. Mở bản render để so ma trận, mũ, chỉ số và dấu tiếng Việt với ảnh nguồn. Chạy các ví dụ Python với dữ kiện đã nêu, cố định hạt ngẫu nhiên khi so sánh. Bài toán có nhiều nghiệm hợp lệ phải ghi quy ước, như dấu vector riêng PCA.
- **Ứng dụng.** Kiểm cú pháp JS/HTML, tính duy nhất của mã, liên kết, đích tìm kiếm và đường dẫn sau khi đổi chương. Thử cả hai chế độ chấm, bỏ trống, làm lại sai, tải lại giữa lượt, nhấp nộp hai lần, dữ liệu lưu từ phiên bản trước và trường hợp bị chặn lưu. Mở `index.html` qua đường dẫn có dấu và dấu cách, tắt mạng từ đầu, kiểm tra công thức và font.
- **Giao diện.** Chạy đủ checklist của Design System trên các kích thước đã định, đọc được đồ thị và lời giải dài, có focus rõ, thao tác được bằng bàn phím và trình đọc màn hình. Kiểm tra tìm kiếm khi bộ gõ tiếng Việt đang ghép ký tự. Ghi kết quả quan sát từ bản chạy thật trước khi công bố đạt.
