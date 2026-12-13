COURSE[3].theory = [
  {
    "id": "gd",
    "title": "Gradient và độ dài bước",
    "slides": [
      [
        4,
        1,
        22
      ]
    ],
    "ext": false,
    "body": [
      "Đạo hàm mô tả độ dốc địa phương. Trong nhiều chiều, gradient chỉ hướng tăng nhanh nhất theo chuẩn Euclid. Khai triển bậc nhất tại w cho thấy bước −ηg làm thay đổi loss xấp xỉ −η‖g‖². Với bước quá dài, xấp xỉ địa phương mất hiệu lực.",
      "Bắt đầu ở w₀, tính gradient, cập nhật rồi kiểm tra chuẩn gradient, độ thay đổi loss hoặc ngân sách vòng lặp. Nếu gradient Lipschitz với hằng số L, bước cố định đủ nhỏ (chẳng hạn 1/L) cho giảm loss. Hàm lồi có điểm dừng là cực tiểu toàn cục. Với mạng sâu, điểm dừng còn có thể là điểm yên ngựa."
    ],
    "formula": "w_{t+1}=w_t-\\eta\\nabla J(w_t),\\quad f(x)=x^2+5\\sin x,\\quad f'(x)=2x+5\\cos x",
    "example": "Với hàm trong slide và x₀=0, η=0,1, đạo hàm là 5 nên x₁=−0,5. Độ dốc mới −1+5cos(0,5)≈3,388, cho x₂≈−0,839. Với hồi quy tuyến tính, thay đạo hàm vô hướng bằng Xᵀ(Xw−y)/N.",
    "trap": "Không trừ trực tiếp giá trị loss vào vector w. Với f=x², bước lặp là (1−2η)x. Điều kiện |1−2η|<1 cho 0<η<1.",
    "recall": "Một bước $w_{\\mathrm{mới}}=w-\\eta g$. Với $f(x)=a(x-x^*)^2/2$, sai lệch nhân $1-\\eta a$.",
    "condition": "Khi a>0, parabol trên cho hội tụ nếu $0<\\eta<2/a$. Gradient bằng 0 chưa đủ kết luận cực tiểu cho một hàm bất kỳ."
  },
  {
    "id": "batch",
    "title": "Batch, stochastic và mini-batch GD",
    "slides": [],
    "ext": true,
    "body": [
      "Full batch dùng gradient trung bình của tất cả mẫu nên hướng ổn định, nhưng một cập nhật cần đọc toàn bộ dữ liệu. SGD dùng một mẫu, có thể học online và tạo đường đi nhiễu. Mini-batch lấy trung bình một nhóm nhỏ, cân bằng độ nhiễu, bộ nhớ và khả năng tính toán song song.",
      "Một epoch đi qua toàn tập một lần. Nếu giữ nhóm cuối chưa đủ, số cập nhật là trần của N/B. Xáo trộn mẫu giữa các epoch khi dữ liệu cho phép. Không suy tốc độ hội tụ chỉ từ số vòng, cần xét thời gian, cỡ bước và độ nhiễu gradient."
    ],
    "formula": "g_B=\\frac1{|B|}\\sum_{i\\in B}\\nabla\\ell_i(w),\\qquad w\\gets w-\\eta g_B",
    "example": "N=1000 và B=50 cho 20 lần cập nhật; B=1 cho 1000. Với N=1003, B=50 cần 21 lần nếu giữ nhóm cuối 3 mẫu.",
    "trap": "Full batch có một cập nhật mỗi epoch, chi phí O(Nd) cho mô hình tuyến tính. SGD có chi phí mỗi bước thấp nhưng loss không nhất thiết giảm ở từng mẫu.",
    "table": [
      "Ba cách lấy gradient",
      [
        "Cách",
        "Mẫu mỗi bước",
        "Đặc điểm"
      ],
      [
        "BGD",
        "N",
        "Ổn định, tốn chi phí mỗi bước"
      ],
      [
        "SGD",
        "1",
        "Rẻ, nhiễu, hợp online"
      ],
      [
        "MBGD",
        "B",
        "Vector hóa tốt, cần chọn B"
      ]
    ],
    "recall": "Một epoch gồm 1 lượt BGD, N lượt SGD hoặc $\\lceil N/B\\rceil$ lượt mini-batch nếu giữ nhóm cuối.",
    "condition": "Ghi rõ batch size, cách xử lý nhóm cuối và loss dùng tổng hay trung bình."
  },
  {
    "id": "pla",
    "title": "Perceptron và siêu phẳng phân tách",
    "slides": [
      [
        5,
        1,
        16
      ]
    ],
    "ext": false,
    "body": [
      "Perceptron của Frank Rosenblatt là bộ phân loại nhị phân. Với y∈{−1,+1}, gộp bias vào x. Mặt wᵀx=0 chia không gian thành hai miền. Biên độ có dấu y wᵀx dương khi mẫu nằm đúng phía.",
      "Chọn một mẫu sai hoặc chạm biên, cộng ηyx vào w. Điểm có dấu của mẫu đó tăng thêm η‖x‖² nên cập nhật sửa lỗi theo hướng có lợi. Có thể xem đây là bước dưới gradient của loss max(0,−ywᵀx) với quy ước cập nhật trên biên.",
      "Nếu tập hữu hạn phân tách tuyến tính với lề dương, PLA hội tụ sau hữu hạn lỗi. Trên dữ liệu nhiễu hoặc XOR, cần giới hạn epoch hoặc giữ nghiệm có ít lỗi nhất."
    ],
    "formula": "\\hat y=\\operatorname{sign}(w^\\top x),\\qquad yw^\\top x\\le0\\ \\Rightarrow\\ w\\gets w+\\eta yx",
    "example": "w=(−2,1,0), x=(2,3,1), y=1. Điểm −4+3=−1 sai. Cộng x vào w được (0,4,1), điểm mới bằng 13.",
    "trap": "Dấu của điểm quyết định lớp, độ lớn chưa chuẩn hóa không phải khoảng cách hình học. Chỉ cập nhật khi sai hoặc chạm biên theo quy ước.",
    "recall": "Điểm sai cho $w\\leftarrow w+\\eta yx$. Sau bước đó biên có dấu của mẫu tăng thêm $\\eta\\|x\\|^2$.",
    "condition": "Tập hữu hạn có nhãn ±1 phân tách tuyến tính với lề dương thì PLA có bảo đảm hội tụ cổ điển.",
    "extension": {
      "title": "Tác giả và nhãn ở đường biên",
      "body": [
        "Frank Rosenblatt đề xuất perceptron. Với điểm số bằng 0, slide dùng nhãn +1. Khi trình bày thuật toán cập nhật mọi điểm có biên có dấu không dương, hãy ghi rõ cách xử lý trường hợp hòa này."
      ]
    }
  },
  {
    "id": "mlp",
    "title": "Kiến trúc mạng nhiều lớp và ReLU",
    "slides": [
      [
        5,
        17,
        20
      ]
    ],
    "ext": true,
    "body": [
      "Input mang đặc trưng, hidden tạo biểu diễn, output cho dự đoán. Mỗi nơ-ron tính tổng có trọng số rồi cộng bias và qua kích hoạt. Bias cho phép dịch ngưỡng khỏi gốc. Hidden là giá trị trung gian do mạng tính được, không phải nhãn quan sát.",
      "Tầng dense có m đầu vào, h đầu ra thì cần hm trọng số và h bias. Cấu hình (3,2) mô tả hai tầng ẩn. ReLU chia miền theo dấu của tiền kích hoạt, cho mạng nhiều tầng biểu diễn hàm tuyến tính từng miền. Nếu mọi kích hoạt là đồng nhất thì hợp thành vẫn chỉ là một phép affine."
    ],
    "formula": "z=Wa+b,\\qquad \\operatorname{ReLU}(z)_j=\\max(0,z_j)",
    "example": "Tầng nhận 3 đặc trưng và có 5 nơ-ron dùng W kích thước 5×3. Có 15 trọng số và thêm 5 bias nếu dùng bias.",
    "trap": "Đếm trọng số bằng tích, không cộng số nơ-ron. Tăng chiều sâu chỉ mở rộng khả năng phi tuyến khi có cơ chế phi tuyến.",
    "recall": "Tầng d đầu vào, h nơ-ron có $dh+h$ tham số nếu tính bias.",
    "condition": "Đếm theo từng kết nối đầy đủ. Tầng input chỉ cung cấp đặc trưng."
  },
  {
    "id": "forward",
    "title": "Lan truyền xuôi và kích thước ma trận",
    "slides": [],
    "ext": true,
    "body": [
      "Đặt a⁽⁰⁾=x. Ở từng tầng nhân W với kích hoạt trước, cộng bias để có z rồi áp dụng φ để nhận a. Lưu các giá trị này cho backward. Tầng cuối dùng tuyến tính cho hồi quy, sigmoid cho nhị phân hoặc softmax cho phân loại nhiều lớp.",
      "Với vector cột, số hàng W bằng số nơ-ron của tầng mới. Trong NumPy thường gom mẫu theo hàng nên phép nhân theo lô cần chuyển vị phù hợp."
    ],
    "formula": "z^{(l)}=W^{(l)}a^{(l-1)}+b^{(l)},\\qquad a^{(l)}=\\phi_l(z^{(l)})",
    "example": "BT 4.19 có $x=\\begin{bmatrix}1\\\\2\\end{bmatrix}$, $W^{(1)}=I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$, $W^{(2)}=\\begin{bmatrix}1&1\\end{bmatrix}$. Tầng ẩn trả (1,2)ᵀ. Tổng tại đầu ra là 3, ReLU giữ giá trị 3.",
    "trap": "Forward dùng tham số hiện tại để dự đoán, chưa thay trọng số. Không được đọc I₂ thành ma trận toàn số 1.",
    "recall": "$z=Wa+b$, $a'=\\max(0,z)$ theo phần tử khi dùng ReLU.",
    "condition": "Chốt chiều vector và loại kích hoạt ở cả tầng cuối trước khi nhân ma trận."
  },
  {
    "id": "backprop",
    "title": "Quy tắc dây chuyền và lan truyền ngược",
    "slides": [],
    "ext": true,
    "body": [
      "Loss biến sai khác giữa dự đoán và nhãn thành một số. Lấy đạo hàm của loss theo đầu ra rồi truyền ngược qua các phép nhân và kích hoạt. Đặt δ ở mỗi tầng là đạo hàm loss theo z của tầng đó. Đạo hàm từng trọng số là tích giữa sai số đi về và kích hoạt đi tới.",
      "Với ReLU, đạo hàm ở z>0 bằng 1 và ở z<0 bằng 0. Tại 0 cần chọn một dưới đạo hàm, thường chọn 0. Tính xong tất cả gradient mới cập nhật trọng số để backward sử dụng đúng các tham số của forward."
    ],
    "formula": "\\delta^{(l)}=((W^{(l+1)})^\\top\\delta^{(l+1)})\\odot\\phi_l'(z^{(l)}),\\quad \\nabla_{W^{(l)}}J=\\delta^{(l)}(a^{(l-1)})^\\top",
    "example": "Ở BT 4.20, ŷ=3, y=5, J=½(3−5)²=2. Đạo hàm theo đầu ra là −2. Nhân với a⁽¹⁾ᵀ=[1,2] cho gradient [−2,−4]. Tín hiệu về hai nơ-ron ẩn đều là −2.",
    "trap": "Phân biệt backprop tính đạo hàm với GD dùng đạo hàm để cập nhật. Gradient theo W phải có đúng kích thước của W.",
    "recall": "$\\nabla_W J=\\delta\\,a_{\\rm trước}^{\\top}$ và $\\nabla_b J=\\delta$.",
    "condition": "Giữ các tham số cũ trong lượt ngược. ReLU tại 0 cần quy ước dưới đạo hàm."
  }
];
