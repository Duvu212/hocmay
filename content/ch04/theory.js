COURSE[4].theory = [
  {
    "id": "entropy",
    "title": "Độ bất định của nhãn và cơ số log",
    "slides": [
      [
        6,
        1,
        13
      ],
      [
        6,
        17,
        19
      ]
    ],
    "ext": false,
    "body": [
      "Một nút chứa N mẫu có tỷ lệ lớp pₖ. Quan sát lớp hiếm mang nhiều thông tin hơn, với lượng tin −log pₖ. Lấy kỳ vọng theo các lớp cho entropy. Nút thuần có entropy bằng 0. Với hai lớp, giá trị lớn nhất đạt khi p=1/2.",
      "Đơn vị phụ thuộc cơ số. Dùng ln cho nat, log₂ cho bit. Đổi cơ số chỉ nhân với hằng dương nên thứ tự gain của các thuộc tính không đổi nếu cùng hệ."
    ],
    "formula": "H_b(S)=-\\sum_{k:p_k>0}p_k\\log_b p_k,\\qquad H_2=H_e/\\ln2",
    "example": "Bảng thời tiết có 9 yes và 5 no. Dùng ln được −(9/14)ln(9/14)−(5/14)ln(5/14)=0,6518 nat, đúng số làm tròn trong slide. Chia cho ln2 được 0,9403 bit.",
    "trap": "Luôn ghi cơ số và đơn vị. Với một lớp xác suất 1 thì −log 1=0. Giá trị 1 bit chỉ cực đại cho hai lớp.",
    "recall": "Hai lớp có $H_2(1/2)=1$ bit. Đổi từ nat sang bit bằng $H_2=H_e/\\ln 2$.",
    "condition": "Các xác suất phải cộng thành 1 và dùng một cơ số log xuyên suốt."
  },
  {
    "id": "gain",
    "title": "ID3 chọn thuộc tính bằng Information Gain",
    "slides": [
      [
        6,
        14,
        16
      ],
      [
        6,
        20,
        30
      ]
    ],
    "ext": false,
    "body": [
      "Mỗi giá trị của thuộc tính hạng mục tạo một nút con. Lấy entropy từng con nhân tỷ lệ mẫu đi vào con đó. Hiệu giữa entropy cha và tổng sau chia là lượng thông tin về nhãn thu được khi biết thuộc tính. Chọn gain lớn nhất rồi lặp lại ở các con.",
      "Ví dụ bảng thời tiết, outlook có 5 sunny, 4 overcast và 5 rainy. Overcast thuần, hai nhóm còn lại mỗi nhóm có phân bố 2/5 và 3/5. Ở slide trang 22 cần dùng đúng một trọng số 2/5 và một trọng số 3/5 cho rainy.",
      "Thuộc tính mã định danh có thể cho gain rất cao vì mỗi giá trị chỉ xuất hiện một lần. ID3 gốc xử lý hạng mục; dữ liệu liên tục cần rời rạc hóa hay một thuật toán chọn ngưỡng."
    ],
    "formula": "\\operatorname{Gain}(S,A)=H(S)-\\sum_v\\frac{|S_v|}{|S|}H(S_v)",
    "example": "Với ln, H(sunny)=H(rainy)=0,6730. Entropy sau chia = (5×0,673+4×0+5×0,673)/14=0,4807. Gain(outlook)=0,6518−0,4807≈0,1711 nat, hay 0,2467 bit.",
    "trap": "BT 5.2 có hai phát biểu sai. B đảo dấu của gain. C nói chọn gain nhỏ nhất. Cả hai đều được chấp nhận.",
    "recall": "$\\mathrm{Gain}=H_{\\rm cha}-\\sum_v(n_v/n)H_v$.",
    "condition": "Mọi mức phải xét trên cùng tập mẫu đến nút đang chia. ID3 gốc dùng thuộc tính rời rạc.",
    "extension": {
      "title": "Thuộc tính có quá nhiều giá trị",
      "body": [
        "Một mã khách hàng duy nhất cho từng hàng có thể tạo lá thuần và gain rất cao ngay trên tập huấn luyện. Đó là lý do ID3 có thể thiên vị thuộc tính nhiều mức và cần loại mã định danh trước khi so gain."
      ]
    }
  },
  {
    "id": "dung-cay",
    "title": "Dừng, dự đoán và kiểm soát độ sâu",
    "slides": [
      [
        6,
        31,
        31
      ],
      [
        7,
        1,
        5
      ]
    ],
    "ext": false,
    "body": [
      "Đi từ gốc theo nhánh phù hợp với điều kiện của bản ghi, kết thúc ở lá. Trong phân loại, lá trả nhãn đa số hoặc phân phối lớp. Dừng nếu nút thuần, hết thuộc tính hoặc vi phạm giới hạn độ sâu/số mẫu. Chuẩn bị nhãn đa số tại nút cho trường hợp gặp giá trị chưa thấy.",
      "Cây sâu có thể mô tả các vùng phi tuyến nhưng cũng ghi nhớ nhiễu. Giới hạn min_samples_leaf, max_depth là tiền cắt tỉa. Hậu cắt tỉa xây cây rồi gộp những nhánh có ích lợi quá nhỏ so với chi phí độ phức tạp."
    ],
    "formula": "\\hat c_{\\rm leaf}=\\arg\\max_c n_c,\\qquad R_\\alpha(T)=R(T)+\\alpha\\,|\\mathrm{leaves}(T)|",
    "example": "Một lá có 7 “Có”, 2 “Không” dự đoán “Có”, tỷ lệ quan sát 7/9. Tạo một lá riêng cho đúng một trường hợp hiếm có thể tăng accuracy train nhưng validation không cải thiện.",
    "trap": "Cây hồi quy cho hàm hằng từng vùng nên ngoại suy kém. Dừng ở độ sâu cố định là thiết lập của người dùng, không phải điều kiện bắt buộc của ID3.",
    "recall": "Lá phân lớp chọn lớp có số đếm lớn nhất. Có K lá, mức phạt độ phức tạp có thể là λK.",
    "condition": "Nếu hết thuộc tính hoặc gain quá nhỏ, dừng chia. Nhánh trống cần dự đoán dự phòng.",
    "extension": {
      "title": "Ngoại suy bằng lá hằng",
      "body": [
        "Ngoài miền dữ liệu đã thấy, cây tiếp tục đi theo các phép so ngưỡng tại các nút. Các mẫu rất xa nhau vẫn có thể vào cùng một lá và nhận cùng dự đoán. Đặc biệt, cây hồi quy lấy trung bình lá không dự đoán vượt khoảng giá trị y của train."
      ]
    }
  },
  {
    "id": "cart",
    "title": "CART nhị phân và Gini",
    "slides": [
      [
        7,
        6,
        11
      ]
    ],
    "ext": true,
    "body": [
      "Gini đo xác suất hai nhãn lấy độc lập từ phân phối của nút khác nhau. CART so các phép chia nhị phân bằng Gini có trọng số và chọn giá trị nhỏ nhất. Với biến số, xét ngưỡng giữa các giá trị khác nhau đã sắp. Với thuộc tính hạng mục, xét cách chia các mức vào hai tập.",
      "Hai phép chia tạo số mẫu ngang nhau vẫn có thể rất khác về độ thuần. So tổng có trọng số để một nhóm nhỏ rất thuần không che khuất một nhóm lớn lẫn nhiều lớp."
    ],
    "formula": "G(S)=1-\\sum_kp_k^2,\\qquad G_{\\rm split}=\\frac{n_LG(L)+n_RG(R)}{n_L+n_R}",
    "example": "Ví dụ 3A/1B có Gini 0,375. Chia ra L gồm 2A, R gồm 1A/1B. Gini sau chia = ½×0 + ½×0,5=0,25. Mức giảm = 0,125.",
    "trap": "Slide 4.2 minh họa trọng số Gini theo các mức nhiệt độ. Để dựng CART chuẩn, mỗi ứng viên thực tế phải chia thành hai nhánh.",
    "table": [
      "ID3 và CART",
      [
        "Tiêu chí",
        "ID3",
        "CART"
      ],
      [
        "Phân loại",
        "Gain entropy lớn nhất",
        "Gini sau chia nhỏ nhất"
      ],
      [
        "Số nhánh",
        "Theo số giá trị",
        "Hai"
      ],
      [
        "Đích số",
        "Cần thuật toán khác",
        "Giảm phương sai/SSE"
      ]
    ],
    "recall": "$G=1-\\sum p_c^2$. So các ứng viên bằng $(n_LG_L+n_RG_R)/n$.",
    "condition": "Một split CART có đúng hai phía không rỗng. Thuộc tính hạng mục được chia thành hai tập giá trị."
  },
  {
    "id": "phuong-sai",
    "title": "CART hồi quy và Reduction in Variance",
    "slides": [],
    "ext": true,
    "body": [
      "Trong một lá, dự đoán hằng a sao cho tổng (yᵢ−a)² nhỏ nhất. Đạo hàm bằng 2na−2Σyᵢ nên nghiệm là trung bình lá. Thay a bằng trung bình cho SSE bằng n lần phương sai tính với mẫu số n.",
      "Thử mỗi ngưỡng, tính phương sai hai con, nhân tỷ lệ con và trừ khỏi phương sai cha. Phép chia có mức giảm lớn nhất giúp các giá trị mục tiêu trong từng lá giống nhau nhất."
    ],
    "formula": "\\Delta V=V(S)-\\frac{n_L}{n}V(L)-\\frac{n_R}{n}V(R),\\qquad V(S)=\\frac1n\\sum_{i\\in S}(y_i-\\bar y_S)^2",
    "example": "Với đích (1,3,9,11), trung bình cha là 6, V=(25+9+9+25)/4=17. Tách (1,3) và (9,11) cho hai trung bình 2 và 10, mỗi con có V=1. ΔV=17−1=16.",
    "trap": "Lá lấy trung bình khi tối ưu bình phương. Nếu tiêu chí là lỗi tuyệt đối, nghiệm là trung vị. So phương sai với cùng quy ước mẫu số.",
    "recall": "$\\Delta V=V_P-(n_LV_L+n_RV_R)/n_P$. Giá trị lá bằng trung bình các y trong lá.",
    "condition": "Dùng hàm mất mát bình phương và phương sai chia theo số mẫu trong nút."
  }
];
