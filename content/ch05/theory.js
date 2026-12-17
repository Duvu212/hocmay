COURSE[5].theory = [
  {
    "id": "sigmoid",
    "title": "Từ điểm tuyến tính đến xác suất",
    "slides": [
      [
        8,
        1,
        12
      ],
      [
        8,
        18,
        18
      ]
    ],
    "ext": false,
    "body": [
      "Hồi quy tuyến tính có thể cho đầu ra nằm ngoài [0,1]. Với phân loại nhị phân, đặt log-odds là một hàm affine của x. Giải ngược phương trình log-odds cho hàm sigmoid. Khi một đặc trưng tăng 1 và các biến khác giữ nguyên, odds nhân với exp(wⱼ).",
      "Ngưỡng p=0,5 tương đương z=0. Thay ngưỡng dịch mặt quyết định và thay đổi trade-off giữa bỏ sót với báo động giả. Đầu ra xác suất cần được đánh giá trên dữ liệu đại diện."
    ],
    "formula": "z=w^\\top x+b,\\quad p=\\sigma(z)=\\frac1{1+e^{-z}},\\quad \\log\\frac p{1-p}=z",
    "example": "Với z=0, p=1/2. Khi z=ln3, odds bằng 3, p=3/(1+3)=0,75. Dùng ngưỡng 0,8 sẽ cho lớp 0 dù p lớn hơn 0,5.",
    "trap": "Miền giá trị chính xác là khoảng mở (0,1). Điểm tuyến tính có dấu chưa phải khoảng cách hình học nếu chưa chia chuẩn w.",
    "recall": "$p/(1-p)=e^z$, nên z=0 cho p=0,5, z=ln3 cho p=0,75.",
    "condition": "Với z hữu hạn, $0<p<1$. Muốn thành nhãn cần chọn ngưỡng."
  },
  {
    "id": "bce",
    "title": "Hợp lý Bernoulli, BCE và gradient",
    "slides": [
      [
        8,
        13,
        17
      ],
      [
        8,
        19,
        20
      ]
    ],
    "ext": false,
    "body": [
      "Nhãn y=1 có xác suất p; nhãn 0 có xác suất 1−p. Giả sử các quan sát độc lập có điều kiện theo đặc trưng, nhân các xác suất quan sát để có likelihood. Lấy âm log biến tích thành tổng dễ tối ưu và phạt mạnh dự đoán sai tự tin.",
      "Đạo hàm sigmoid là p(1−p). Khi đạo hàm BCE qua sigmoid, các thừa số rút gọn còn p−y. Nếu đặc trưng j luôn bằng 0 thì gradient dữ liệu theo wⱼ bằng 0. Hessian có dạng Xᵀdiag(pᵢ(1−pᵢ))X/N nên loss lồi. MSE đặt sau sigmoid thiếu tính lồi tổng quát này."
    ],
    "formula": "J=-\\frac1N\\sum_i[y_i\\ln p_i+(1-y_i)\\ln(1-p_i)],\\qquad \\nabla_wJ=\\frac1N\\sum_i(p_i-y_i)x_i",
    "example": "Với nhãn 1 và p=0,9, BCE≈0,105. Nếu p=0,01, BCE≈4,605. Đây là lý do nói sai một cách tự tin bị phạt nặng. Gradient bias là trung bình p−y.",
    "trap": "Loss đo mức phù hợp xác suất, accuracy chỉ xét lớp sau ngưỡng. η=0 làm bước cập nhật bằng 0 nhưng gradient vẫn có thể khác 0.",
    "recall": "Một mẫu cho gradient $(p-y)x$. Nhãn 1 trả loss $-\\ln p$, nhãn 0 trả $-\\ln(1-p)$.",
    "condition": "Công thức gradient này dùng sigmoid kết hợp BCE và vector đặc trưng hữu hạn.",
    "extension": {
      "title": "Tính lồi và gradient theo từng đặc trưng",
      "body": [
        "Với ma trận X theo hàng và p là xác suất dự đoán, Hessian của BCE trung bình theo w là $X^\\top D X/N$, trong đó $D_{ii}=p_i(1-p_i)\\ge0$. Dạng toàn phương luôn không âm nên hàm lồi. Tính lồi không bảo đảm nghiệm hữu hạn nếu hai lớp phân tách hoàn hảo mà không phạt.",
        "Mẫu i đóng góp $(p_i-y_i)x_{ij}/N$ vào gradient của hệ số j. Nếu đặc trưng bằng 0 trên mọi mẫu, đạo hàm phần dữ liệu theo hệ số đó bằng 0. Nếu dự đoán gần nhãn thật thì đóng góp gần 0 với x hữu hạn. MSE ghép sigmoid còn thêm hệ số $p_i(1-p_i)$ và không có cùng bảo đảm lồi."
      ]
    }
  },
  {
    "id": "hard",
    "title": "Siêu phẳng, khoảng cách và lề cứng",
    "slides": [
      [
        9,
        1,
        20
      ]
    ],
    "ext": false,
    "body": [
      "Vô số đường có thể tách hai lớp. SVM tìm mặt quyết định có khoảng cách nhỏ nhất đến mẫu gần nhất lớn nhất. Nhân w và b cùng một số dương không đổi mặt quyết định nên phải chuẩn hóa điểm chức năng để xác định lề.",
      "Chọn chuẩn yᵢ(wᵀxᵢ+b)≥1. Hai siêu phẳng đỡ có điểm ±1, cách mặt quyết định 1/‖w‖ mỗi bên. Cực tiểu ½‖w‖² dưới các ràng buộc sẽ cực đại độ rộng toàn dải. Lề cứng yêu cầu tập phân tách tuyến tính."
    ],
    "formula": "d(x,H)=\\frac{|w^\\top x+b|}{\\|w\\|_2},\\quad \\min_{w,b}\\tfrac12\\|w\\|_2^2,\\quad y_i(w^\\top x_i+b)\\ge1",
    "example": "Mặt x₁=2 có thể viết bằng w=(1,0), b=−2. Hai mặt đỡ x₁=1 và x₁=3 tạo dải rộng 2. Điểm x₁=5 cách mặt quyết định 3.",
    "trap": "Trong slide margin có thể chỉ một phía. BT 6.6 chọn toàn bộ dải 2/‖w‖. Luôn nêu quy ước trước khi cho kết quả.",
    "recall": "Một phía $1/\\|w\\|$, toàn dải $2/\\|w\\|$.",
    "condition": "Công thức lề này dùng chuẩn hóa $y_if(x_i)\\ge1$ cho dữ liệu phân tách tuyến tính."
  },
  {
    "id": "soft",
    "title": "Lề mềm và biến bù",
    "slides": [],
    "ext": true,
    "body": [
      "Khi có ngoại lai hoặc chồng lấn, chấp nhận vi phạm qua ξᵢ≥0. Chi phí gồm chuẩn trọng số và tổng slack nhân C. C lớn ưu tiên giảm vi phạm trên train, có thể làm biên nhạy với nhiễu. C nhỏ ưu tiên lề rộng.",
      "Tại slack nhỏ nhất, ξ=0 cho điểm đạt lề, 0<ξ<1 cho điểm đúng phía nhưng trong lề, ξ=1 ở mặt quyết định, ξ>1 ở phía sai. Dạng tương đương có loss hinge."
    ],
    "formula": "\\min\\ \\frac12\\|w\\|^2+C\\sum_i\\xi_i,\\qquad y_if(x_i)\\ge1-\\xi_i,\\quad \\xi_i=\\max(0,1-y_if(x_i))\\ \\text{ở tối ưu}",
    "example": "Với y=−1, f(x)=0,4, tích có dấu −0,4 nên ξ tối thiểu là 1,4. Nếu C=10, đóng góp slack vào mục tiêu là 14.",
    "trap": "C là mức phạt, khác learning rate. Một điểm trong dải lề chưa chắc bị phân loại sai.",
    "table": [
      "Lề cứng và lề mềm",
      [
        "Đặc điểm",
        "Hard-margin",
        "Soft-margin"
      ],
      [
        "Dữ liệu",
        "Phải tách được",
        "Cho phép nhiễu"
      ],
      [
        "Ràng buộc",
        "yf≥1",
        "yf≥1−ξ"
      ],
      [
        "Điều chỉnh",
        "Chuẩn w",
        "Chuẩn w và CΣξ"
      ]
    ],
    "recall": "$\\xi_i^{\\min}=\\max(0,1-y_if(x_i))$.",
    "condition": "Lớp sai dấu cho slack lớn hơn 1. Điểm ở đúng mặt giữa có slack tối thiểu bằng 1."
  },
  {
    "id": "dual",
    "title": "Đối ngẫu và support vectors",
    "slides": [],
    "ext": true,
    "body": [
      "Gắn một nhân tử αᵢ với mỗi ràng buộc mẫu. Điều kiện dừng theo w cho w là tổng có trọng số của các xᵢ. Theo b ta được Σαᵢyᵢ=0. Trong soft-margin có 0≤αᵢ≤C.",
      "Điểm ngoài dải lề đúng phía có α=0 và không đóng góp vào dự đoán. Điểm có 0<α<C nằm trên biên đỡ. Mẫu vi phạm lề có α=C ở nghiệm chuẩn. Trong tình huống suy biến, một điểm trên biên vẫn có thể có α=0."
    ],
    "formula": "w=\\sum_i\\alpha_i y_i x_i,\\quad \\max_\\alpha\\sum_i\\alpha_i-\\tfrac12\\sum_{ij}\\alpha_i\\alpha_j y_i y_j x_i^\\top x_j",
    "example": "N=100 mẫu trong 2D cho 100 biến α, còn w có hai tọa độ. Nếu chỉ 5 hệ số khác 0 thì chỉ 5 mẫu có mặt trong tổng dự đoán.",
    "trap": "Phân biệt điểm nằm trên mặt quyết định, điểm nằm trên mặt đỡ và support vector có hệ số khác 0.",
    "recall": "$\\alpha_i>0$ là tiêu chuẩn nhận diện support vector theo nghiệm đối ngẫu. Có N hệ số α cho N mẫu.",
    "condition": "Điểm ngoài lề có α=0. Trong trường hợp suy biến, điểm chạm lề có thể có α=0."
  },
  {
    "id": "kernel",
    "title": "Kernel trick và đường biên phi tuyến",
    "slides": [],
    "ext": true,
    "body": [
      "Trong đối ngẫu, dữ liệu chỉ xuất hiện qua tích vô hướng. Kernel hợp lệ cho biết tích vô hướng sau ánh xạ φ mà có thể tính ngay từ x,z. Nhờ vậy, siêu phẳng trong không gian đặc trưng có thể tương ứng với đường cong trong không gian ban đầu.",
      "Kernel tuyến tính trả xᵀz. RBF giảm theo khoảng cách bình phương. γ lớn cho phạm vi ảnh hưởng hẹp, có thể tạo các vùng quyết định rất nhỏ. Chuẩn hóa đặc trưng trên train và chọn C,γ qua validation."
    ],
    "formula": "K(x,z)=\\langle\\phi(x),\\phi(z)\\rangle,\\qquad f(x)=\\sum_i\\alpha_i y_iK(x_i,x)+b,\\quad K_{\\rm RBF}=e^{-\\gamma\\|x-z\\|^2}",
    "example": "Nếu hai điểm cách nhau 2 và γ=0,5 thì K=exp(−2)≈0,1353. Hai điểm trùng nhau cho K=1. Khi tăng γ ảnh hưởng của điểm xa giảm.",
    "trap": "Kernel không tự xóa mẫu nhiễu. Kernel trick tính tích trong không gian đặc trưng mà không cần tạo vector φ tường minh.",
    "recall": "$K(x,z)=\\phi(x)^\\top\\phi(z)$. RBF tại x=z bằng 1.",
    "condition": "Kernel đối xứng nửa xác định dương để diễn giải như tích vô hướng. Thang đo đặc trưng ảnh hưởng mạnh tới RBF."
  }
];
