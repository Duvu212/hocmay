COURSE[6].practice = [
  {
    "id": "s7-b1",
    "label": "Sách Ch.7 · Bài 1",
    "title": "Hai vòng K-means với sáu điểm",
    "prompt": "A(2,5), B(3,2), C(5,1), D(6,4), E(7,3), F(4,4). Khởi tạo μ₁=A, μ₂=E. Gán nhãn, cập nhật và tính WCSS cuối.",
    "steps": [
      "Vòng 1, bình phương khoảng cách đến (μ₁,μ₂) theo A…F là (0,29), (10,17), (25,8), (17,2), (29,0), (5,10). Chọn giá trị nhỏ hơn nên cụm 1={A,B,F}, cụm 2={C,D,E}. WCSS ở tâm cũ là 0+10+8+2+0+5=25.",
      "Tâm 1 mới=((2+3+4)/3,(5+2+4)/3)=(3,11/3). Tâm 2 mới=((5+6+7)/3,(1+4+3)/3)=(6,8/3).",
      "Vòng 2, để tính gọn, nhân bình phương khoảng cách với 9. Các cặp tương ứng là A:(25,193), B:(25,85), C:(100,34), D:(82,16), E:(148,10), F:(10,52). Nhãn vẫn là (1,1,2,2,2,1).",
      "Tâm sau vòng 2 giữ nguyên. Cộng các tử số nhỏ nhất rồi chia 9 cho WCSS=(25+25+34+16+10+10)/9=120/9=40/3≈13,333."
    ],
    "page": 33,
    "hint": "Lập hai cột khoảng cách bình phương cho sáu điểm. Chỉ cập nhật tâm sau khi gán đủ sáu điểm."
  },
  {
    "id": "s7-b2",
    "label": "Sách Ch.7 · Bài 2",
    "title": "Tự cài MyKMeans và đối chiếu nhãn Iris",
    "prompt": "Cài fit(X,K,max_iter=100) từ đầu. Dùng sepal length và sepal width của Iris, vẽ cụm và tính Rand index.",
    "steps": [
      "Khởi tạo K mẫu riêng biệt. Tính ma trận khoảng cách bình phương, lấy argmin theo tâm. Cập nhật tâm bằng mean của từng cụm; nếu rỗng đặt lại tâm ở một điểm đang được mô tả kém.",
      "Dừng khi tâm ổn định. Nhãn cụm là các số tùy ý, nên Rand index so các cặp cùng/khác cụm với nhãn thật thay vì so trực tiếp số nhãn.",
      "Hình hai ô dùng chung hệ trục. Sepal của các loài có chồng lấn, vì vậy không kỳ vọng khôi phục đầy đủ ba loài."
    ],
    "page": 33,
    "code": "# Cập nhật tâm bằng trung bình của các điểm vừa được gán vào cụm.\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_iris\nfrom sklearn.metrics import rand_score\n\nclass MyKMeans:\n    def fit(self, X, K, max_iter=100):\n        X = np.asarray(X, dtype=float)\n        if X.ndim != 2 or not 1 <= K <= len(X) or max_iter < 1:\n            raise ValueError(\"Cần ma trận mẫu, 1 ≤ K ≤ N và ít nhất một lượt lặp\")\n        rng = np.random.default_rng(7)\n        centers = X[rng.choice(len(X), K, replace=False)].copy()\n        for _ in range(max_iter):\n            d = ((X[:,None,:] - centers[None,:,:])**2).sum(axis=2)\n            labels = d.argmin(axis=1)\n            new = centers.copy()\n            far = np.argsort(d.min(axis=1))[::-1].tolist()\n            for k in range(K):\n                rows = X[labels == k]\n                new[k] = rows.mean(0) if len(rows) else X[far.pop(0)]\n            stable = np.allclose(new, centers)\n            centers = new\n            if stable:\n                break\n        self.centers_ = centers\n        self.labels_ = ((X[:,None,:]-centers)**2).sum(2).argmin(1)\n        return self\n\nX, y = load_iris(return_X_y=True)\nX = X[:,:2]\nmodel = MyKMeans().fit(X, 3)\nprint(\"Rand index\", rand_score(y,model.labels_))\nfig, axes = plt.subplots(1, 2)\nfor ax, lab, title in zip(axes, [y,model.labels_], [\"Loài thật\",\"Cụm\"]):\n    ax.scatter(*X.T, c=lab); ax.set_title(title)\nplt.show()",
    "output": "Rand index 0.8171812080536913",
    "hint": "Tách bước gán và bước trung bình. Dùng chỉ số bất biến khi hoán vị nhãn cụm để so với loài."
  },
  {
    "id": "s7-b3",
    "label": "Sách Ch.7 · Bài 3",
    "title": "Chọn K bằng đồ thị elbow",
    "prompt": "Tạo 500 mẫu với 5 tâm thật, tính inertia cho K=1…10, vẽ và đối chiếu điểm khuỷu.",
    "steps": [
      "Đặt 5 tâm cách nhau đủ xa và độ lệch chuẩn nhỏ để có ví dụ dễ đọc. Chạy nhiều khởi tạo cho từng K, cùng dữ liệu để so công bằng.",
      "Lưu inertia, vẽ theo K. Trước K=5, một tâm phải mô tả nhiều cụm thật nên thêm tâm giảm WCSS mạnh. Từ K=5, lợi ích thường nhỏ hơn vì chia nhỏ nhiễu trong cụm.",
      "Đối chiếu khuỷu với 5 tâm đã tạo. Trong dữ liệu thật, elbow có thể mờ, cần kết hợp ý nghĩa của nhóm."
    ],
    "page": 33,
    "code": "# Giữ cố định dữ liệu, thay K để theo dõi WCSS của từng nghiệm.\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\n\ncenters = [(-6,-6),(-6,6),(0,0),(6,-6),(6,6)]\nX,_ = make_blobs(n_samples=500, centers=centers, cluster_std=.7, random_state=5)\nks = range(1,11)\nwcss = [KMeans(n_clusters=k,n_init=10,random_state=5).fit(X).inertia_ for k in ks]\nprint(list(zip(ks, map(round,wcss))))\nplt.plot(ks,wcss,\"o-\"); plt.xticks(list(ks))\nplt.xlabel(\"Số cụm K\"); plt.ylabel(\"WCSS\"); plt.show()",
    "output": "[(1, 29516), (2, 17247), (3, 9948), (4, 3971), (5, 476), (6, 436), (7, 399), (8, 362), (9, 328), (10, 298)]",
    "hint": "Ghi mức giảm inertia khi chuyển từ K sang K+1 và tìm nơi mức giảm đổi rõ nhất."
  },
  {
    "id": "s7-b4",
    "label": "Sách Ch.7 · Bài 4",
    "title": "Nén bảng màu ảnh bằng K-means",
    "prompt": "Xem mỗi pixel là một vector RGB, dùng K=16 để giảm màu. Hiển thị ảnh trước/sau và tỷ lệ giảm số màu.",
    "steps": [
      "Dùng ảnh RGB mẫu đi kèm scikit-learn để chạy ngoại tuyến. Thu nhỏ ảnh bằng lấy cách quãng pixel, làm phẳng thành ma trận số pixel × 3.",
      "Fit 16 tâm màu rồi thay từng pixel bằng tâm cụm. Làm tròn về số nguyên 8 bit, khôi phục chiều cao và chiều rộng.",
      "Đếm số màu thực sự phân biệt trước và sau, báo cáo tỷ số. Đây là tỷ lệ về số màu; kích thước tệp còn phụ thuộc định dạng và bộ mã hóa."
    ],
    "page": 33,
    "code": "# Mỗi màu RGB là một điểm ba chiều. Thay điểm bằng màu tại tâm gần nhất.\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import load_sample_image\nfrom sklearn.cluster import KMeans\n\nimg = load_sample_image(\"flower.jpg\")[::4,::4]\nrgb = img.reshape(-1,3)\nmodel = KMeans(n_clusters=16,n_init=3,random_state=2).fit(rgb)\npalette = np.rint(model.cluster_centers_).clip(0,255).astype(np.uint8)\nsmall = palette[model.labels_].reshape(img.shape)\nbefore = len(np.unique(rgb,axis=0))\nafter = len(np.unique(small.reshape(-1,3),axis=0))\nprint(\"Màu trước/sau\",before,after,\"tỷ số\",before/after)\nfig,axes = plt.subplots(1,2)\nfor ax,im,title in zip(axes,[img,small],[\"Ảnh gốc\",\"Bảng 16 màu\"]):\n    ax.imshow(im); ax.set_title(title); ax.axis(\"off\")\nplt.show()",
    "output": "Màu trước/sau 9371 16 tỷ số 585.6875",
    "hint": "Đổi ảnh thành ma trận N×3 trước khi phân cụm. Đếm màu khác nhau trước và sau khi thay bằng màu tâm."
  },
  {
    "id": "s7-b5",
    "label": "Sách Ch.7 · Bài 5",
    "title": "Thử 20 lần khởi tạo ngẫu nhiên và K-means++",
    "prompt": "Tạo ba cụm dài, hẹp, lệch nhau. So phân phối inertia cuối sau 20 lượt độc lập cho mỗi kiểu khởi tạo.",
    "steps": [
      "Giãn mạnh theo một trục và thêm dịch chuyển cho các cụm. Mỗi lượt dùng n_init=1 để một giá trị inertia đại diện cho đúng một khởi tạo.",
      "Dùng 20 seed cho mỗi chiến lược. In trung bình, giá trị nhỏ nhất rồi vẽ histogram với cùng thang.",
      "So vị trí và độ rộng hai phân phối. K-means++ ưu tiên tâm xa nhau, thường giảm nguy cơ khởi tạo xấu nhưng từng lượt vẫn có thể thua một lượt ngẫu nhiên tốt."
    ],
    "page": 34,
    "code": "# Giữ dữ liệu cố định khi so hai cách chọn tâm ban đầu.\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.cluster import KMeans\n\nrng = np.random.default_rng(8)\nX = np.vstack([rng.normal(size=(100,2)) @ np.array([[2,.7],[0,.2]]) + shift\n               for shift in [(0,0),(3,3),(7,1)]])\nresults = {}\nfor init in [\"random\",\"k-means++\"]:\n    results[init] = [KMeans(n_clusters=3, init=init,n_init=1,random_state=s).fit(X).inertia_ for s in range(20)]\nedges = np.histogram_bin_edges(np.concatenate(list(results.values())),bins=10)\nfor init, values in results.items():\n    print(init,np.mean(values),min(values))\n    plt.hist(values,bins=edges,alpha=.55,label=init)\nplt.xlabel(\"Inertia cuối\"); plt.ylabel(\"Số lần chạy\"); plt.legend(); plt.show()",
    "output": "random 948.9324672756417 948.9254938680637\nk-means++ 948.9315955996944 948.9254938680637",
    "hint": "Giữ nguyên dữ liệu qua 20 lượt và đặt một khởi tạo cho mỗi seed để quan sát độ phân tán."
  },
  {
    "id": "s7-b6",
    "label": "Sách Ch.7 · Bài 6",
    "title": "Phân cụm mật độ trên trục số",
    "prompt": "Với {1,2,3,10,11,12,50}, khoảng cách tuyệt đối, ε=2 và minPts=2, tìm lõi, biên, nhiễu và các cụm.",
    "steps": [
      "Quy ước tính cả điểm đang xét. N(1)=N(2)=N(3)={1,2,3} vì khoảng cách lớn nhất trong nhóm bằng 2. Từng điểm có 3 láng giềng tính cả nó, nên đều là lõi.",
      "N(10)=N(11)=N(12)={10,11,12}. Cả ba là lõi. Khoảng cách từ 3 đến 10 bằng 7>2, nên không có chuỗi nối hai nhóm.",
      "N(50)={50}, số lượng 1<2. Điểm này cũng không nằm trong lân cận của lõi nào nên là noise. Kết quả có hai cụm như trên, 6 lõi, 0 điểm biên và 1 nhiễu."
    ],
    "page": 34,
    "hint": "Viết danh sách mọi điểm trong bán kính ε, kể cả chính điểm ở giữa."
  },
  {
    "id": "s7-b7",
    "label": "Sách Ch.7 · Bài 7",
    "title": "Tự cài MyDBSCAN và kiểm tra với thư viện",
    "prompt": "Xây ma trận khoảng cách, tìm điểm lõi, mở rộng vùng bằng Python. So sánh với DBSCAN trên make_blobs có nhiễu.",
    "steps": [
      "Tạo ma trận bình phương khoảng cách và danh sách chỉ số láng giềng. Tập lõi xác định toàn bộ trước khi bắt đầu duyệt.",
      "Đặt mọi nhãn ban đầu −1. Mỗi lõi chưa nhận nhãn khởi tạo một cụm. Duyệt hàng đợi các lõi, gán các láng giềng chưa thuộc cụm; chỉ lõi mới được đưa vào hàng đợi.",
      "So bằng adjusted Rand index để không bị ảnh hưởng bởi hoán vị nhãn. So riêng mặt nạ nhiễu. Cài đặt ma trận đầy đủ tốn bộ nhớ O(N²)."
    ],
    "page": 34,
    "code": "# Mở rộng cụm từ từng điểm lõi và so phân hoạch bằng ARI.\nfrom collections import deque\nimport numpy as np\nfrom sklearn.datasets import make_blobs\nfrom sklearn.cluster import DBSCAN\nfrom sklearn.metrics import adjusted_rand_score\n\nclass MyDBSCAN:\n    def fit(self, X, eps, min_pts):\n        X = np.asarray(X, dtype=float)\n        if X.ndim != 2 or eps <= 0 or min_pts < 1:\n            raise ValueError(\"Cần ma trận mẫu, bán kính dương và min_pts ≥ 1\")\n        near = ((X[:,None,:]-X[None,:,:])**2).sum(2) <= eps**2\n        core = near.sum(1) >= min_pts\n        labels = np.full(len(X),-1)\n        cluster = 0\n        for seed in np.flatnonzero(core):\n            if labels[seed] != -1:\n                continue\n            labels[seed] = cluster\n            queue = deque([seed])\n            while queue:\n                i = queue.popleft()\n                for j in np.flatnonzero(near[i] & (labels == -1)):\n                    labels[j] = cluster\n                    if core[j]:\n                        queue.append(j)\n            cluster += 1\n        self.labels_ = labels\n        return self\n\nX,_ = make_blobs(n_samples=150,centers=3,cluster_std=.45,random_state=4)\nX = np.vstack((X,np.random.default_rng(4).uniform(-12,12,(20,2))))\nmine = MyDBSCAN().fit(X,.8,5).labels_\nref = DBSCAN(eps=.8,min_samples=5).fit_predict(X)\nprint(\"ARI\",adjusted_rand_score(ref,mine),\"cùng mặt nạ nhiễu\",np.array_equal(ref<0,mine<0))",
    "output": "ARI 1.0 cùng mặt nạ nhiễu True",
    "hint": "Tạo mặt nạ lõi trước. Chỉ đưa điểm lõi vào hàng đợi khi mở rộng cụm."
  },
  {
    "id": "s7-b8",
    "label": "Sách Ch.7 · Bài 8",
    "title": "Thay ε và minPts trên hai vòng tròn",
    "prompt": "Dùng make_circles với noise=0,05. Thử (0,2;5), (0,5;5), (1,0;5), (0,5;10) và so kết quả.",
    "steps": [
      "Cố định mẫu và seed cho cả bốn lần. Vẽ cùng tỷ lệ trục để so cụm. Điểm noise mang nhãn −1 và được đánh dấu riêng.",
      "Khi giữ minPts=5 và tăng ε, lân cận rộng hơn khiến hai vòng dễ bị nối. So hai trường hợp ε=0,5 để đọc tác dụng của ngưỡng mật độ.",
      "In số cụm và số điểm nhiễu từng cấu hình. Kết quả còn phụ thuộc mật độ mẫu và mức nhiễu, không suy số cụm chỉ từ ε."
    ],
    "page": 34,
    "code": "# Đếm cụm sau khi loại nhãn −1, rồi đếm số điểm có nhãn −1.\nimport matplotlib.pyplot as plt\nimport numpy as np\nfrom sklearn.datasets import make_circles\nfrom sklearn.cluster import DBSCAN\n\nX,_ = make_circles(n_samples=300,factor=.45,noise=.05,random_state=2)\nfig, axes = plt.subplots(2,2,figsize=(7,7))\nfor ax,(eps,m) in zip(axes.flat,[(.2,5),(.5,5),(1.,5),(.5,10)]):\n    labels = DBSCAN(eps=eps,min_samples=m).fit_predict(X)\n    valid = labels >= 0\n    ax.scatter(*X[valid].T,c=labels[valid],s=6)\n    ax.scatter(*X[~valid].T,marker=\"x\",c=\"black\")\n    ax.set_aspect(\"equal\"); ax.set_title(f\"ε={eps}, minPts={m}\")\n    print(eps,m,len(set(labels[valid])),np.sum(~valid))\nplt.tight_layout(); plt.show()",
    "output": "0.2 5 2 0\n0.5 5 1 0\n1.0 5 1 0\n0.5 10 1 0",
    "hint": "Tách tác động của ε và minPts bằng cách chỉ thay một tham số trong mỗi cặp so sánh."
  },
  {
    "id": "pca-t1",
    "label": "PCA · Bài 1",
    "title": "Tìm trục chính của ba điểm",
    "prompt": "Với (1,1), (2,2), (3,3), dùng mẫu theo cột và covariance chia N. Tính tâm, S, phổ, tọa độ chiếu và tái tạo.",
    "steps": [
      "Trung bình là (2,2)ᵀ. Ba cột định tâm lần lượt (−1,−1), (0,0), (1,1).",
      "Cộng ba tích ngoài cho ma trận mọi phần tử bằng 2. Chia 3 cho S có cả bốn phần tử bằng 2/3.",
      "det(S−λI)=(2/3−λ)²−4/9=λ(λ−4/3). Trị riêng λ₁=4/3 với u₁=(1,1)/√2 và λ₂=0 với u₂=(1,−1)/√2.",
      "Tọa độ trên u₁ là −√2,0,√2. Dựng lại μ+zu₁ cho đúng cả ba điểm. Phương sai giữ lại là (4/3)/(4/3)=100%, sai số bằng 0."
    ],
    "page": 0,
    "hint": "Vẽ ba điểm, xác định trọng tâm rồi xem đám điểm trải dài theo hướng nào.",
    "slide": [
      11,
      30
    ]
  },
  {
    "id": "pca-t2",
    "label": "PCA · Bài 2",
    "title": "Chọn K từ phổ trị riêng",
    "prompt": "Phổ covariance theo 1/N là 6,3,1,0. Cần giữ ít nhất 85% phương sai. Tìm K và sai số tái tạo, diễn giải hình học.",
    "steps": [
      "Trace S bằng 6+3+1+0=10. K=1 chỉ giữ 60%, chưa đạt. K=2 giữ (6+3)/10=90%, là chiều nhỏ nhất đủ yêu cầu.",
      "Sai số bình phương tái tạo trung bình mỗi mẫu bằng tổng trị riêng bị bỏ 1+0=1. Nếu báo trung bình trên cả bốn tọa độ, chia tiếp cho 4 được 0,25.",
      "Phép chiếu trực giao lên mặt phẳng của hai trục đầu loại phần vuông góc. Thêm trục thứ ba giảm sai số về 0, còn trục thứ tư không mang phương sai."
    ],
    "page": 0,
    "hint": "Tính tổng phổ một lần và lập cột tổng tích lũy của các trị riêng giảm dần.",
    "slide": [
      11,
      31
    ]
  },
  {
    "id": "pca-t3",
    "label": "PCA · Bài 3",
    "title": "Kiểm tra eigenfaces bằng ảnh nhỏ trong NumPy",
    "prompt": "Tạo bốn ảnh xám 2×2, fit PCA và so sai số tái tạo với tổng trị riêng bị loại. Liên hệ cơ sở dùng chung trong ví dụ Yale.",
    "steps": [
      "Làm phẳng ảnh thành bốn đặc trưng và định tâm theo pixel. SVD trên ma trận mẫu theo hàng cho các hàng Vᵀ là hướng riêng. Trị riêng covariance là s²/N.",
      "Chiếu lên một hướng, nhân trở lại và cộng mean. Tính tổng bình phương lỗi cho từng ảnh rồi lấy trung bình. Kiểm chứng bằng assert với tổng phổ bị loại.",
      "Ảnh Yale có 11.368 tọa độ. Cách SVD tránh dựng trước ma trận covariance khổng lồ. Mặt trung bình và các eigenface là phần dùng chung giữa mọi ảnh."
    ],
    "page": 0,
    "code": "# Dùng cùng vector trung bình cho phép chiếu và phép tái tạo.\nimport numpy as np\n\nimages = np.array([[[1,0],[0,1]],[[2,0],[0,2]],[[0,1],[1,0]],[[0,2],[2,0]]],float)\nX = images.reshape(len(images),-1)\nmean = X.mean(0)\nA = X-mean\n_,s,Vt = np.linalg.svd(A, full_matrices=False)\nvariance = s**2/len(X)\nU = Vt[:1].T\nscores = A @ U\nrestored = scores @ U.T + mean\nerror = np.sum((X-restored)**2,axis=1).mean()\nassert np.isclose(error, variance[1:].sum())\nprint(variance, error, restored[0].reshape(2,2))",
    "output": "[2.50000000e+00 2.50000000e-01 1.88842372e-32 1.52015123e-33] 0.25 [[1.25 0.25]\n [0.25 1.25]]",
    "hint": "Coi mỗi ảnh là một vector, giữ ảnh trung bình để hoàn nguyên sau khi chiếu.",
    "slide": [
      11,
      36
    ]
  }
];
