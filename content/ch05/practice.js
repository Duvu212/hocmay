COURSE[5].practice = [
  {
    "id": "s6-b1",
    "label": "Sách Ch.6 · Bài 1",
    "title": "Một bước học logistic bằng tay",
    "prompt": "Ba mẫu (1,0), (2,0), (4,1), w=0,5 và b=−1,5. Tính xác suất, BCE trung bình, gradient và cập nhật full batch với η=0,5.",
    "steps": [
      "Tính z=wx+b được (−1;−0,5;0,5). Áp dụng sigmoid lần lượt được p=(0,268941;0,377541;0,622459).",
      "Loss từng mẫu là −ln(1−0,268941)=0,313262; −ln(1−0,377541)=0,474077; −ln(0,622459)=0,474077. Trung bình J=1,261416/3≈0,420472.",
      "Vector p−y=(0,268941;0,377541;−0,377541). Gradient bias bằng tổng/3≈0,089647. Gradient w=(0,268941×1+0,377541×2−0,377541×4)/3≈−0,162047.",
      "Cập nhật đồng thời: w mới = 0,5−0,5×(−0,162047)=0,5810235. b mới=−1,5−0,5×0,089647=−1,544824. Giữ số đủ chính xác đến cuối."
    ],
    "page": 28,
    "hint": "Lập bảng gồm x, y, z, p và p−y. Cộng đóng góp của mọi dòng trước khi cập nhật."
  },
  {
    "id": "s6-b2",
    "label": "Sách Ch.6 · Bài 2",
    "title": "Logistic từ đầu trên hai lớp Iris",
    "prompt": "Viết GD logistic cho setosa và versicolor với hai đặc trưng đầu, vẽ loss và đường quyết định, thử ít nhất ba learning rate. Phần thuật toán tự cài bằng NumPy.",
    "steps": [
      "Chỉ dùng tiện ích lấy Iris để có dữ liệu đề yêu cầu. Chuẩn hóa hai tọa độ và thêm cột 1 cho bias.",
      "Dùng logaddexp để tính BCE ổn định từ logits. Cùng một khởi tạo, chạy các bước học 0,01, 0,1 và 1. So độ giảm loss từng epoch, thay vì so ba loss ở số epoch khác nhau.",
      "Đường biên xác suất 0,5 thỏa b+w₁x₁+w₂x₂=0. Hình bên phải vẽ đường của từng tốc độ học trên hệ tọa độ đã chuẩn hóa."
    ],
    "page": 28,
    "code": "# Dùng cùng đặc trưng và trọng số ban đầu để so các tốc độ học.\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_iris\n\nX, y = load_iris(return_X_y=True)\nX, y = X[y < 2, :2], y[y < 2]\nX = (X-X.mean(0))/X.std(0)\nA = np.column_stack((np.ones(len(X)), X))\nfig, (loss_ax, boundary_ax) = plt.subplots(1, 2, figsize=(10, 4))\nboundary_ax.scatter(*X.T, c=y)\nfor rate in [.01, .1, 1.]:\n    w = np.zeros(3)\n    losses = []\n    for _ in range(300):\n        z = A @ w\n        losses.append(np.mean(np.logaddexp(0, z)-y*z))\n        p = np.exp(-np.logaddexp(0, -z))\n        w -= rate * (A.T @ (p-y))/len(y)\n    loss_ax.plot(losses, label=str(rate))\n    grid = np.linspace(X[:, 0].min(), X[:, 0].max())\n    boundary_ax.plot(grid, -(w[0]+w[1]*grid)/w[2], label=str(rate))\n    print(rate, losses[-1], np.mean((A@w >= 0) == y))\nloss_ax.set(xlabel=\"Epoch\", ylabel=\"BCE\")\nboundary_ax.set(xlabel=\"Sepal length (chuẩn hóa)\", ylabel=\"Sepal width (chuẩn hóa)\")\nloss_ax.legend(); boundary_ax.legend()\nplt.show()",
    "output": "0.01 0.3256307097379951 0.99\n0.1 0.08195478945046702 0.99\n1.0 0.02064169493849244 1.0",
    "hint": "Viết sigmoid và gradient bằng phép nhân ma trận. Thử các tốc độ học từ cùng một điểm ban đầu."
  },
  {
    "id": "s6-b3",
    "label": "Sách Ch.6 · Bài 3",
    "title": "Dựng lề cứng từ hai đoạn thẳng",
    "prompt": "Lớp + gồm (0,0),(1,0). Lớp − gồm (2,1),(3,1). Tìm siêu phẳng, w,b, support vectors và margin bằng hình học.",
    "steps": [
      "Bao lồi mỗi lớp là đoạn nằm ngang. Cặp gần nhất là P=(1,0), Q=(2,1), khoảng cách √2. Trung điểm M=(1,5;0,5). Mặt quyết định vuông góc PQ và đi qua M.",
      "Chọn pháp tuyến hướng từ lớp − về + là (−1,−1). Từ wᵀM+b=0 có b=2. Mặt quyết định x₁+x₂=2.",
      "Điểm chức năng của bốn mẫu theo thứ tự là 2,1,−1,−2. Hai mẫu P và Q chạm biên, có hệ số đối ngẫu dương; hai mẫu còn lại ở ngoài.",
      "Chuẩn w=√2, khoảng cách một phía 1/√2, toàn dải 2/√2=√2. Hai bao lồi chạm hai mặt đỡ tại cặp gần nhất, nên đạt lề tối đa."
    ],
    "page": 28,
    "hint": "Nối hai bao lồi bằng đoạn vuông góc ngắn nhất rồi tìm đường trung trực."
  },
  {
    "id": "s6-b4",
    "label": "Sách Ch.6 · Bài 4",
    "title": "So C, γ và số support vectors",
    "prompt": "Trên Breast Cancer, so SVM tuyến tính C=0,1;1;10 theo số support vectors và accuracy test. Thử RBF với C,γ khác nhau và vẽ biên trên hai chiều.",
    "steps": [
      "Tách phân tầng và chuẩn hóa theo train. Dùng toàn bộ đặc trưng để so ba mô hình tuyến tính, in cả số support vectors và độ chính xác.",
      "Với trực quan RBF, dùng đúng hai đặc trưng đầu đã chuẩn hóa để mặt cắt 2D thể hiện trực tiếp mô hình đã fit. So lưới hai giá trị C và hai giá trị γ.",
      "Quan sát đường cong và khoảng cách accuracy train/test. γ lớn và C lớn có thể tạo biên ngoằn ngoèo; số support vectors và test accuracy phải đọc theo số liệu, không có quan hệ đơn điệu bắt buộc."
    ],
    "page": 28,
    "code": "# Chọn đặc trưng và chuẩn hóa trước khi so các cấu hình lề và kernel.\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nX, y = load_breast_cancer(return_X_y=True)\nxt, xv, yt, yv = train_test_split(X,y,stratify=y,random_state=9)\nscaler = StandardScaler().fit(xt)\nxt, xv = scaler.transform(xt), scaler.transform(xv)\nfor C in [.1, 1, 10]:\n    m = SVC(C=C, kernel=\"linear\").fit(xt,yt)\n    print(\"Linear\", C, m.n_support_.sum(), m.score(xv,yv))\na,b = np.meshgrid(np.linspace(-3,4,100),np.linspace(-3,4,100))\ngrid = np.column_stack((a.ravel(),b.ravel()))\nfig, axes = plt.subplots(2,2)\nfor ax,(C,gamma) in zip(axes.flat,[(.1,.1),(.1,4),(10,.1),(10,4)]):\n    m = SVC(C=C,gamma=gamma).fit(xt[:,:2],yt)\n    ax.contour(a,b,m.decision_function(grid).reshape(a.shape),levels=[0])\n    ax.scatter(*xt[:,:2].T,c=yt,s=3)\n    ax.set_title(f\"C={C}, γ={gamma}\")\n    print(\"RBF\",C,gamma,m.score(xt[:,:2],yt),m.score(xv[:,:2],yv))\nplt.tight_layout()\nplt.show()",
    "output": "Linear 0.1 54 0.972027972027972\nLinear 1 34 0.972027972027972\nLinear 10 29 0.972027972027972\nRBF 0.1 0.1 0.8826291079812206 0.9020979020979021\nRBF 0.1 4 0.9107981220657277 0.8741258741258742\nRBF 10 0.1 0.9014084507042254 0.8951048951048951\nRBF 10 4 0.9248826291079812 0.8671328671328671",
    "hint": "Cố định phép chia. Ghi riêng C, γ, điểm train/test và số điểm đỡ để so sánh."
  },
  {
    "id": "s6-b5",
    "label": "Sách Ch.6 · Bài 5",
    "title": "Một điểm chạm lề có luôn cần cho nghiệm?",
    "prompt": "A=(1,1), B=(2,2) thuộc +1; C=(2,0) thuộc −1. Tìm nghiệm hard-margin, kiểm tra riêng vai trò của B.",
    "steps": [
      "Đoạn AB có hướng (1,1). Vector từ C đến A là (−1,1), vuông góc với AB. Hình chiếu gần nhất của C lên đoạn là A, nên khoảng cách hai bao lồi bằng √2.",
      "Trung điểm của CA là (1,5;0,5). Chọn w=(−1,1) và b=1. Khi đó f(A)=1, f(B)=1, f(C)=−1 và mặt quyết định −x₁+x₂+1=0. Toàn dải 2/√2=√2, một phía 1/√2.",
      "Về hình học, cả A,B,C đều nằm trên mặt đỡ. Để xét đóng góp đối ngẫu, điều kiện cân bằng cho αC=αA+αB. Thay vào w=αA A+αB B−αC C cho w=(−αA,αA+2αB).",
      "So với (−1,1) suy ra αA=1, αB=0, αC=1. Vậy A,C là support vectors theo quy ước α>0 của BT 6.7. B chạm lề nhưng bỏ B vẫn giữ nguyên nghiệm. Nêu rõ quy ước nếu gọi mọi điểm chạm lề là điểm đỡ hình học."
    ],
    "page": 28,
    "hint": "Phân biệt nằm trên siêu phẳng đỡ với có hệ số đối ngẫu dương. Thử bỏ từng điểm khỏi bài toán."
  }
];
