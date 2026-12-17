COURSE[4].practice = [
  {
    "id": "5.21",
    "label": "BT 5.21",
    "title": "Tính ID3 cho quyết định đi du lịch",
    "prompt": "Năm dòng (thời tiết, gió, đi): (Nắng,Mạnh,Không), (Nắng,Nhẹ,Có), (Mưa,Mạnh,Không), (Mưa,Nhẹ,Có), (Âm u,Mạnh,Có). Tính entropy và gain từng thuộc tính, dựng cây.",
    "steps": [
      "Có 3 Có/2 Không. H=−0,6log₂0,6−0,4log₂0,4=0,97095 bit.",
      "Theo thời tiết: Nắng có 1 Có/1 Không, H=1. Mưa cũng có H=1. Âm u chỉ có Có, H=0. Entropy sau chia = (2+2+0)/5=0,8. Gain=0,17095.",
      "Theo gió: Mạnh có 1 Có/2 Không, H=0,91830; Nhẹ có 2 Có, H=0. Entropy sau chia = 3×0,91830/5=0,55098. Gain=0,41997, nên chọn Gió làm gốc.",
      "Gió Nhẹ → Có. Trong Gió Mạnh, chia tiếp theo thời tiết được ba nhóm thuần. Gain tại nút này bằng 0,91830. Nhánh Âm u → Có, Nắng → Không, Mưa → Không. Kiểm lại cây dự đoán đúng cả 5 mẫu."
    ],
    "page": 23,
    "hint": "Đếm nhãn Có/Không trong toàn bảng rồi đếm lại cho từng giá trị của thời tiết và gió."
  },
  {
    "id": "5.22",
    "label": "BT 5.22",
    "title": "Cài ID3 với bảng mua máy tính",
    "prompt": "Dùng 14 dòng bảng ở trang PDF 24, viết build_tree trả dictionary và predict dự đoán cho mẫu mới. Kiểm tra vài trường hợp.",
    "steps": [
      "Mã hóa các mức hạng mục thành từ ngắn, giữ thứ tự tuổi, thu nhập, sinh viên, tín dụng và nhãn như bảng. ID chỉ là số thứ tự, loại khỏi thuộc tính dự đoán.",
      "Tại mỗi nút chia dữ liệu theo từng thuộc tính, so entropy sau chia, chọn nhỏ nhất vì entropy cha cố định. Nếu thuần hoặc hết biến, trả nhãn đa số. Lưu nhãn dự phòng cho mức chưa thấy.",
      "In cây, kiểm tra toàn bộ 14 dòng và hai mẫu mới. Chương trình cho gốc tuổi. Tuổi trẻ cần xem sinh viên, tuổi già cần xem tín dụng, trung niên dự đoán mua."
    ],
    "page": 24,
    "code": "# Mỗi lần tách, tính gain trên những hàng thuộc nút hiện tại.\nfrom collections import Counter\nfrom math import log2\n\ndata = [s.split() for s in \"\"\"tre cao khong tot khong\ntre cao khong xs khong\ntrung cao khong tot co\ngia tb khong tot co\ngia thap co tot co\ngia thap co xs khong\ntrung thap co xs co\ntre tb khong tot khong\ntre thap co tot co\ngia tb co tot co\ntre tb co xs co\ntrung tb khong xs co\ntrung cao co tot co\ngia tb khong xs khong\"\"\".splitlines()]\n\ndef entropy(rows):\n    probs = [n/len(rows) for n in Counter(r[-1] for r in rows).values()]\n    return -sum(p*log2(p) for p in probs)\n\ndef groups(rows, j):\n    out = {}\n    for r in rows:\n        out.setdefault(r[j], []).append(r)\n    return out\n\ndef build_tree(rows, cols):\n    majority = Counter(r[-1] for r in rows).most_common(1)[0][0]\n    if entropy(rows) == 0 or not cols:\n        return {\"leaf\": majority}\n    def conditional(j):\n        return sum(len(v)*entropy(v) for v in groups(rows,j).values())/len(rows)\n    best = min(cols, key=conditional)\n    remain = [j for j in cols if j != best]\n    return {\"col\": best, \"default\": majority, \"branches\":\n            {key: build_tree(v, remain) for key, v in groups(rows, best).items()}}\n\ndef predict(tree, x):\n    while \"leaf\" not in tree:\n        branch = tree[\"branches\"].get(x[tree[\"col\"]])\n        if branch is None:\n            return tree[\"default\"]\n        tree = branch\n    return tree[\"leaf\"]\n\ntree = build_tree(data, list(range(4)))\nassert all(predict(tree, r) == r[-1] for r in data)\nprint(tree, predict(tree, [\"tre\",\"cao\",\"co\",\"tot\"]), predict(tree, [\"gia\",\"tb\",\"co\",\"xs\"]))",
    "output": "{'col': 0, 'default': 'co', 'branches': {'tre': {'col': 2, 'default': 'khong', 'branches': {'khong': {'leaf': 'khong'}, 'co': {'leaf': 'co'}}}, 'trung': {'leaf': 'co'}, 'gia': {'col': 3, 'default': 'co', 'branches': {'tot': {'leaf': 'co'}, 'xs': {'leaf': 'khong'}}}}} co khong",
    "hint": "Tạo hai trường hợp dừng trước khi cài phần đệ quy. Khi dự đoán, đi theo giá trị thuộc tính tại nút."
  },
  {
    "id": "5.23",
    "label": "BT 5.23",
    "title": "Dựng và đọc cây CART trên Iris",
    "prompt": "Huấn luyện cây Gini không giới hạn độ sâu rồi so với max_depth=2 và 3. Vẽ cây và so accuracy trên train/test.",
    "steps": [
      "Chia train/test phân tầng để các lớp đều xuất hiện. Dùng cùng một phép chia và seed cho ba mô hình.",
      "Đọc nút từ trên xuống: tên đặc trưng và ngưỡng là phép thử, samples là số mẫu, value mô tả phân bố nhãn và gini cho độ lẫn.",
      "So chênh lệch train/test khi tăng độ sâu. Nếu chỉ train cải thiện thì các phép chia thêm có nguy cơ khớp nhiễu; cần validation khi chọn độ sâu."
    ],
    "page": 24,
    "code": "# Giữ nguyên phép chia để so ảnh hưởng của giới hạn độ sâu.\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier, plot_tree\nimport matplotlib.pyplot as plt\n\nd = load_iris()\nxt, xv, yt, yv = train_test_split(d.data, d.target, stratify=d.target, random_state=4)\nfig, axes = plt.subplots(1, 3, figsize=(18, 6))\nfor ax, depth in zip(axes, [None, 2, 3]):\n    model = DecisionTreeClassifier(criterion=\"gini\", max_depth=depth, random_state=4).fit(xt, yt)\n    print(depth, \"train\", model.score(xt, yt), \"test\", model.score(xv, yv))\n    plot_tree(model, ax=ax, feature_names=list(d.feature_names), filled=True)\n    ax.set_title(f\"max_depth={depth}\")\nplt.tight_layout()\nplt.show()",
    "output": "None train 1.0 test 0.9473684210526315\n2 train 0.9642857142857143 test 0.9473684210526315\n3 train 0.9821428571428571 test 0.9736842105263158",
    "hint": "Giữ phép chia train/test cố định cho cả ba cây rồi so khoảng cách giữa hai điểm số."
  },
  {
    "id": "5.24",
    "label": "BT 5.24",
    "title": "Hồi quy từng đoạn và độ sâu cây",
    "prompt": "Sinh 50 điểm y=2x+sin(x)+nhiễu. So sánh cây sâu 2, 5, 10 trên cùng đồ thị.",
    "steps": [
      "Sinh x, cộng nhiễu Gaussian với seed cố định. Tách phần test để đường cong trực quan có số liệu đối chiếu.",
      "Fit ba cây trên cùng train. Đánh giá trên lưới x dày rồi vẽ cùng các điểm gốc. Mỗi đoạn phẳng ứng với một lá.",
      "Độ sâu lớn tạo nhiều bước nhỏ và có thể học nhiễu. So sánh RMSE test trước khi kết luận; lỗi train thường giảm khi tăng độ sâu."
    ],
    "page": 24,
    "code": "# Dự đoán trên cùng lưới để thấy dạng bậc thang ở từng độ sâu.\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.tree import DecisionTreeRegressor\nfrom sklearn.model_selection import train_test_split\n\nrng = np.random.default_rng(5)\nX = np.linspace(-3, 3, 50)[:, None]\ny = 2*X[:, 0] + np.sin(X[:, 0]) + rng.normal(0, .8, 50)\nxt, xv, yt, yv = train_test_split(X, y, random_state=5)\ngrid = np.linspace(-3, 3, 200)[:, None]\nplt.scatter(X[:, 0], y, label=\"Dữ liệu\")\nfor depth in [2, 5, 10]:\n    model = DecisionTreeRegressor(max_depth=depth, random_state=5).fit(xt, yt)\n    print(depth, \"RMSE test\", np.sqrt(np.mean((model.predict(xv)-yv)**2)))\n    plt.plot(grid[:, 0], model.predict(grid), label=f\"Độ sâu {depth}\")\nplt.legend()\nplt.show()",
    "output": "2 RMSE test 0.9126097923870354\n5 RMSE test 0.8810773667102567\n10 RMSE test 0.9214385965332699",
    "hint": "Vẽ các mô hình trên cùng một lưới x để thấy số bậc thang tăng ra sao."
  },
  {
    "id": "5.25",
    "label": "BT 5.25",
    "title": "Cây từ tệp CSV khách hàng",
    "prompt": "Tạo CSV khách hàng, đọc lại để fit cây phân loại và hồi quy. Đổi min_samples_leaf, in độ quan trọng và lưu hình cây.",
    "steps": [
      "Sinh tuổi, thu nhập, giá trị mua, nhãn mua. Chỉ lấy tuổi và thu nhập làm đầu vào để tránh dùng mục tiêu làm đặc trưng.",
      "Dùng min_samples_leaf=1 và 5 để so mức độ tiền cắt tỉa. Ngưỡng lớn hơn ngăn tạo các lá ít mẫu. In độ quan trọng và điểm test.",
      "Thư mục mới được tạo cho từng lần chạy để giữ các tệp CSV và ảnh cây. Độ quan trọng từ giảm impurity mô tả cách mô hình dùng biến, chưa chỉ ra quan hệ nhân quả."
    ],
    "page": 25,
    "code": "# Tạo bảng khách hàng tái lập được và lưu CSV trong thư mục tạm riêng.\nfrom pathlib import Path\nfrom tempfile import mkdtemp\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor, plot_tree\nfrom sklearn.model_selection import train_test_split\n\nout = Path(mkdtemp(prefix=\"cay-khach-hang-\"))\nrng = np.random.default_rng(9)\ndf = pd.DataFrame({\"tuoi\": rng.integers(18, 70, 90), \"thu_nhap\": rng.uniform(5, 50, 90)})\ndf[\"gia_tri\"] = .3*df.thu_nhap + rng.normal(0, 2, len(df))\ndf[\"mua\"] = (df.gia_tri > 8).astype(int)\ndf.to_csv(out/\"khach.csv\", index=False)\ndata = pd.read_csv(out/\"khach.csv\")\nX = data[[\"tuoi\", \"thu_nhap\"]]\ntrain, test = train_test_split(data.index, random_state=9)\nfor target, estimator in [(\"mua\", DecisionTreeClassifier), (\"gia_tri\", DecisionTreeRegressor)]:\n    for leaf in [1, 5]:\n        model = estimator(min_samples_leaf=leaf, random_state=9).fit(X.loc[train], data.loc[train,target])\n        print(target, leaf, model.score(X.loc[test],data.loc[test,target]), dict(zip(X.columns,model.feature_importances_)))\n        fig, ax = plt.subplots(figsize=(14, 7))\n        plot_tree(model, ax=ax, feature_names=list(X.columns), filled=True, fontsize=6)\n        fig.savefig(out/f\"{target}-{leaf}.png\")\n        plt.close(fig)\nprint(out)",
    "output": "mua 1 0.8260869565217391 {'tuoi': 0.26870622382759396, 'thu_nhap': 0.731293776172406}\nmua 5 0.9130434782608695 {'tuoi': 0.021006489473092593, 'thu_nhap': 0.9789935105269074}\ngia_tri 1 0.5060063140090224 {'tuoi': 0.10545970131475954, 'thu_nhap': 0.8945402986852404}\ngia_tri 5 0.6722374235394499 {'tuoi': 0.00837667690424843, 'thu_nhap': 0.9916233230957516}",
    "hint": "Tách nhãn khỏi các đặc trưng và cho mỗi mô hình đọc lại cùng một CSV."
  },
  {
    "id": "buys-computer",
    "label": "Slide 4.1 · tr. 31",
    "title": "Dựng tay cây buys_computer",
    "prompt": "Từ bảng 14 khách hàng ở slide cuối, chọn gốc và tiếp tục cho đến khi các lá thuần. Dùng log₂, đối chiếu với bản cài đặt ở BT 5.22.",
    "steps": [
      "Gốc có 9 yes, 5 no. H=0,9403 bit. Tuổi chia young (2 yes,3 no), middle (4 yes,0 no), senior (3 yes,2 no). Entropy sau chia=(5×0,9710+4×0+5×0,9710)/14=0,6935. Gain=0,2467.",
      "Thu nhập high (2 yes,2 no), medium (4 yes,2 no), low (3 yes,1 no). Entropy sau chia=(4×1+6×0,9183+4×0,8113)/14≈0,9111, gain≈0,0292.",
      "Sinh viên chia no (3 yes,4 no), yes (6 yes,1 no), entropy sau chia ≈(7×0,9852+7×0,5917)/14=0,7885, gain≈0,1518. Tín dụng fair (6 yes,2 no), excellent (3 yes,3 no) cho (8×0,8113+6×1)/14=0,8922, gain≈0,0481. Chọn tuổi.",
      "Middle đã thuần → yes. Ở young, student=yes gồm 2 yes, student=no gồm 3 no. Entropy sau chia bằng 0, gain=0,971. Ở senior, fair gồm 3 yes, excellent gồm 2 no. Entropy sau chia bằng 0, gain=0,971.",
      "Cây có 5 lá. Ví dụ young, high, student=yes, fair đi đến yes dù high chỉ là đặc trưng thu nhập. Đối chiếu kết quả dự đoán với 14 dòng ở BT 5.22."
    ],
    "page": 0,
    "slide": [
      6,
      31
    ],
    "hint": "Kẻ bốn cột gain. Sau khi chọn gốc, tính lại các tỷ lệ trên từng nhánh cục bộ."
  }
];
