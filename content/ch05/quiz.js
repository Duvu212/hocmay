COURSE[5].quiz = [
  {
    "id": "6.1",
    "label": "BT 6.1",
    "topic": "sigmoid",
    "prompt": "Miền giá trị chính xác của sigmoid với z hữu hạn?",
    "options": [
      {
        "text": "[0,+∞)",
        "why": "Khoảng này cho phép kết quả lớn hơn 1, chẳng hạn 2. Một tử số 1 chia cho mẫu lớn hơn 1 không thể cho 2."
      },
      {
        "text": "(−1,1)",
        "why": "Khoảng từ −1 đến 1 chứa cả số âm. Sigmoid luôn dương vì cả tử và mẫu đều dương."
      },
      {
        "text": "(0,1)",
        "why": "Chia 1 cho một số hữu hạn lớn hơn 1 cho kết quả nằm hẳn giữa 0 và 1. Kiểm tra ở z = 0 được 1/(1 + 1) = 0,5."
      },
      {
        "text": "[0,1]",
        "why": "Hai ngoặc vuông nhận cả 0 và 1. Hàm chỉ tiến sát các mốc này khi z tiến về âm hoặc dương vô cùng."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 25,
    "guide": "Viết sigmoid dưới dạng $1/(1+e^{-z})$. Với mọi z hữu hạn, giá trị $e^{-z}$ luôn dương nên mẫu số lớn hơn 1."
  },
  {
    "id": "6.2",
    "label": "BT 6.2",
    "topic": "bce",
    "prompt": "Loss thường dùng cho logistic regression?",
    "options": [
      {
        "text": "MSE",
        "why": "MSE bình phương chênh lệch giữa y và p. Có thể tính được nhưng nó không phải âm log xác suất của nhãn quan sát."
      },
      {
        "text": "Binary cross-entropy",
        "why": "Binary cross-entropy lấy âm log tự nhiên của xác suất gán cho nhãn thật. Khi y = 1, p = 0,9 cho −ln(0,9) ≈ 0,105 còn p = 0,01 cho khoảng 4,605."
      },
      {
        "text": "Hinge loss",
        "why": "Hinge loss xét điểm phân lớp đã vượt lề yêu cầu hay chưa. Nó đi cùng SVM và không đòi hỏi dự báo xác suất."
      },
      {
        "text": "MAE",
        "why": "MAE lấy trung bình độ lệch tuyệt đối. Với y = 1 nó cho 1 − p, không tăng mạnh như −ln p khi p gần 0."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 25,
    "guide": "Logistic nhị phân dự báo xác suất p cho lớp 1 và 1 − p cho lớp 0. Hàm lỗi thường dùng phạt nặng khi xác suất dành cho nhãn thật rất nhỏ."
  },
  {
    "id": "6.3",
    "label": "BT 6.3",
    "topic": "bce",
    "prompt": "Cross-entropy của logistic regression tuyến tính có đặc điểm nào?",
    "options": [
      {
        "text": "Luôn có nghiệm dạng đóng",
        "why": "Viết được phương trình gradient bằng 0 chưa cho công thức giải trực tiếp. Xác suất sigmoid còn phụ thuộc vào chính trọng số cần tìm nên thường phải lặp."
      },
      {
        "text": "Lồi theo tham số",
        "why": "Với p là xác suất sigmoid, đạo hàm theo z là p − y, đạo hàm lần hai là p(1 − p) ≥ 0. Nghĩa là độ dốc không giảm khi z tăng. Vì z tuyến tính theo tham số, lấy trung bình lỗi các mẫu vẫn cho một hàm lồi."
      },
      {
        "text": "Không phân biệt với MSE",
        "why": "Ví dụ minh họa, khi y = 1 và p = 0,5, lỗi bình phương là 0,25 còn cross-entropy là −ln(0,5) ≈ 0,693."
      },
      {
        "text": "Chỉ dùng đa lớp",
        "why": "Chỉ hai lớp 0 và 1 đã dùng được binary cross-entropy. Nhiều lớp là một dạng mở rộng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 25,
    "guide": "Phải xét độ cong của hàm lỗi theo trọng số và bias, với điểm z là tổ hợp tuyến tính có hệ số chặn. Tính lồi nghĩa là đoạn nối hai điểm trên đồ thị nằm phía trên hoặc trên chính đồ thị."
  },
  {
    "id": "6.4",
    "label": "BT 6.4",
    "topic": "bce",
    "prompt": "Với đặc trưng hữu hạn cố định, khi ŷ≈1 và y=1 thì đóng góp (ŷ−y)xᵢⱼ ra sao?",
    "options": [
      {
        "text": "Âm lớn",
        "why": "Hiệu có thể âm nhưng độ lớn rất nhỏ. Dấu tích còn tùy đặc trưng xᵢⱼ là âm hay dương."
      },
      {
        "text": "Dương lớn",
        "why": "Một đặc trưng âm có thể làm tích dương. Tuy nhiên nhân một số tiến về 0 với một số cố định hữu hạn vẫn cho kết quả tiến về 0."
      },
      {
        "text": "Gần 0",
        "why": "Ví dụ minh họa, ŷ = 0,999 và xᵢⱼ = 2 cho (0,999 − 1) × 2 = −0,002. Dự đoán càng sát nhãn, đóng góp càng nhỏ."
      },
      {
        "text": "Bằng 1",
        "why": "1 là giá trị nhãn. Trong gradient, nhãn được trừ khỏi dự đoán trước khi nhân xᵢⱼ nên không thể lấy thẳng y làm kết quả."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 25,
    "guide": "Tính độ lệch xác suất trước, sau đó mới nhân đặc trưng. Khi ŷ tiến sát 1 và y = 1, hiệu ŷ − y tiến về 0."
  },
  {
    "id": "6.5",
    "label": "BT 6.5",
    "topic": "bce",
    "prompt": "Mục tiêu của maximum likelihood trong logistic regression?",
    "options": [
      {
        "text": "Cực tiểu khoảng cách hình học",
        "why": "Khoảng cách tới đường biên chỉ xét hình học. Hai dự đoán đúng lớp vẫn có thể gán xác suất cho lớp thật rất khác nhau."
      },
      {
        "text": "Cực đại xác suất quan sát được nhãn của dữ liệu huấn luyện",
        "why": "Mỗi nhãn 1 đóng góp p, mỗi nhãn 0 đóng góp 1 − p. Với các mẫu độc lập có điều kiện, tối đa hóa tích các số đó tương đương tối thiểu hóa tổng âm log của chúng."
      },
      {
        "text": "Cực đại margin",
        "why": "Cực đại khoảng lề là mục tiêu hình học của SVM. Logistic ở đây so xác suất gán cho từng nhãn thật."
      },
      {
        "text": "Cực tiểu số tham số",
        "why": "Số hệ số có thể cố định ngay từ lúc chọn đặc trưng. Ta thay giá trị các hệ số để tăng độ hợp lý."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 25,
    "guide": "Maximum likelihood là cực đại hóa độ hợp lý. Giữ nguyên mẫu quan sát và tìm tham số khiến các nhãn đã thấy dễ xảy ra nhất theo mô hình."
  },
  {
    "id": "6.6",
    "label": "BT 6.6",
    "topic": "hard",
    "prompt": "Theo quy ước đo toàn bộ khoảng giữa hai siêu phẳng đỡ chuẩn hóa, margin bằng gì?",
    "options": [
      {
        "text": "‖w‖",
        "why": "‖w‖ là độ dài vector vuông góc với các mặt. Khi giữ chuẩn hóa, tăng độ dài này còn làm khoảng cách giữa hai mặt nhỏ đi."
      },
      {
        "text": "1/‖w‖",
        "why": "1/‖w‖ đo từ mức 0 đến mức 1, mới đi được một phía. Đề hỏi khoảng từ mặt đỡ bên này sang mặt đỡ bên kia."
      },
      {
        "text": "2/‖w‖",
        "why": "Hiệu hai mức là 1 − (−1) = 2 nên toàn dải rộng 2/‖w‖. Với mặt giữa x₁ = 2 và hai mặt đỡ x₁ = 1, x₁ = 3, độ rộng là 3 − 1 = 2."
      },
      {
        "text": "‖w‖²",
        "why": "‖w‖² xuất hiện trong hàm cần tối thiểu hóa. Đó là bình phương độ dài pháp tuyến, không phải độ rộng dải."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 25,
    "note": "Sách chọn C theo bề rộng toàn dải. Khoảng cách một phía trong slide bằng một nửa giá trị này.",
    "guide": "Với điểm $f(x)=w^Tx+b$, mặt quyết định ở mức 0, hai mặt đỡ ở mức −1 và +1. Chênh lệch mức phải chia cho độ dài vector pháp tuyến w để ra khoảng cách."
  },
  {
    "id": "6.7",
    "label": "BT 6.7",
    "topic": "dual",
    "prompt": "Trong nghiệm đối ngẫu, support vectors là các điểm nào?",
    "options": [
      {
        "text": "Nằm sai phía mặt quyết định",
        "why": "Một điểm phân sai có thể là vector hỗ trợ ở lề mềm. Nhưng ngay cả lề cứng phân đúng hết vẫn cần những điểm đỡ ở hai bên."
      },
      {
        "text": "Nằm đúng trên siêu phẳng quyết định",
        "why": "Mặt quyết định có điểm số 0. Trong lề cứng, các điểm đỡ nằm trên hai mặt mức ±1, cách mặt quyết định một khoảng dương."
      },
      {
        "text": "Có hệ số αᵢ>0",
        "why": "Hệ số αᵢ dương làm mẫu có mặt trong tổng dự đoán. Nếu αᵢ = 0, số hạng của mẫu biến mất, kể cả khi mẫu tình cờ chạm lề."
      },
      {
        "text": "Có khoảng cách hình học nhỏ hơn 1",
        "why": "Mốc 1 trong ràng buộc là mức điểm đã chuẩn hóa. Khoảng cách hình học một phía là 1/‖w‖, có thể lớn hơn 1."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 26,
    "guide": "Trong dạng đối ngẫu, mỗi mẫu học có một hệ số αᵢ cho biết nó có tham gia vào tổng dùng để dự đoán hay không."
  },
  {
    "id": "6.8",
    "label": "BT 6.8",
    "topic": "soft",
    "prompt": "Tăng C trong SVM lề mềm thường có tác động gì?",
    "options": [
      {
        "text": "Lề rộng hơn và chấp nhận nhiều vi phạm",
        "why": "Sẵn sàng chịu nhiều vi phạm để đổi lấy dải rộng thường là tác động của việc giảm C."
      },
      {
        "text": "Hạn chế vi phạm, có thể làm lề hẹp hơn",
        "why": "Mô hình có xu hướng giảm tổng mức vi phạm, kể cả khi phải chấp nhận lề hẹp hơn. Nếu nghiệm cũ đã phù hợp, tăng C có thể không đổi đường biên."
      },
      {
        "text": "Luôn tăng số support vectors",
        "why": "Số vector hỗ trợ phụ thuộc những mẫu nào còn hệ số dương sau tối ưu. Không có quy tắc tăng C thì số ấy luôn tăng."
      },
      {
        "text": "Bỏ qua dữ liệu nhiễu",
        "why": "Điểm nhiễu bị phân sai cũng chịu mức phạt lớn hơn. Mô hình thậm chí có thể dịch biên chỉ để cố sửa một điểm nhiễu."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26,
    "guide": "Trong SVM lề mềm, mỗi đơn vị vi phạm phải trả chi phí C. Khi C tăng, cùng một vi phạm trở nên đắt hơn."
  },
  {
    "id": "6.9",
    "label": "BT 6.9",
    "topic": "dual",
    "prompt": "Bài toán đối ngẫu SVM có bao nhiêu biến α?",
    "options": [
      {
        "text": "Bằng số chiều d",
        "why": "Số chiều d cho số tọa độ của w trong bài toán gốc. Mỗi tọa độ có thể nhận đóng góp từ nhiều mẫu."
      },
      {
        "text": "Bằng số mẫu huấn luyện N",
        "why": "Có N mẫu nên có N hệ số α. Với 100 mẫu trong mặt phẳng, w có 2 tọa độ nhưng ta vẫn phải xét 100 hệ số."
      },
      {
        "text": "Luôn bằng 2",
        "why": "Hai lớp chỉ quy định hai giá trị nhãn. Mỗi lớp có thể chứa nhiều mẫu với các hệ số khác nhau."
      },
      {
        "text": "Bằng số support vectors",
        "why": "Số vector hỗ trợ đếm những α dương sau khi giải. Nếu chỉ 5 trong 100 hệ số dương, ta vẫn đã lập bài toán với 100 biến."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26,
    "guide": "Đếm số biến khi lập bài toán, trước khi biết nghiệm. Mỗi ràng buộc phân lớp của một mẫu nhận một hệ số α riêng."
  },
  {
    "id": "6.10",
    "label": "BT 6.10",
    "topic": "kernel",
    "prompt": "Kernel trick bắt buộc phải tính tường minh từng tọa độ của ánh xạ đặc trưng. Đúng hay sai?",
    "options": [
      {
        "text": "Đúng",
        "why": "Chọn “Đúng” sẽ buộc ta phải liệt kê từng tọa độ mới. Ví dụ minh họa, ta tính được (xᵀz)² ngay từ hai vector gốc mà không cần viết ra các tích từng cặp đặc trưng."
      },
      {
        "text": "Sai",
        "why": "Phát biểu sai nên chọn “Sai”. Hàm nhân K(x,z) cho đúng tích vô hướng của hai vector sau biến đổi. Không gian mới vẫn có vai trò dù ta không tạo riêng từng vector."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26,
    "guide": "Chữ cần kiểm tra là **bắt buộc**. SVM cần tích vô hướng của hai mẫu sau ánh xạ. Có thể tính thẳng giá trị của tích ấy."
  },
  {
    "id": "6.11",
    "label": "BT 6.11",
    "topic": "sigmoid",
    "prompt": "Hàm sigmoid dùng để làm gì trong logistic regression?",
    "options": [
      {
        "text": "Biến đầu vào thành một số thực bất kỳ",
        "why": "Điểm z trước sigmoid mới có thể là số thực bất kỳ. Sau biến đổi, z rất lớn cũng chỉ cho p gần 1."
      },
      {
        "text": "Biến điểm tuyến tính z thành xác suất trong (0,1)",
        "why": "Sigmoid cho p = 1/(1 + e⁻ᶻ). Với z = ln 3, e⁻ᶻ = 1/3 nên p = 1/(1 + 1/3) = 0,75. Đây là xác suất mô hình gán cho lớp 1."
      },
      {
        "text": "Tạo đường thẳng phân lớp",
        "why": "Biên thẳng trong mặt phẳng đến từ phương trình z = 0 khi dùng ngưỡng 0,5. Sigmoid còn áp dụng cho mọi điểm ở hai phía."
      },
      {
        "text": "Tính khoảng cách tới biên",
        "why": "Khoảng cách hình học tới biên z = 0 là trị tuyệt đối của z chia cho ‖w‖. Ngay trên biên, khoảng cách bằng 0 còn sigmoid bằng 0,5."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 26,
    "guide": "Tách ba bước của hồi quy logistic, tính điểm z, đổi điểm thành xác suất p rồi so p với ngưỡng để ra nhãn."
  },
  {
    "id": "6.12",
    "label": "BT 6.12",
    "topic": "bce",
    "prompt": "Binary cross-entropy của một mẫu có nhãn y và xác suất p là gì?",
    "options": [
      {
        "text": "−[y log p + (1−y)log(1−p)]",
        "why": "Khi y = 1, hệ số 1 − y xóa vế thứ hai. Khi y = 0, hệ số y xóa vế đầu. Dấu trừ bên ngoài biến log xác suất thành chi phí không âm."
      },
      {
        "text": "(y−p)²",
        "why": "Bình phương y − p là lỗi bình phương. Khi y = 1 và p tiến về 0 thì lỗi này tiến về 1 còn −ln p tăng không giới hạn."
      },
      {
        "text": "Trị tuyệt đối của y−p",
        "why": "Trị tuyệt đối cho độ lệch trực tiếp. Ví dụ minh họa, y = 0 và p = 0,5 cho lỗi tuyệt đối 0,5 còn −ln(1 − p) ≈ 0,693."
      },
      {
        "text": "max(0,1−yp)",
        "why": "Biểu thức lấy phần dương của 1 − yp có dạng lỗi bản lề. Thử y = 0 sẽ luôn được 1 dù p thay đổi, trái yêu cầu của bài."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 26,
    "guide": "Thử lần lượt y = 1 rồi y = 0. Công thức phải cho âm log xác suất của lớp thật, tức −ln p hoặc −ln(1 − p)."
  },
  {
    "id": "6.13",
    "label": "BT 6.13",
    "topic": "bce",
    "prompt": "Với x hữu hạn cố định, khi nào đóng góp gradient của mẫu gần bằng 0?",
    "options": [
      {
        "text": "Phân loại sai hoàn toàn",
        "why": "Nếu y = 1 nhưng p gần 0, độ lệch gần −1. Với x đáng kể, đóng góp sửa sai cũng đáng kể."
      },
      {
        "text": "Rất xa đường biên",
        "why": "Điểm ở xa có thể nằm sâu về phía lớp sai. Khi đó mô hình rất tự tin nhưng trị tuyệt đối của p − y lại gần 1."
      },
      {
        "text": "Dự đoán xác suất rất gần nhãn thật",
        "why": "Khi p gần y, mỗi tích (p − y)xⱼ tiến về 0 với xⱼ hữu hạn cố định. Đây là điều kiện đủ. Riêng vector x bằng 0 cũng triệt tiêu đóng góp theo trọng số."
      },
      {
        "text": "Learning rate bằng 0",
        "why": "Tốc độ học bằng 0 làm bước cập nhật bằng 0. Gradient đã được tính trước khi nhân tốc độ học nên vẫn có thể lớn."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 26,
    "guide": "Với sigmoid và lỗi cross-entropy, một mẫu góp (p − y)x vào gradient. Cần xét cả xác suất lẫn nhãn."
  },
  {
    "id": "6.14",
    "label": "BT 6.14",
    "topic": "bce",
    "prompt": "Nếu đặc trưng j bằng 0 trên mọi mẫu và không có regularization, gradient theo wⱼ ra sao?",
    "options": [
      {
        "text": "Gradient bằng 0, wⱼ không đổi khi dùng GD",
        "why": "Mọi tích đều bằng 0 nên trung bình bằng 0. Không có số hạng phạt, GD trừ đi 0 và giữ wⱼ tại giá trị ban đầu, kể cả khi giá trị ấy khác 0."
      },
      {
        "text": "Gradient vô cùng",
        "why": "Ở đây ta nhân với 0, không chia cho 0. Mỗi số hạng đều hữu hạn và bằng 0."
      },
      {
        "text": "Tự thêm bias",
        "why": "Bias tương ứng với cột toàn 1. Một cột toàn 0 không thể tự tạo ra độ dịch cố định ấy."
      },
      {
        "text": "Sigmoid trả về 0",
        "why": "Chỉ một thành phần của z biến mất. Dù toàn bộ z bằng 0 thì sigmoid vẫn cho 1/2."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 27,
    "guide": "Mỗi mẫu đóng góp (pᵢ − yᵢ)xᵢⱼ vào đạo hàm theo wⱼ. Nếu cả cột j bằng 0, thay wⱼ cũng không làm điểm số của mẫu nào đổi."
  },
  {
    "id": "6.15",
    "label": "BT 6.15",
    "topic": "bce",
    "prompt": "Vì sao ít dùng MSE cho logistic regression?",
    "options": [
      {
        "text": "Vì MSE luôn dương",
        "why": "MSE luôn không âm và bằng 0 khi dự báo khớp đích. Nhiều hàm lỗi tốt cũng không âm, nên tính chất đó không giải thích lựa chọn."
      },
      {
        "text": "MSE hợp với sigmoid có thể không lồi theo tham số",
        "why": "Khi sigmoid gần bão hòa, thay đổi z ít làm p thay đổi. Đạo hàm lỗi bình phương có thêm thừa số p(1 − p), có thể rất nhỏ ngay cả khi đoán sai. Hàm ghép có thể mất tính lồi, khiến tối ưu khó hơn."
      },
      {
        "text": "MSE không khả vi",
        "why": "Bình phương và sigmoid đều khả vi. Khó khăn là độ dốc có thể quá nhỏ ở vùng dự đoán sai, dù vẫn tính được đạo hàm."
      },
      {
        "text": "MSE chỉ dùng được cho hồi quy tuyến tính",
        "why": "Mạng nơ-ron dự đoán giá cũng dùng được MSE. Việc chọn hàm lỗi phụ thuộc vào đầu ra và mục tiêu học."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 27,
    "guide": "Xét lỗi theo **tham số** sau khi đưa điểm qua sigmoid. Hàm bình phương đơn giản theo p nhưng p lại phụ thuộc phi tuyến vào trọng số."
  },
  {
    "id": "6.16",
    "label": "BT 6.16",
    "topic": "hard",
    "prompt": "Tối thiểu ½‖w‖² trong hard-margin SVM nhằm mục đích gì?",
    "options": [
      {
        "text": "Giảm số support vectors",
        "why": "Hàm mục tiêu đo độ lớn w, không đếm các điểm có hệ số đối ngẫu dương. Nhiều điểm có thể cùng đỡ một biên."
      },
      {
        "text": "Tăng bias",
        "why": "Bias b dịch mặt phân cách. Tăng b không đổi 2/‖w‖ khi w cố định."
      },
      {
        "text": "Cực đại bề rộng lề",
        "why": "Tối thiểu hóa ½‖w‖² cũng làm ‖w‖ nhỏ nhất vì độ dài không âm. Mẫu số nhỏ đi thì dải rộng ra trong số các cách tách hợp lệ."
      },
      {
        "text": "Đảm bảo mọi mẫu đúng chỉ nhờ mục tiêu",
        "why": "Chính điều kiện yᵢf(xᵢ) ≥ 1 buộc từng mẫu ở đúng phía. Nếu chỉ tối thiểu hóa độ dài, w = 0 đã cho mục tiêu nhỏ nhất mà không tách được hai lớp."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 27,
    "guide": "Với các ràng buộc lề cứng đã chuẩn hóa, dải giữa hai mặt đỡ rộng 2/‖w‖. Hãy nhìn mẫu số của phân số này."
  },
  {
    "id": "6.17",
    "label": "BT 6.17",
    "topic": "dual",
    "prompt": "Nhóm điểm nào có αᵢ=0 theo điều kiện bù trừ?",
    "options": [
      {
        "text": "Support vectors đang có đóng góp",
        "why": "Một vector hỗ trợ đang đóng góp có hệ số dương. Đặt αᵢ bằng 0 sẽ xóa hạng của nó khỏi tổng dự đoán."
      },
      {
        "text": "Điểm trong dải lề",
        "why": "Ở trong dải lề, m < 1 nên cần biến bù dương. Trong SVM lề mềm chuẩn với C > 0, điểm như vậy có αᵢ = C."
      },
      {
        "text": "Điểm bị phân sai",
        "why": "Phân sai cho m < 0, tức vi phạm còn lớn hơn ở mặt giữa. Điểm này cũng chịu phạt và có αᵢ = C trong lề mềm chuẩn."
      },
      {
        "text": "Điểm phân đúng nằm hẳn ngoài dải lề",
        "why": "Phân đúng và nằm hẳn ngoài lề cho m − 1 > 0. Tích αᵢ(m − 1) phải bằng 0 nên αᵢ = 0. Nếu chỉ vừa chạm lề, tích này chưa đủ để kết luận."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 27,
    "guide": "Đặt m = yᵢf(xᵢ), tức điểm số có xét nhãn. Khi m > 1, điểm vượt yêu cầu về lề. Điều kiện bù trừ nói rằng một ràng buộc còn dư như vậy phải có hệ số đối ngẫu bằng 0."
  },
  {
    "id": "6.18",
    "label": "BT 6.18",
    "topic": "soft",
    "prompt": "Vai trò của C trong lề mềm?",
    "options": [
      {
        "text": "Quyết định số chiều đặc trưng",
        "why": "Số chiều do đặc trưng đầu vào hoặc ánh xạ quyết định. Có thể thử nhiều C trên cùng một mặt phẳng hai chiều."
      },
      {
        "text": "Đánh đổi độ rộng lề và mức phạt vi phạm",
        "why": "Ta tối thiểu hóa ½‖w‖² + CΣξᵢ. Phần đầu ưu tiên lề rộng, phần sau phạt vi phạm. Với ξ = 1,4 và C = 10, riêng mẫu đó đóng góp 14 đơn vị phạt."
      },
      {
        "text": "Tốc độ học",
        "why": "Tốc độ học điều khiển độ dài một bước tối ưu. C thay đổi chính chi phí cần tối ưu."
      },
      {
        "text": "Ngưỡng quyết định lớp",
        "why": "SVM nhị phân thường so điểm f(x) với 0 để lấy dấu. C ảnh hưởng biên học được nhưng không phải ngưỡng so sánh ấy."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 27,
    "guide": "Biến bù ξᵢ đo mức mẫu i thiếu so với yêu cầu lề. Trong mục tiêu lề mềm, tổng mức thiếu được nhân với C."
  },
  {
    "id": "6.19",
    "label": "BT 6.19",
    "topic": "soft",
    "prompt": "Điểm phân sai nghiêm ngặt có slack tối thiểu thế nào?",
    "options": [
      {
        "text": "ξᵢ=0",
        "why": "ξ tối thiểu bằng 0 khi tích đạt ít nhất 1, tức điểm đã ở đúng phía và đủ xa biên."
      },
      {
        "text": "0<ξᵢ<1",
        "why": "Mức bù giữa 0 và 1 ứng với tích dương dưới 1. Điểm còn đúng phía nhưng chưa đạt lề."
      },
      {
        "text": "ξᵢ>1",
        "why": "Trừ một số âm khỏi 1 cho kết quả lớn hơn 1. Với y = −1 và f(x) = 0,4, ta cần ξ = 1 − (−0,4) = 1,4. Đúng trên biên giữa mới có ξ tối thiểu bằng 1."
      },
      {
        "text": "ξᵢ<0",
        "why": "Ràng buộc yêu cầu ξ ≥ 0. Dùng số âm còn siết điều kiện thay vì cho phép vi phạm."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 27,
    "guide": "Slack hay biến bù là phần còn thiếu để đạt mức 1. Giá trị nhỏ nhất là số lớn hơn giữa 0 và 1 − yᵢf(xᵢ). Phân sai nghiêm ngặt cho tích yᵢf(xᵢ) âm."
  },
  {
    "id": "6.20",
    "label": "BT 6.20",
    "topic": "kernel",
    "prompt": "Kernel trick trong SVM cho phép làm gì?",
    "options": [
      {
        "text": "Giảm số mẫu train",
        "why": "Ta vẫn lập bài toán với mọi mẫu học. Chỉ những mẫu có hệ số dương xuất hiện khi dự đoán là tính chất của nghiệm SVM."
      },
      {
        "text": "Tính trực tiếp trong không gian đầu vào mà bỏ vai trò ánh xạ đặc trưng",
        "why": "Hàm nhân nhận dữ liệu gốc, nhưng kết quả vẫn biểu diễn quan hệ trong không gian sau ánh xạ. Bỏ vai trò ánh xạ sẽ bỏ mất lý do có thể tạo biên cong."
      },
      {
        "text": "Ngầm sử dụng không gian đặc trưng mà không cần tính tường minh ánh xạ",
        "why": "K(x,z) bằng tích vô hướng của hai ảnh qua ánh xạ đặc trưng. Với nhân RBF, hai điểm cách 2 và γ = 0,5 cho exp(−0,5 × 2²) = exp(−2) ≈ 0,1353 mà không cần liệt kê tọa độ mới."
      },
      {
        "text": "Loại bỏ các điểm nhiễu",
        "why": "Nhân chỉ thay cách đo quan hệ giữa các điểm. Mẫu nhiễu vẫn có mặt và có thể tác động mạnh tới đường biên."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 27,
    "guide": "Trong bài toán đối ngẫu, SVM cần tích vô hướng giữa các mẫu. Hàm nhân cho phép tính giá trị ấy như thể đã biến đổi đặc trưng."
  }
];
