COURSE[4].quiz = [
  {
    "id": "5.1",
    "label": "BT 5.1",
    "topic": "entropy",
    "prompt": "Hai lớp có tỷ lệ 70% và 30%. Entropy theo bit bằng bao nhiêu?",
    "options": [
      {
        "text": "0",
        "why": "Nút phải thuần mới đạt 0."
      },
      {
        "text": "1",
        "why": "Hai lớp phải cân bằng."
      },
      {
        "text": "Xấp xỉ 0,88 bit",
        "why": "−0,7log₂0,7−0,3log₂0,3=0,3602+0,5211=0,8813 bit."
      },
      {
        "text": "Xấp xỉ 0,5 bit",
        "why": "Thay tỷ lệ vào công thức cho giá trị lớn hơn 0,5."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 20
  },
  {
    "id": "5.2",
    "label": "BT 5.2",
    "topic": "gain",
    "prompt": "Phát biểu nào SAI về Information Gain?",
    "options": [
      {
        "text": "Gain càng lớn, thuộc tính càng có ích trong việc phân lớp",
        "why": "Đúng theo tiêu chí giảm entropy tại nút trên tập train, nên không chọn A."
      },
      {
        "text": "Gain bằng entropy sau chia trừ entropy trước chia",
        "why": "Sai. Gain bằng entropy trước chia trừ entropy sau chia có trọng số."
      },
      {
        "text": "ID3 chọn thuộc tính có gain nhỏ nhất",
        "why": "Sai. ID3 tối đa hóa mức giảm entropy."
      },
      {
        "text": "Gain có thể bằng 0 nếu phân nhánh không làm giảm entropy",
        "why": "Đúng. Giữ nguyên tỷ lệ lớp ở mọi nút con cho gain bằng 0."
      }
    ],
    "key": "B",
    "accept": "BC",
    "page": 20,
    "note": "Bảng đáp án in ghi B. Cũng chấp nhận C vì cả hai đều là phát biểu sai."
  },
  {
    "id": "5.3",
    "label": "BT 5.3",
    "topic": "cart",
    "prompt": "Khi nào Gini tại một nút khác rỗng bằng 0?",
    "options": [
      {
        "text": "Tất cả mẫu cùng lớp",
        "why": "Một xác suất bằng 1, các xác suất còn lại bằng 0, nên 1−Σp²=0."
      },
      {
        "text": "Các lớp phân bố đều",
        "why": "Đây là điểm cực đại với số lớp đã cho."
      },
      {
        "text": "Số mẫu bằng số lớp",
        "why": "Không bảo đảm nút chứa một lớp duy nhất."
      },
      {
        "text": "Tập rỗng",
        "why": "Không thể lấy tỷ lệ lớp của tập rỗng."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 20
  },
  {
    "id": "5.4",
    "label": "BT 5.4",
    "topic": "dung-cay",
    "prompt": "Vì sao cây thường cần cắt tỉa?",
    "options": [
      {
        "text": "Tăng tốc huấn luyện",
        "why": "Cắt sau khi xây còn tốn thêm một bước."
      },
      {
        "text": "Giảm độ sâu, tránh quá khớp và cải thiện tổng quát hóa",
        "why": "Loại nhánh chỉ giải thích vài mẫu nhiễu giúp giảm phương sai."
      },
      {
        "text": "Tăng số nút lá",
        "why": "Cắt tỉa hợp bớt nhánh."
      },
      {
        "text": "Giảm số thuộc tính",
        "why": "Có thể là hệ quả phụ, mục tiêu chính là tổng quát hóa."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 20
  },
  {
    "id": "5.5",
    "label": "BT 5.5",
    "topic": "phuong-sai",
    "prompt": "Cây hồi quy dùng lỗi bình phương dự đoán gì ở lá?",
    "options": [
      {
        "text": "Mode của mục tiêu",
        "why": "Mode phù hợp với nhãn lớp."
      },
      {
        "text": "Trung vị",
        "why": "Tối ưu lỗi tuyệt đối."
      },
      {
        "text": "Trung bình cộng của mục tiêu",
        "why": "Đạo hàm tổng bình phương phần dư bằng 0 tại trung bình."
      },
      {
        "text": "Giá trị lớn nhất",
        "why": "Không tối ưu tổng bình phương sai lệch."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 20
  },
  {
    "id": "5.6",
    "label": "BT 5.6",
    "topic": "dung-cay",
    "prompt": "Điểm yếu cố hữu của cây quyết định chuẩn là gì?",
    "options": [
      {
        "text": "Không thể phân lớp phi tuyến",
        "why": "Cây có thể phân lớp phi tuyến bằng cách hỏi nhiều lần. Ví dụ minh họa, ta tô xanh vùng 1 < x ≤ 3 và tô đỏ hai bên. Một ngưỡng không tách được vùng xanh ở giữa. Cây hỏi x ≤ 1 trước, nếu không thì hỏi tiếp x ≤ 3. Ba vùng đỏ, xanh, đỏ đã được tách ra, nên chữ “không thể” trong A là sai."
      },
      {
        "text": "Không thể xử lý dữ liệu thiếu",
        "why": "Khả năng xử lý ô trống tùy thuật toán và phần mềm. Ví dụ minh họa, khi thiếu thu nhập, một số cây dùng câu hỏi thay thế về nghề nghiệp nếu lúc huấn luyện nó chia các mẫu gần giống cách chia theo thu nhập. Cây vẫn rẽ nhánh dù ô thu nhập còn trống. Điền một mức thu nhập trước khi học là cách xử lý khác."
      },
      {
        "text": "Ngoại suy kém ngoài phạm vi huấn luyện",
        "why": "Lá là điểm cuối khi cây đã hỏi xong. Với sai số bình phương, cây hồi quy trả về trung bình các giá trị đích của mẫu huấn luyện trong lá. Dù x đi xa đến đâu, nếu vẫn đến lá ấy thì dự đoán vẫn như cũ. Vì thế cây khó kéo dài xu hướng tăng, dù một dự đoán ngoài khoảng học vẫn có thể đúng."
      },
      {
        "text": "Không thể hồi quy",
        "why": "CART có cây phân loại trả về nhãn và cây hồi quy trả về số. Chẳng hạn, kết quả 10 ở lá phải trong ví dụ là một dự đoán số. Điều này bác bỏ nhận định cây không thể hồi quy."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 20,
    "guide": "Cây vẫn dự đoán được một con số. Điều khó là dự đoán tiếp xu hướng khi đầu vào vượt xa khoảng đã học. Đó là bài toán **ngoại suy**.",
    "example": {
      "topic": "phuong-sai",
      "title": "CART hồi quy và Reduction in Variance",
      "intro": "Giữ bốn giá trị đích y = 1, 3, 9, 11 của bài học. Ta đặt thêm x lần lượt là 1, 2, 3, 4 và cho cây chia đúng một lần. Đọc theo hàng thỏa điều kiện của x để tìm dự đoán.",
      "columns": [
        "Nhánh",
        "x đã học",
        "Trung bình y tại lá"
      ],
      "rows": [
        [
          "Trái, x ≤ 2,5",
          "1 và 2",
          "(1 + 3)/2 = 2"
        ],
        [
          "Phải, x > 2,5",
          "3 và 4",
          "(9 + 11)/2 = 10"
        ]
      ],
      "result": "Cả x = 5 và x = 50 đều lớn hơn 2,5 nên cùng đi sang phải và nhận 10. Cây đã học cách chia nhóm và lấy trung bình. Nó không có quy tắc tăng dự đoán khi x tăng thêm."
    }
  },
  {
    "id": "5.7",
    "label": "BT 5.7",
    "topic": "gain",
    "prompt": "Phát biểu nào đúng về ID3?",
    "options": [
      {
        "text": "Luôn tạo cây nhị phân",
        "why": "Thuộc tính hạng mục có thể tạo nhiều nhánh."
      },
      {
        "text": "Dùng Gini",
        "why": "ID3 dùng entropy và gain."
      },
      {
        "text": "Trực tiếp xử lý số liên tục không cần rời rạc",
        "why": "ID3 gốc chia theo hạng mục."
      },
      {
        "text": "Chọn thuộc tính có gain lớn nhất",
        "why": "Chọn phép chia làm entropy trung bình giảm nhiều nhất."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 21
  },
  {
    "id": "5.8",
    "label": "BT 5.8",
    "topic": "gain",
    "prompt": "Nhược điểm của ID3 là gì?",
    "options": [
      {
        "text": "Không tạo được cây đa nhánh",
        "why": "Chia theo giá trị hạng mục tạo được nhiều nhánh."
      },
      {
        "text": "Thiên về thuộc tính có nhiều giá trị",
        "why": "Mã riêng cho từng mẫu tạo lá thuần dù khó dự đoán mẫu mới."
      },
      {
        "text": "Yêu cầu chuẩn hóa dữ liệu",
        "why": "Entropy dùng tần số lớp, không cần thang đo chuẩn."
      },
      {
        "text": "Chỉ dùng cho hồi quy",
        "why": "ID3 gốc giải phân loại."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 21
  },
  {
    "id": "5.9",
    "label": "BT 5.9",
    "topic": "cart",
    "prompt": "Phát biểu nào SAI về CART?",
    "options": [
      {
        "text": "CART tạo cây nhị phân",
        "why": "Đúng, mỗi nút chia hai nhánh."
      },
      {
        "text": "CART dùng Gini cho phân lớp",
        "why": "Đúng với tiêu chí Gini chuẩn."
      },
      {
        "text": "CART không dùng được cho hồi quy",
        "why": "Sai vì CART có thể tối ưu SSE cho biến đích liên tục."
      },
      {
        "text": "CART duyệt các điểm cắt của thuộc tính số đã sắp xếp",
        "why": "Đúng, có thể thử ngưỡng giữa các giá trị liên tiếp."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 21
  },
  {
    "id": "5.10",
    "label": "BT 5.10",
    "topic": "phuong-sai",
    "prompt": "CART hồi quy chọn phép chia theo tiêu chí nào khi dùng lỗi bình phương?",
    "options": [
      {
        "text": "Information Gain",
        "why": "Đo mức giảm entropy của nhãn phân loại."
      },
      {
        "text": "Gini",
        "why": "Gini cộng theo tỷ lệ lớp rời rạc. Với đầu ra số thực và squared loss, cần đo độ phân tán của y trong từng con."
      },
      {
        "text": "Reduction in Variance",
        "why": "Tối đa hóa phương sai cha trừ phương sai con có trọng số, tương đương giảm SSE."
      },
      {
        "text": "Entropy của biến mục tiêu",
        "why": "Không phải tiêu chí lỗi bình phương."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 21
  },
  {
    "id": "5.11",
    "label": "BT 5.11",
    "topic": "entropy",
    "prompt": "Entropy của tập chỉ chứa một lớp là bao nhiêu?",
    "options": [
      {
        "text": "1 bit",
        "why": "Cần hai lớp cân bằng."
      },
      {
        "text": "0",
        "why": "−1log₂1=0; các hạng xác suất 0 có giới hạn bằng 0."
      },
      {
        "text": "0,5 bit",
        "why": "Nút thuần không còn bất định."
      },
      {
        "text": "Không xác định",
        "why": "Quy ước 0log0=0 xử lý lớp vắng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 21
  },
  {
    "id": "5.12",
    "label": "BT 5.12",
    "topic": "dung-cay",
    "prompt": "ID3 dừng phân nhánh khi nào?",
    "options": [
      {
        "text": "Nút thuần hoặc hết thuộc tính để chia",
        "why": "Trả nhãn duy nhất hoặc nhãn đa số nếu còn lẫn lớp."
      },
      {
        "text": "Luôn dừng ở độ sâu 3",
        "why": "Độ sâu 3 là giới hạn tùy chọn."
      },
      {
        "text": "Mọi gain đều dương",
        "why": "Vẫn còn phép chia giúp giảm bất định."
      },
      {
        "text": "Tập dữ liệu dưới 100 mẫu",
        "why": "Không có ngưỡng bắt buộc 100."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 21
  },
  {
    "id": "5.13",
    "label": "BT 5.13",
    "topic": "gain",
    "prompt": "Công thức Gain(S,A) thể hiện điều gì?",
    "options": [
      {
        "text": "Tổng entropy các con",
        "why": "Thiếu trọng số và phép trừ khỏi entropy cha."
      },
      {
        "text": "Mức giảm entropy trung bình khi chia theo A",
        "why": "So độ bất định cha với kỳ vọng entropy sau khi biết nhánh."
      },
      {
        "text": "Entropy của thuộc tính A",
        "why": "Gain đo thông tin về nhãn chứ không chỉ phân bố A."
      },
      {
        "text": "Tỷ lệ mẫu đúng",
        "why": "Accuracy không tính entropy."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 21
  },
  {
    "id": "5.14",
    "label": "BT 5.14",
    "topic": "entropy",
    "prompt": "Tập gồm 6 “Có” và 4 “Không”. Entropy gần giá trị nào?",
    "options": [
      {
        "text": "1 bit",
        "why": "Chỉ chính xác ở tỷ lệ 50/50."
      },
      {
        "text": "0,97 bit",
        "why": "−0,6log₂0,6−0,4log₂0,4≈0,4422+0,5288=0,9710."
      },
      {
        "text": "0,88 bit",
        "why": "Giá trị 0,88 bit ứng với 70/30. Ở tỷ lệ 60/40, hai lớp cân bằng hơn, entropy tăng đến khoảng 0,971 bit."
      },
      {
        "text": "0,5 bit",
        "why": "Không khớp kết quả từ hai tần suất."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 22
  },
  {
    "id": "5.15",
    "label": "BT 5.15",
    "topic": "gain",
    "prompt": "Hạn chế nào của ID3 gốc ảnh hưởng tới dữ liệu thực tế?",
    "options": [
      {
        "text": "Chỉ xây cây nhị phân",
        "why": "Cho phép nhiều nhánh."
      },
      {
        "text": "Không xử lý trực tiếp thuộc tính số liên tục",
        "why": "Cần rời rạc hóa hoặc mở rộng bằng phép thử ngưỡng."
      },
      {
        "text": "Luôn tạo cây sâu",
        "why": "Cây có thể sớm đạt nút thuần."
      },
      {
        "text": "Phải chuẩn hóa về [0,1]",
        "why": "Không có yêu cầu đó ở phép tính gain."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 22
  },
  {
    "id": "5.16",
    "label": "BT 5.16",
    "topic": "cart",
    "prompt": "Bốn mẫu gồm 3 lớp A, 1 lớp B. Gini bằng bao nhiêu?",
    "options": [
      {
        "text": "0,375",
        "why": "1−(3/4)²−(1/4)²=1−10/16=6/16."
      },
      {
        "text": "0,5",
        "why": "Đây là Gini hai lớp cân bằng."
      },
      {
        "text": "0,25",
        "why": "Một trong bốn mẫu thuộc B nên $p_B=0.25$. Gini dùng cả hai lớp: $1-0.75^2-0.25^2=0.375$."
      },
      {
        "text": "0",
        "why": "Nút còn lẫn lớp nên Gini dương."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 22
  },
  {
    "id": "5.17",
    "label": "BT 5.17",
    "topic": "cart",
    "prompt": "Phép chia CART phân loại tốt hơn khi nào?",
    "options": [
      {
        "text": "Gini con có trọng số lớn hơn cha",
        "why": "Không cho mức giảm impurity dương."
      },
      {
        "text": "Gini con có trọng số nhỏ hơn cha",
        "why": "Hai con thuần hơn xét trung bình theo kích thước."
      },
      {
        "text": "Hai con có số mẫu bằng nhau",
        "why": "Chia cân bằng chưa chắc tách được nhãn."
      },
      {
        "text": "Cả hai con có Gini 0,5",
        "why": "Hai lớp khi đó còn hỗn tạp tối đa."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 22
  },
  {
    "id": "5.18",
    "label": "BT 5.18",
    "topic": "cart",
    "prompt": "Với thuộc tính hạng mục {X,Y,Z}, CART xử lý thế nào?",
    "options": [
      {
        "text": "Luôn tạo ba nhánh",
        "why": "CART thử các cách chia tập giá trị thành hai nhóm. Ba giá trị phân loại vẫn có thể chia một giá trị sang trái và hai sang phải."
      },
      {
        "text": "Chỉ chọn một giá trị cố định và so bằng",
        "why": "Cần tìm phép chia tốt nhất trong các ứng viên."
      },
      {
        "text": "Duyệt cách gộp thành hai nhóm",
        "why": "So {X} với {Y,Z} và các phân hoạch khác theo tiêu chí impurity."
      },
      {
        "text": "Bỏ thuộc tính vì không phải số",
        "why": "Thuộc tính hạng mục có thể dùng phép chia theo tập giá trị."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 22
  },
  {
    "id": "5.19",
    "label": "BT 5.19",
    "topic": "phuong-sai",
    "prompt": "Lá cây hồi quy bình phương dự đoán bằng gì?",
    "options": [
      {
        "text": "Giá trị xuất hiện nhiều nhất",
        "why": "Mode tối ưu tỷ lệ đoán đúng khi phân lớp. Với hồi quy squared loss, lấy đạo hàm tổng bình phương theo hằng số lá cho ra trung bình."
      },
      {
        "text": "Trung vị",
        "why": "Tối ưu mất mát tuyệt đối."
      },
      {
        "text": "Trung bình các giá trị mục tiêu trong nút",
        "why": "Tổng phần dư quanh trung bình bằng 0, đúng điều kiện cực tiểu SSE."
      },
      {
        "text": "Giá trị lớn nhất",
        "why": "Đây chỉ là một cực trị."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 22
  },
  {
    "id": "5.20",
    "label": "BT 5.20",
    "topic": "phuong-sai",
    "prompt": "Với cùng nút cha, khi nào mức giảm phương sai lớn nhất?",
    "options": [
      {
        "text": "Phương sai hai con đều lớn",
        "why": "Còn nhiều biến động trong từng vùng."
      },
      {
        "text": "Phương sai hai con đều nhỏ",
        "why": "Chọn tổng có trọng số nhỏ nhất. Hai con đều bằng 0 cho mức giảm bằng toàn bộ phương sai cha."
      },
      {
        "text": "Phương sai trọng số của con lớn hơn cha",
        "why": "Nếu phương sai có trọng số của con lớn hơn cha, lấy cha trừ con sẽ cho số âm, trái với mục tiêu giảm sai số nội nút."
      },
      {
        "text": "Một con bằng 0, con kia bằng phương sai cha",
        "why": "Vẫn còn sai số ở con thứ hai."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 23
  }
];
