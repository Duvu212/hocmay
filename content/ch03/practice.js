COURSE[3].practice = [
  {
    "id": "3.21",
    "label": "BT 3.21",
    "title": "Giải thích hướng hạ gradient",
    "prompt": "Trình bày hướng đi, vai trò learning rate và điều kiện dừng.",
    "steps": [
      "Với hướng đơn vị u, tốc độ đổi của J là ∇Jᵀu. Giá trị nhỏ nhất bằng −‖∇J‖ khi u ngược hướng gradient.",
      "Từ w hiện tại, tính g rồi đi đến w−ηg. Xấp xỉ bậc nhất cho thay đổi −η‖g‖². η lớn có thể phá vỡ xấp xỉ này.",
      "Lặp đến khi ‖g‖ đủ nhỏ, loss cải thiện rất ít hoặc đạt số bước cho phép. Điểm dừng của hàm không lồi cần được xem xét thêm."
    ],
    "page": 13,
    "hint": "Xét đạo hàm theo hướng với hướng có độ dài bằng một."
  },
  {
    "id": "3.22",
    "label": "BT 3.22",
    "title": "So sánh BGD, SGD và MBGD",
    "prompt": "Nêu dữ liệu mỗi lượt, chi phí, tốc độ, ưu nhược điểm và tình huống áp dụng.",
    "steps": [
      "Với N mẫu d đặc trưng và mô hình tuyến tính, BGD dùng N mẫu, tốn O(Nd) mỗi cập nhật. Hướng chính xác, thích hợp tập nhỏ, nhưng phải chờ toàn tập.",
      "SGD dùng 1 mẫu, O(d) mỗi cập nhật. Tiến nhanh theo thời gian ở dữ liệu lớn/online, nhưng điểm tối ưu bị dao động nếu giữ bước cố định.",
      "MBGD dùng B mẫu, O(Bd) mỗi cập nhật, trộn mẫu để giảm phương sai và dùng phép nhân ma trận hiệu quả. B lớn cần nhiều bộ nhớ. Với N=1000 và B=50 có 20 cập nhật/epoch, so với 1 cho BGD và 1000 cho SGD."
    ],
    "page": 13,
    "hint": "So số mẫu dùng cho một bước, chi phí mỗi bước và số bước trong một epoch."
  },
  {
    "id": "3.23",
    "label": "BT 3.23",
    "title": "Tốc độ học thay đổi quỹ đạo ra sao?",
    "prompt": "Giải thích ba mức learning rate bằng một ví dụ tính được.",
    "steps": [
      "Chọn f(x)=x², f′(x)=2x và x₀=1. Quy luật là xₜ₊₁=(1−2η)xₜ.",
      "Với η=0,01, x₁=0,98 và x₂=0,9604. Hàm giảm nhưng chậm. Với η=0,25, x₁=0,5, x₂=0,25; bình phương giá trị giảm nhanh.",
      "Với η=1,1, x₁=−1,2 và x₂=1,44, biên độ tăng. Điều kiện co là |1−2η|<1. Với hàm nhiều biến, độ cong lớn nhất chi phối mức bước an toàn."
    ],
    "page": 13,
    "hint": "Với hàm bậc hai, viết công thức cho khoảng cách từ điểm mới tới điểm cực tiểu."
  },
  {
    "id": "3.24",
    "label": "BT 3.24",
    "title": "Vấn đáp về thuật toán Perceptron",
    "prompt": "Giải thích bài toán, siêu phẳng, cách dự đoán và quy tắc cập nhật.",
    "steps": [
      "Mục tiêu là phân lớp nhị phân ±1. Điểm s=wᵀx+b, mặt s=0 là siêu phẳng và w là vector pháp tuyến.",
      "Khởi tạo tham số, duyệt từng (x,y). Dự đoán theo dấu s. Nếu ys≤0, cập nhật w←w+ηyx và b←b+ηy. Lặp đến khi trọn lượt không còn lỗi hoặc đạt giới hạn.",
      "Với x=(1,2), y=1 và tham số ban đầu bằng 0, η=1 cho w=(1,2), b=1 và s mới bằng 6. Ưu điểm là đơn giản, online. Mặt phân cách tuyến tính làm PLA đơn không giải được XOR."
    ],
    "page": 13,
    "hint": "Viết phương trình đường phân cách và thử một điểm mỗi phía trước khi trình bày cập nhật."
  },
  {
    "id": "3.26",
    "label": "BT 3.26",
    "title": "Bốn bước hạ gradient trên parabol",
    "prompt": "Cho f(x)=x²−4x+5, x₀=5, η=0,2. Tính đạo hàm, bốn lần cập nhật, giá trị hàm và nhận xét hội tụ.",
    "steps": [
      "Viết f=(x−2)²+1. Đạo hàm 2x−4. Ban đầu f(5)=10. Quy luật x mới = 0,6x cũ + 0,8.",
      "Bước 1 có g=6, x₁=5−0,2×6=3,8, f₁=1+1,8²=4,24.",
      "Bước 2 có g=3,6, x₂=3,8−0,72=3,08, f₂=1+1,08²=2,1664.",
      "Bước 3 có g=2,16, x₃=3,08−0,432=2,648, f₃=1+0,648²=1,419904.",
      "Bước 4 có g=1,296, x₄=2,648−0,2592=2,3888, f₄=1+0,3888²=1,15116544. Sai số x−2 nhân 0,6 mỗi bước, nên hội tụ về x=2, f=1."
    ],
    "page": 14,
    "hint": "Viết lại f thành bình phương hoàn chỉnh để kiểm nhanh giá trị sau từng bước."
  },
  {
    "id": "3.27",
    "label": "BT 3.27",
    "title": "Xác định nhãn từ tích vô hướng",
    "prompt": "w=(1,2,−10)ᵀ, x=(3,4,1)ᵀ đã thêm bias, nhãn thật −1. Tính điểm và kiểm tra dự đoán.",
    "steps": [
      "Nhân từng tọa độ cho 1×3=3, 2×4=8, (−10)×1=−10.",
      "Cộng được wᵀx=3+8−10=1. Dấu dương cho nhãn dự đoán +1.",
      "Nhãn thật −1 nên phân sai; tích có dấu y wᵀx=−1 xác nhận lỗi. Không cộng bias lần nữa."
    ],
    "page": 14,
    "hint": "Nhân đủ cả tọa độ bias. Chỉ lấy dấu sau khi cộng hết các tích."
  },
  {
    "id": "3.28",
    "label": "BT 3.28",
    "title": "Cập nhật một bước Perceptron",
    "prompt": "w=(−2,1,0)ᵀ, x=(2,3,1)ᵀ đã thêm bias, y=1. Kiểm tra lỗi, cập nhật với η=1 rồi tính lại điểm.",
    "steps": [
      "Điểm cũ −2×2+1×3+0×1=−1. Dự đoán −1 sai so với y=+1.",
      "Cộng yx vào w, được (−2+2,1+3,0+1)ᵀ=(0,4,1)ᵀ.",
      "Điểm mới bằng 0×2+4×3+1×1=13, dấu dương đúng nhãn. Mức tăng 14 bằng ‖x‖²=4+9+1."
    ],
    "page": 14,
    "hint": "Tính điểm trước cập nhật, dùng nhãn thật để quyết định dấu của vector cộng."
  },
  {
    "id": "3.29",
    "label": "BT 3.29",
    "title": "Viết lớp Perceptron từ đầu",
    "prompt": "Xây dựng fit và predict cho phân loại nhị phân.",
    "steps": [
      "Dùng trọng số vector và bias vô hướng, nhãn ±1. Mỗi lần gặp mẫu sai/chạm biên, cộng ηyx và ηy.",
      "Đếm lỗi theo epoch để dừng sớm khi đã phân đúng toàn bộ. Giới hạn số epoch cho dữ liệu không phân tách.",
      "Ví dụ cổng AND có ba nhãn âm và một nhãn dương. Kết quả phải khớp cả bốn mẫu."
    ],
    "page": 14,
    "code": "# Gộp cột bias vào dữ liệu rồi cập nhật trên từng điểm phân loại sai.\nimport numpy as np\n\nclass Perceptron:\n    def __init__(self, rate=1.0, epochs=100):\n        self.rate, self.epochs = rate, epochs\n\n    def fit(self, X, y):\n        self.w = np.zeros(X.shape[1])\n        self.b = 0.0\n        for _ in range(self.epochs):\n            errors = 0\n            for row, target in zip(X, y):\n                if target * (row @ self.w + self.b) <= 0:\n                    self.w += self.rate * target * row\n                    self.b += self.rate * target\n                    errors += 1\n            if errors == 0:\n                break\n        return self\n\n    def predict(self, X):\n        return np.where(X @ self.w + self.b >= 0, 1, -1)\n\nX = np.array([[0, 0], [0, 1], [1, 0], [1, 1]])\ny = [-1, -1, -1, 1]\nprint(Perceptron().fit(X, y).predict(X))",
    "output": "[-1 -1 -1  1]",
    "hint": "Thêm một cột số 1 và quyết định rõ dấu tại điểm số 0 trước khi viết vòng lặp."
  },
  {
    "id": "3.30",
    "label": "BT 3.30",
    "title": "Đánh giá Perceptron trên dữ liệu nhị phân",
    "prompt": "Xây dựng bộ phân loại và đánh giá accuracy, precision, recall, F1.",
    "steps": [
      "Dùng bộ dữ liệu có sẵn, đặt lớp dương là khối u ác tính. Tách phân tầng. Chuẩn hóa đặc trưng trong từng fold train.",
      "Chọn độ phạt theo F1 trên CV, fit lại và dự đoán test. Nhãn dương phải giữ nguyên khi diễn giải precision và recall.",
      "Accuracy đo tỷ lệ đúng chung. Precision đo mức tin cậy của cảnh báo, recall đo phần mẫu dương được phát hiện, F1 cân bằng hai tỷ lệ."
    ],
    "page": 14,
    "code": "# Giữ riêng tập test và chỉ ước lượng phép chuẩn hóa bằng mẫu train.\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.linear_model import Perceptron\nfrom sklearn.metrics import accuracy_score, precision_recall_fscore_support\n\nX, y = load_breast_cancer(return_X_y=True)\ny = (y == 0).astype(int)\nxt, xv, yt, yv = train_test_split(X, y, stratify=y, test_size=.2, random_state=3)\npipe = make_pipeline(StandardScaler(), Perceptron(random_state=3))\nfit = GridSearchCV(pipe, {\"perceptron__penalty\": [None, \"l2\"]}, scoring=\"f1\", cv=4)\npred = fit.fit(xt, yt).predict(xv)\nprint(\"Accuracy\", accuracy_score(yv, pred))\nprint(\"P, R, F1\", precision_recall_fscore_support(yv, pred, average=\"binary\")[:3])",
    "output": "Accuracy 0.9824561403508771\nP, R, F1 (0.9761904761904762, 0.9761904761904762, 0.9761904761904762)",
    "hint": "Chọn lớp dương, giữ một tập test và tránh fit bộ chuẩn hóa trên tập này."
  },
  {
    "id": "4.21",
    "label": "BT 4.21",
    "title": "Mô tả cấu trúc MLP",
    "prompt": "Giải thích vai trò mỗi tầng và nguyên nhân mạng nhiều tầng biểu diễn được quan hệ phi tuyến.",
    "steps": [
      "Input cung cấp vector x. Mỗi tầng ẩn tính z=Wa+b, sau đó a=φ(z). Tầng cuối ánh xạ đặc trưng đã học sang đại lượng cần dự đoán.",
      "ReLU là max(0,z). Các nơ-ron ngắt/bật ở các siêu phẳng khác nhau nên toàn mạng có nhiều miền tuyến tính. Ghép nhiều tầng giúp tái sử dụng đặc trưng.",
      "Nếu bỏ phi tuyến, W₂(W₁x+b₁)+b₂ vẫn có dạng Ax+c. Mạng sâu hơn tốn nhiều tham số, cần kiểm soát quá khớp và đánh giá validation."
    ],
    "page": 18,
    "hint": "Phác chiều của tensor khi đi từ input đến hidden rồi output."
  },
  {
    "id": "4.22",
    "label": "BT 4.22",
    "title": "Mô tả lan truyền xuôi",
    "prompt": "Trình bày các phép tính khi mạng nhận một mẫu đầu vào.",
    "steps": [
      "Khởi tạo a⁽⁰⁾=x. Với tầng l, tính z⁽ˡ⁾=W⁽ˡ⁾a⁽ˡ⁻¹⁾+b⁽ˡ⁾ rồi a⁽ˡ⁾=φ(z⁽ˡ⁾). Lưu cả z và a để dùng sau.",
      "Tầng cuối cho ŷ. Khi có nhãn, tính loss giữa ŷ và y. Khi suy luận chỉ cần forward, có thể bỏ bộ nhớ dành cho gradient.",
      "Ví dụ W=[2,−1], x=(3,4), b=1 thì z=6−4+1=3; ReLU cho a=3."
    ],
    "page": 19,
    "hint": "Lập hai cột z và a cho mỗi tầng để tránh áp dụng hàm kích hoạt hai lần."
  },
  {
    "id": "4.23",
    "label": "BT 4.23",
    "title": "Phân biệt backpropagation và gradient descent",
    "prompt": "Trình bày gradient, GD, learning rate cùng vai trò của chúng khi huấn luyện ANN.",
    "steps": [
      "Gradient tập hợp đạo hàm riêng của loss theo các tham số. Sau forward, áp dụng quy tắc dây chuyền từ output ngược về tầng ẩn để tính những đạo hàm này.",
      "Với δ=∂J/∂z, gradient W tại tầng là δ nhân chuyển vị kích hoạt tầng trước. Tín hiệu về trước là Wᵀδ nhân từng phần tử với đạo hàm kích hoạt.",
      "Optimizer dùng W mới = W cũ − η∇J. η điều khiển độ dài bước. Nếu một trọng số bằng 2, gradient −3 và η=0,1, trọng số mới bằng 2,3."
    ],
    "page": 19,
    "hint": "Phân biệt đại lượng cần tính bằng quy tắc dây chuyền với thao tác thay đổi trọng số."
  },
  {
    "id": "4.24",
    "label": "BT 4.24",
    "title": "Tính tay tất cả kích hoạt",
    "prompt": "Mạng 2–2–1, không bias, ReLU, $x=\\begin{bmatrix}1\\\\2\\end{bmatrix}$, $W^{(1)}=I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$ và $W^{(2)}=\\begin{bmatrix}1&1\\end{bmatrix}$. Tìm các tiền kích hoạt, kích hoạt và đầu ra.",
    "steps": [
      "Nhân hàng 1 với x cho 1×1+0×2=1, hàng 2 cho 0×1+1×2=2. Vậy z⁽¹⁾=(1,2)ᵀ.",
      "Hai thành phần dương nên a⁽¹⁾=ReLU(z⁽¹⁾)=(1,2)ᵀ.",
      "z⁽²⁾=[1,1](1,2)ᵀ=3, sau ReLU a⁽²⁾=3. Đầu ra cuối là 3. Bản in lặp ký hiệu z⁽¹⁾ ở cuối danh sách; chuỗi trên nêu đủ cả hai tầng."
    ],
    "page": 19,
    "hint": "Trước tiên nhân ma trận đơn vị với vector đầu vào. Kiểm tra kích thước sau từng phép nhân."
  },
  {
    "id": "4.25",
    "label": "BT 4.25",
    "title": "Tính gradient ma trận tầng ẩn",
    "prompt": "Dùng $x=\\begin{bmatrix}1\\\\2\\end{bmatrix}$, $W^{(1)}=I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$, $W^{(2)}=\\begin{bmatrix}1&1\\end{bmatrix}$, không bias, ReLU, y=5, J=½(y−ŷ)². Tìm ∂J/∂W⁽¹⁾.",
    "steps": [
      "Forward cho z⁽¹⁾=a⁽¹⁾=(1,2)ᵀ và ŷ=3. J=½(5−3)²=2.",
      "Đạo hàm theo đầu ra là ŷ−y=−2. z⁽²⁾ dương nên δ⁽²⁾=−2.",
      "Nhân W⁽²⁾ᵀ với −2 được (−2,−2)ᵀ. Cả hai ReLU tầng ẩn có đạo hàm 1 nên δ⁽¹⁾=(−2,−2)ᵀ.",
      "Lấy tích ngoài δ⁽¹⁾xᵀ. Hàng 1 là (−2×1,−2×2)=[−2,−4], hàng 2 cũng là [−2,−4]. Gradient có 2 hàng, 2 cột, đúng kích thước W⁽¹⁾.",
      "Kết quả theo quy ước vector cột là $\\nabla_{W^{(1)}}J=\\begin{bmatrix}-2&-4\\\\-2&-4\\end{bmatrix}$."
    ],
    "page": 19,
    "hint": "Tìm sai số vô hướng ở tầng cuối rồi truyền nó qua chuyển vị ma trận trọng số."
  },
  {
    "id": "4.26",
    "label": "BT 4.26",
    "title": "Cài mạng nhiều lớp bằng NumPy",
    "prompt": "Viết quy trình huấn luyện từ đầu, tùy chọn độ rộng tầng ẩn và đầu ra cho hồi quy hoặc phân loại.",
    "steps": [
      "Kích thước đầu và cuối lấy từ X và ma trận đích Y. Với phân loại, Y là one-hot. Các tầng giữa dùng ReLU. Đầu ra hồi quy tuyến tính và loss ½ tổng bình phương mỗi mẫu; đầu ra phân loại dùng softmax và cross-entropy.",
      "Cả hai trường hợp có δ cuối = (dự đoán−Y)/N. Backward lưu gradient mọi tầng trước khi cập nhật để tránh trộn trọng số cũ và mới.",
      "Hàm trả cả danh sách tham số và hàm dự đoán. Hai ví dụ kiểm tra hồi quy một đầu ra và phân loại hai đầu ra."
    ],
    "page": 19,
    "code": "# Tính trạng thái từng tầng ở lượt xuôi rồi truyền đạo hàm ngược qua cùng bộ trọng số.\nimport numpy as np\n\ndef train_net(X, Y, hidden=(8,), task=\"regression\", epochs=1200, rate=.05):\n    rng = np.random.default_rng(4)\n    widths = [X.shape[1], *hidden, Y.shape[1]]\n    W = [rng.normal(0, np.sqrt(2/a), (a, b)) for a, b in zip(widths, widths[1:])]\n    bias = [np.zeros(w.shape[1]) for w in W]\n\n    def forward(batch):\n        acts = [batch]\n        for w, b in zip(W[:-1], bias[:-1]):\n            acts.append(np.maximum(0, acts[-1] @ w + b))\n        out = acts[-1] @ W[-1] + bias[-1]\n        if task == \"classification\":\n            exp = np.exp(out - out.max(axis=1, keepdims=True))\n            out = exp / exp.sum(axis=1, keepdims=True)\n        return acts + [out]\n\n    for _ in range(epochs):\n        acts = forward(X)\n        delta = (acts[-1] - Y) / len(X)\n        gradients = []\n        for j in reversed(range(len(W))):\n            gradients.append((acts[j].T @ delta, delta.sum(axis=0)))\n            if j:\n                delta = (delta @ W[j].T) * (acts[j] > 0)\n        for j, (gw, gb) in enumerate(reversed(gradients)):\n            W[j] -= rate * gw\n            bias[j] -= rate * gb\n    return W, bias, lambda data: forward(data)[-1]\n\nx = np.array([[-1.], [0.], [1.], [2.]])\n_, _, regress = train_net(x, 2*x+1)\n_, _, classify = train_net(x, np.eye(2)[[0, 0, 1, 1]], (6, 4), \"classification\")\nprint(regress(x).ravel().round(2), classify(x).argmax(axis=1))",
    "output": "[-1.  1.  3.  5.] [0 0 1 1]",
    "hint": "Ghi lại tất cả kích hoạt trước khi tính gradient. Tách hàm đầu ra cho hồi quy và phân lớp."
  },
  {
    "id": "4.27",
    "label": "BT 4.27",
    "title": "Hồi quy bằng mạng nơ-ron",
    "prompt": "Huấn luyện ANN cho hồi quy, chọn cấu hình và báo cáo R², NSE, MAE, RMSE.",
    "steps": [
      "Chọn dữ liệu tổng hợp có quan hệ phi tuyến đã biết để kiểm tra khả năng xấp xỉ của MLP. Tách train/test, dùng validation trong CV để chọn số nơ-ron.",
      "Chuẩn hóa đầu vào trong pipeline, cố định seed. Huấn luyện bằng L-BFGS cho tập nhỏ.",
      "Dùng tập test để tính phần dư e, từ đó có MAE, RMSE và tỷ số 1−Σe²/Σ(y−ȳ)² cho cả R² lẫn NSE."
    ],
    "page": 19,
    "code": "# Chọn kích thước tầng ẩn bằng kiểm định chéo bên trong pipeline.\nimport numpy as np\nfrom sklearn.neural_network import MLPRegressor\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.model_selection import train_test_split, GridSearchCV\n\nrng = np.random.default_rng(7)\nX = rng.uniform(-3, 3, (160, 2))\ny = np.sin(X[:, 0]) + .5*X[:, 1] + rng.normal(0, .05, len(X))\nxt, xv, yt, yv = train_test_split(X, y, random_state=7)\npipe = make_pipeline(StandardScaler(), MLPRegressor(solver=\"lbfgs\", max_iter=500, random_state=7))\nfit = GridSearchCV(pipe, {\"mlpregressor__hidden_layer_sizes\": [(6,), (12,)]}, cv=3)\ne = yv - fit.fit(xt, yt).predict(xv)\nnse = 1 - np.sum(e**2)/np.sum((yv-yv.mean())**2)\nprint(fit.best_params_, {\"R2\": nse, \"NSE\": nse, \"MAE\": abs(e).mean(), \"RMSE\": np.sqrt((e**2).mean())})",
    "output": "{'mlpregressor__hidden_layer_sizes': (12,)} {'R2': 0.9969406175023995, 'NSE': 0.9969406175023995, 'MAE': 0.04830136651129251, 'RMSE': 0.05790832925554125}",
    "hint": "Dùng kiểm định chéo trên train để chọn kích thước tầng ẩn, sau đó tính độ đo trên test."
  },
  {
    "id": "4.28",
    "label": "BT 4.28",
    "title": "Phân loại bằng mạng nơ-ron",
    "prompt": "Xây ANN cho phân lớp, đánh giá accuracy, precision, recall và F1.",
    "steps": [
      "Dùng Iris ba lớp. Chia phân tầng và đặt chuẩn hóa trong pipeline để tránh học thống kê của test.",
      "So hai độ rộng tầng ẩn, chọn theo macro-F1 trong ba fold. Sau khi chọn mô hình, dự đoán test.",
      "Báo cáo riêng từng lớp và macro trung bình, đọc accuracy chung. Tên lớp đi cùng các chỉ số để phát hiện lớp có recall thấp."
    ],
    "page": 20,
    "code": "# Phân tầng để các loài hoa đều xuất hiện trong tập train và test.\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split, GridSearchCV\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.metrics import classification_report\n\ndata = load_iris()\nxt, xv, yt, yv = train_test_split(data.data, data.target, stratify=data.target, random_state=6)\npipe = make_pipeline(StandardScaler(), MLPClassifier(solver=\"lbfgs\", random_state=6, max_iter=500))\nfit = GridSearchCV(pipe, {\"mlpclassifier__hidden_layer_sizes\": [(4,), (8,)]}, cv=3, scoring=\"f1_macro\")\nprint(classification_report(yv, fit.fit(xt, yt).predict(xv), target_names=data.target_names))",
    "output": "precision    recall  f1-score   support\n\n      setosa       1.00      1.00      1.00        12\n  versicolor       0.86      0.92      0.89        13\n   virginica       0.92      0.85      0.88        13\n\n    accuracy                           0.92        38\n   macro avg       0.92      0.92      0.92        38\nweighted avg       0.92      0.92      0.92        38",
    "hint": "Giữ tỷ lệ các lớp khi chia tập và đọc báo cáo riêng từng lớp."
  }
];
