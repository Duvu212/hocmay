COURSE[4].quiz = [
  {
    "id": "5.1",
    "label": "BT 5.1",
    "topic": "entropy",
    "prompt": "Hai lớp có tỷ lệ 70% và 30%. Entropy theo bit bằng bao nhiêu?",
    "options": [
      {
        "text": "0",
        "why": "0 bit nghĩa là biết chắc nhãn. Ở đây vẫn có 30% mẫu thuộc lớp thứ hai."
      },
      {
        "text": "1",
        "why": "1 bit là cực đại cho hai lớp khi tỷ lệ là 50/50. Tỷ lệ 70/30 giúp đoán nhãn dễ hơn."
      },
      {
        "text": "Xấp xỉ 0,88 bit",
        "why": "Đổi phần trăm thành 0,7 và 0,3. Ta có −0,7 log₂(0,7) ≈ 0,3602 và −0,3 log₂(0,3) ≈ 0,5211. Tổng 0,8813 bit làm tròn đến hai chữ số là 0,88 bit."
      },
      {
        "text": "Xấp xỉ 0,5 bit",
        "why": "Riêng phần đóng góp của lớp 30% đã hơn 0,5 bit. Còn phải cộng phần của lớp 70% nên tổng không thể gần 0,5."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 20,
    "guide": "Entropy đo mức khó đoán nhãn. Đơn vị bit yêu cầu log cơ số 2. Với mỗi lớp có tỷ lệ p, tính −p log₂ p rồi cộng các phần lại."
  },
  {
    "id": "5.2",
    "label": "BT 5.2",
    "topic": "gain",
    "prompt": "Phát biểu nào SAI về Information Gain?",
    "options": [
      {
        "text": "Gain càng lớn, thuộc tính càng có ích trong việc phân lớp",
        "why": "Phát biểu A đúng trong phạm vi nút đang xét. Gain lớn hơn nghĩa là biết thuộc tính giúp giảm bất định về nhãn nhiều hơn trên tập học. Vì đề hỏi ý sai nên loại A."
      },
      {
        "text": "Gain bằng entropy sau chia trừ entropy trước chia",
        "why": "B là phát biểu sai nên chọn B theo đề. Phải lấy entropy trước chia trừ entropy trung bình sau chia. Với các số đã làm tròn của bảng thời tiết dùng log tự nhiên, ta được 0,6518 − 0,4807 = 0,1711 nat. B đảo thứ tự nên cho số âm."
      },
      {
        "text": "ID3 chọn thuộc tính có gain nhỏ nhất",
        "why": "C cũng sai nên chọn riêng C vẫn được điểm. ID3 chọn gain lớn nhất. Nếu chọn nhỏ nhất, một thuộc tính không giúp gì với gain bằng 0 có thể thắng cả thuộc tính giúp tách lớp."
      },
      {
        "text": "Gain có thể bằng 0 nếu phân nhánh không làm giảm entropy",
        "why": "D đúng nên không chọn. Nếu các nhánh đều giữ nguyên tỷ lệ lớp của nút cha, entropy trung bình sau chia bằng trước chia. Hiệu của chúng bằng 0."
      }
    ],
    "key": "B",
    "accept": "BC",
    "page": 20,
    "note": "Bảng đáp án in ghi B. Cũng chấp nhận C vì cả hai đều là phát biểu sai.",
    "guide": "Đề yêu cầu chọn **phát biểu sai**. Gain là phần giảm của entropy, tức độ bất định về nhãn, khi biết cách mẫu được chia vào các nhánh. ID3 muốn mức giảm này lớn nhất."
  },
  {
    "id": "5.3",
    "label": "BT 5.3",
    "topic": "cart",
    "prompt": "Khi nào Gini tại một nút khác rỗng bằng 0?",
    "options": [
      {
        "text": "Tất cả mẫu cùng lớp",
        "why": "Khi tất cả cùng lớp, tỷ lệ lớp ấy là 1. Lấy 1 trừ tổng bình phương các tỷ lệ, ta được 1 − 1² = 0."
      },
      {
        "text": "Các lớp phân bố đều",
        "why": "Phân bố đều giữa nhiều lớp làm nhãn lẫn nhau nhiều nhất. Ví dụ minh họa, hai lớp chia đều cho Gini = 1 − 2 × 0,5² = 0,5."
      },
      {
        "text": "Số mẫu bằng số lớp",
        "why": "Ví dụ minh họa, hai mẫu thuộc hai lớp khác nhau có số mẫu bằng số lớp nhưng vẫn có thể rút trúng hai nhãn khác nhau."
      },
      {
        "text": "Tập rỗng",
        "why": "Nút rỗng không có tổng số mẫu dương để tính tỷ lệ lớp. Đề chỉ xét nút có mẫu."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 20,
    "guide": "Gini là xác suất hai lần rút độc lập theo tỷ lệ lớp trong nút cho hai nhãn khác nhau. Hỏi khi nào chuyện đó không thể xảy ra."
  },
  {
    "id": "5.4",
    "label": "BT 5.4",
    "topic": "dung-cay",
    "prompt": "Vì sao cây thường cần cắt tỉa?",
    "options": [
      {
        "text": "Tăng tốc huấn luyện",
        "why": "Dừng chia sớm có thể tiết kiệm thời gian, nhưng hậu cắt tỉa còn phải xây cây rồi mới xét bỏ nhánh. Tốc độ không giải thích được cả hai cách."
      },
      {
        "text": "Giảm độ sâu, tránh quá khớp và cải thiện tổng quát hóa",
        "why": "Bỏ nhánh bám nhiễu giúp cây bớt phức tạp và có thể dự đoán tốt hơn trên mẫu chưa thấy. Đó là cải thiện khả năng tổng quát hóa."
      },
      {
        "text": "Tăng số nút lá",
        "why": "Thay một cây con bằng một lá sẽ giảm số lá ở phần đó. Muốn tăng số lá phải chia thêm."
      },
      {
        "text": "Giảm số thuộc tính",
        "why": "Một thuộc tính ở nhánh bị bỏ vẫn có thể xuất hiện ở nhánh khác. Cây được tỉa mà số thuộc tính dùng có thể giữ nguyên."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 20,
    "guide": "Cắt tỉa là bỏ những nhánh ít giúp dự đoán mẫu mới. Hãy xét trường hợp cây tạo cả một nhánh chỉ để khớp một ngoại lệ."
  },
  {
    "id": "5.5",
    "label": "BT 5.5",
    "topic": "phuong-sai",
    "prompt": "Cây hồi quy dùng lỗi bình phương dự đoán gì ở lá?",
    "options": [
      {
        "text": "Mode của mục tiêu",
        "why": "Mode là giá trị xuất hiện nhiều nhất. Hai đích 1 và 3 không có giá trị nào xuất hiện nhiều hơn, nhưng vẫn có một dự đoán tối ưu duy nhất."
      },
      {
        "text": "Trung vị",
        "why": "Trung vị tối thiểu hóa tổng sai lệch tuyệt đối. Nó có thể trùng trung bình ở một số bộ số, nên cần nhìn loại lỗi trước."
      },
      {
        "text": "Trung bình cộng của mục tiêu",
        "why": "Đạo hàm theo a là 2na − 2Σyᵢ với n là số mẫu trong lá. Cho đạo hàm bằng 0 được a = Σyᵢ/n. Với 1 và 3, dự đoán là 2."
      },
      {
        "text": "Giá trị lớn nhất",
        "why": "Nếu lấy số lớn nhất 3 cho lá có đích 1 và 3, tổng lỗi là 4 + 0 = 4. Dự đoán 2 chỉ chịu 1 + 1 = 2."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 20,
    "guide": "Mọi mẫu tới cùng một lá đều nhận một số a. Với lỗi bình phương, phải tìm a làm tổng các (yᵢ − a)² nhỏ nhất."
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
        "why": "Cách xử lý ô trống tùy thuật toán và phần mềm. Ví dụ minh họa, khi thiếu thu nhập, một số cây có thể hỏi về nghề nghiệp thay thế. Điều kiện là lúc học, câu hỏi về nghề nghiệp đã chia các mẫu gần giống cách chia theo thu nhập. Cây vẫn rẽ nhánh dù ô thu nhập còn trống. Điền một mức thu nhập trước khi học là cách xử lý khác."
      },
      {
        "text": "Ngoại suy kém ngoài phạm vi huấn luyện",
        "why": "Lá là điểm cuối khi cây đã hỏi xong. Với sai số bình phương, cây hồi quy trả về trung bình các giá trị đích của mẫu huấn luyện trong lá. Dù x đi xa đến đâu, nếu vẫn đến lá ấy thì dự đoán vẫn như cũ. Vì thế cây khó kéo dài xu hướng tăng, dù một dự đoán ngoài khoảng học vẫn có thể đúng."
      },
      {
        "text": "Không thể hồi quy",
        "why": "CART có cây phân loại để dự đoán nhãn và cây hồi quy để dự đoán số. Ngay trong ví dụ hai nhánh ở phương án C, cây trả về số 10. Vậy điểm yếu nằm ở cách dự đoán ngoài khoảng đã học, dù cây vẫn làm được hồi quy."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 20,
    "guide": "Cây vẫn dự đoán được một con số. **Ngoại suy** là dự đoán khi đầu vào nằm ngoài khoảng đã học. Lúc đó, cây khó dự đoán tiếp xu hướng tăng hay giảm đã thấy trong dữ liệu.",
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
        "why": "Trong bảng thời tiết, thuộc tính outlook có ba mức sunny, overcast, rainy nên một nút có thể sinh ba nhánh."
      },
      {
        "text": "Dùng Gini",
        "why": "Gini là tiêu chí thường dùng cho CART phân loại. ID3 so mức giảm entropy."
      },
      {
        "text": "Trực tiếp xử lý số liên tục không cần rời rạc",
        "why": "Một biến liên tục có thể có rất nhiều giá trị riêng. Cần chia thành các khoảng trước hoặc bổ sung cơ chế tìm ngưỡng cho ID3 gốc."
      },
      {
        "text": "Chọn thuộc tính có gain lớn nhất",
        "why": "Tính entropy cha trừ trung bình entropy con theo tỷ lệ mẫu từng nhánh. Hiệu càng lớn, nhãn ở các nhánh càng dễ đoán, nên ID3 chọn gain lớn nhất."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 21,
    "guide": "ID3 gốc thử từng thuộc tính rời rạc và xem thuộc tính nào làm giảm nhiều nhất độ bất định của nhãn."
  },
  {
    "id": "5.8",
    "label": "BT 5.8",
    "topic": "gain",
    "prompt": "Nhược điểm của ID3 là gì?",
    "options": [
      {
        "text": "Không tạo được cây đa nhánh",
        "why": "ID3 tạo một nhánh cho từng giá trị rời rạc. Khả năng tạo nhiều nhánh chính là điều dẫn tới vấn đề ở đây."
      },
      {
        "text": "Thiên về thuộc tính có nhiều giá trị",
        "why": "Mỗi nhánh một mẫu có entropy 0 nên gain bằng toàn bộ entropy cha. Thuộc tính nhiều giá trị có thể được ưu tiên chỉ vì chia tập học quá vụn."
      },
      {
        "text": "Yêu cầu chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa số về cùng thang không giải quyết được chuyện mỗi mã ứng với một người. ID3 xét các nhóm giá trị và tỷ lệ nhãn."
      },
      {
        "text": "Chỉ dùng cho hồi quy",
        "why": "ID3 gốc xây cây phân loại. Việc dự đoán một giá trị số ở lá thuộc bài toán cây hồi quy."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 21,
    "guide": "Ví dụ minh họa, thử dùng mã khách hàng làm thuộc tính. Nếu mỗi mã chỉ có một mẫu, từng nhánh sẽ thuần, tức chỉ có một lớp, dù mã gần như vô ích cho khách mới."
  },
  {
    "id": "5.9",
    "label": "BT 5.9",
    "topic": "cart",
    "prompt": "Phát biểu nào SAI về CART?",
    "options": [
      {
        "text": "CART tạo cây nhị phân",
        "why": "A mô tả đúng cấu trúc nhị phân. Mỗi câu hỏi chia mẫu vào hai phía, nên loại A khi tìm ý sai."
      },
      {
        "text": "CART dùng Gini cho phân lớp",
        "why": "B đúng với CART phân loại trong bài học. Gini đo độ lẫn nhãn ở nút, giúp so các phép chia. Vì thế không chọn B."
      },
      {
        "text": "CART không dùng được cho hồi quy",
        "why": "C sai nên chọn C. Khi đích là số, CART có thể chia để giảm phương sai rồi trả trung bình đích tại lá nếu dùng lỗi bình phương."
      },
      {
        "text": "CART duyệt các điểm cắt của thuộc tính số đã sắp xếp",
        "why": "D đúng nên loại. Sắp các giá trị số cho phép thử ngưỡng giữa hai giá trị phân biệt liên tiếp, nơi nhóm trái và phải thay đổi."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 21,
    "guide": "Đề tìm phát biểu **sai**. CART có cả cây phân loại và cây hồi quy. Hai loại cùng chia thành hai nhánh nhưng đánh giá phép chia theo mục tiêu khác nhau."
  },
  {
    "id": "5.10",
    "label": "BT 5.10",
    "topic": "phuong-sai",
    "prompt": "CART hồi quy chọn phép chia theo tiêu chí nào khi dùng lỗi bình phương?",
    "options": [
      {
        "text": "Information Gain",
        "why": "Information Gain trong ID3 đo mức giảm entropy của nhãn lớp. Ở đây khoảng cách số học giữa các đích mới quyết định lỗi."
      },
      {
        "text": "Gini",
        "why": "Gini dựa vào tỷ lệ các lớp. Nếu chỉ đếm tần suất, hai đích 1 và 3 khác nhau chẳng kém 1 và 11 dù sai số bình phương rất khác."
      },
      {
        "text": "Reduction in Variance",
        "why": "Reduction in Variance là phương sai cha trừ trung bình phương sai con có trọng số theo số mẫu. Với (1, 3) và (9, 11), phương sai từ 17 xuống (2 × 1 + 2 × 1)/4 = 1. Mức giảm là 16."
      },
      {
        "text": "Entropy của biến mục tiêu",
        "why": "Chỉ tính entropy đích ở nút cha cho cùng một số ở mọi phép chia. Cần tính cả lỗi còn lại trong hai nhóm mới."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 21,
    "guide": "Ở cây hồi quy, quan tâm các giá trị y trong cùng lá cách xa trung bình lá bao nhiêu. Hãy so độ phân tán trước và sau chia."
  },
  {
    "id": "5.11",
    "label": "BT 5.11",
    "topic": "entropy",
    "prompt": "Entropy của tập chỉ chứa một lớp là bao nhiêu?",
    "options": [
      {
        "text": "1 bit",
        "why": "Một bit ứng với hai khả năng ngang nhau. Một lớp duy nhất không tạo ra hai khả năng."
      },
      {
        "text": "0",
        "why": "Lớp duy nhất có xác suất 1. Entropy là −1 × log₂(1) = 0 bit vì 2⁰ = 1."
      },
      {
        "text": "0,5 bit",
        "why": "0,5 bit vẫn biểu thị còn phân vân về nhãn. Đổi số mẫu mà vẫn giữ một lớp duy nhất sẽ không tạo bất định."
      },
      {
        "text": "Không xác định",
        "why": "Xác suất của lớp có mặt tính được bình thường. Các lớp vắng mặt đóng góp 0 theo quy ước giới hạn của p log p khi p về 0."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 21,
    "guide": "Khi mọi mẫu cùng nhãn, ta đã biết chắc nhãn trước khi rút mẫu. Entropy đo phần bất định còn lại."
  },
  {
    "id": "5.12",
    "label": "BT 5.12",
    "topic": "dung-cay",
    "prompt": "ID3 dừng phân nhánh khi nào?",
    "options": [
      {
        "text": "Nút thuần hoặc hết thuộc tính để chia",
        "why": "Nút thuần chỉ có một lớp nên trả ngay lớp đó. Nếu hết thuộc tính mà vẫn lẫn nhãn, có thể dừng và trả nhãn đa số của nút."
      },
      {
        "text": "Luôn dừng ở độ sâu 3",
        "why": "Độ sâu 3 là giới hạn người dùng có thể đặt. Có nút đã thuần sau một lần chia, cũng có bài cần hơn ba lần."
      },
      {
        "text": "Mọi gain đều dương",
        "why": "Gain dương nghĩa là vẫn có thể giảm độ bất định. Đây là lý do để xét chia tiếp khi còn được phép."
      },
      {
        "text": "Tập dữ liệu dưới 100 mẫu",
        "why": "Mốc 100 mẫu không phải điều kiện của ID3. Bảng thời tiết chỉ có 14 mẫu vẫn dựng được cây."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 21,
    "guide": "Tại mỗi nút, hỏi còn cần tách các nhãn lẫn nhau không và còn thuộc tính nào để hỏi nữa không."
  },
  {
    "id": "5.13",
    "label": "BT 5.13",
    "topic": "gain",
    "prompt": "Công thức Gain(S,A) thể hiện điều gì?",
    "options": [
      {
        "text": "Tổng entropy các con",
        "why": "Cộng thẳng entropy con coi nhánh ít mẫu ngang nhánh nhiều mẫu và còn thiếu phép trừ từ entropy cha."
      },
      {
        "text": "Mức giảm entropy trung bình khi chia theo A",
        "why": "Nhân entropy mỗi nhánh với tỷ lệ mẫu đi vào nhánh rồi cộng. Lấy entropy cha trừ kết quả ấy sẽ được mức giảm trung bình do A."
      },
      {
        "text": "Entropy của thuộc tính A",
        "why": "Entropy của A chỉ xét tần suất các giá trị A. Một thuộc tính có nhiều giá trị vẫn có thể chẳng giúp gì nếu tỷ lệ nhãn ở mọi nhánh giống nhau."
      },
      {
        "text": "Tỷ lệ mẫu đúng",
        "why": "Tỷ lệ đúng cần so nhãn dự đoán với nhãn thật. Gain tính từ phân bố nhãn trước và sau chia, chưa cần dự đoán từng mẫu."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 21,
    "guide": "Hãy đọc Gain(S,A) như lượng thông tin có thêm về nhãn khi biết giá trị của thuộc tính A."
  },
  {
    "id": "5.14",
    "label": "BT 5.14",
    "topic": "entropy",
    "prompt": "Tập gồm 6 “Có” và 4 “Không”. Entropy gần giá trị nào?",
    "options": [
      {
        "text": "1 bit",
        "why": "1 bit đúng khi chia đều 5 và 5. Hai nhóm ở đây gần cân bằng nên kết quả chỉ gần 1, cần tính trước khi làm tròn."
      },
      {
        "text": "0,97 bit",
        "why": "Entropy bằng −0,6 log₂(0,6) − 0,4 log₂(0,4) ≈ 0,4422 + 0,5288 = 0,9710 bit. Làm tròn đến hàng phần trăm được 0,97 bit."
      },
      {
        "text": "0,88 bit",
        "why": "0,88 bit gần với kết quả của 7 và 3 mẫu ở BT 5.1. Tỷ lệ 6/4 cân bằng hơn nên độ bất định phải cao hơn."
      },
      {
        "text": "0,5 bit",
        "why": "Riêng nhóm 4 mẫu đã đóng góp khoảng 0,529 bit. Còn nhóm 6 mẫu đóng góp thêm hơn 0,44 bit."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 22,
    "guide": "Tổng cộng 10 mẫu nên hai tỷ lệ là 6/10 = 0,6 và 4/10 = 0,4. Đơn vị bit yêu cầu dùng log₂."
  },
  {
    "id": "5.15",
    "label": "BT 5.15",
    "topic": "gain",
    "prompt": "Hạn chế nào của ID3 gốc ảnh hưởng tới dữ liệu thực tế?",
    "options": [
      {
        "text": "Chỉ xây cây nhị phân",
        "why": "Với ba giá trị thời tiết, ID3 có thể tạo ba nhánh. Giới hạn hai nhánh thuộc về CART chuẩn."
      },
      {
        "text": "Không xử lý trực tiếp thuộc tính số liên tục",
        "why": "ID3 gốc thiếu bước tự tìm ngưỡng trên trục số. Có thể rời rạc hóa, tức chia chiều cao thành vài khoảng rồi dùng tên khoảng như các nhóm."
      },
      {
        "text": "Luôn tạo cây sâu",
        "why": "Nếu thuộc tính đầu tiên đã tách hoàn toàn các lớp, cây chỉ cần một lần chia. Vì vậy chữ “luôn” quá mạnh."
      },
      {
        "text": "Phải chuẩn hóa về [0,1]",
        "why": "Đổi thang về [0, 1] vẫn giữ các giá trị phân biệt. Chuẩn hóa không biến chúng thành vài khoảng rời rạc."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 22,
    "guide": "ID3 gốc tạo nhánh theo từng giá trị rời rạc. Hãy hình dung điều gì xảy ra khi gần như mỗi người có một chiều cao đo khác nhau."
  },
  {
    "id": "5.16",
    "label": "BT 5.16",
    "topic": "cart",
    "prompt": "Bốn mẫu gồm 3 lớp A, 1 lớp B. Gini bằng bao nhiêu?",
    "options": [
      {
        "text": "0,375",
        "why": "Gini = 1 − (3/4)² − (1/4)² = 1 − 9/16 − 1/16 = 6/16 = 0,375. Đây là xác suất hai lần rút độc lập cho nhãn khác nhau."
      },
      {
        "text": "0,5",
        "why": "0,5 là mức cao nhất với hai lớp, đạt ở tỷ lệ 2/4 và 2/4. Nút này lệch về A."
      },
      {
        "text": "0,25",
        "why": "0,25 là tỷ lệ lớp B và cũng là tỷ lệ sai nếu luôn đoán A. Gini tính cả hai thứ tự rút A rồi B và B rồi A."
      },
      {
        "text": "0",
        "why": "Gini chỉ bằng 0 ở nút thuần. Một mẫu B vẫn khiến nhãn có thể khác nhau."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 22,
    "guide": "Có 3 mẫu thuộc lớp A và 1 mẫu thuộc lớp B. Chỉ số Gini đo độ lẫn nhãn bằng 1 trừ tổng bình phương các tỷ lệ lớp. Mẫu số của mỗi tỷ lệ là 4."
  },
  {
    "id": "5.17",
    "label": "BT 5.17",
    "topic": "cart",
    "prompt": "Phép chia CART phân loại tốt hơn khi nào?",
    "options": [
      {
        "text": "Gini con có trọng số lớn hơn cha",
        "why": "Nếu trung bình sau chia lớn hơn thì độ lẫn tăng. Với phép chia đúng cùng tập mẫu, gặp kết quả này nên kiểm tra lại trọng số."
      },
      {
        "text": "Gini con có trọng số nhỏ hơn cha",
        "why": "Trong ví dụ 3A, 1B, Gini cha là 0,375. Chia ra 2A và 1A, 1B cho (2 × 0 + 2 × 0,5)/4 = 0,25. Mức giảm 0,125 cho thấy phép chia có ích."
      },
      {
        "text": "Hai con có số mẫu bằng nhau",
        "why": "Ví dụ minh họa, chia 2A, 2B thành hai nhóm đều 1A, 1B thì cân số lượng nhưng tỷ lệ lớp không đổi. Gini không giảm."
      },
      {
        "text": "Cả hai con có Gini 0,5",
        "why": "Với hai lớp, 0,5 ở cả hai con nghĩa là cả hai vẫn lẫn tối đa. Với nhiều lớp cũng phải so trung bình ấy với cha mới kết luận được."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 22,
    "guide": "Gini càng nhỏ thì nhãn càng ít lẫn. So nút cha với trung bình Gini của hai con, trong đó mỗi con có trọng số bằng tỷ lệ mẫu của nó."
  },
  {
    "id": "5.18",
    "label": "BT 5.18",
    "topic": "cart",
    "prompt": "Với thuộc tính hạng mục {X,Y,Z}, CART xử lý thế nào?",
    "options": [
      {
        "text": "Luôn tạo ba nhánh",
        "why": "Mỗi mức X, Y, Z một nhánh sẽ tạo ba nhánh như ID3, trái với cấu trúc nhị phân của CART."
      },
      {
        "text": "Chỉ chọn một giá trị cố định và so bằng",
        "why": "Cố định sẵn một mức như X có thể bỏ lỡ phép tách tốt hơn ở Y hoặc Z. Cần so các ứng viên."
      },
      {
        "text": "Duyệt cách gộp thành hai nhóm",
        "why": "Ba cách khác nhau là X đối với {Y,Z}, Y đối với {X,Z}, Z đối với {X,Y}. Đảo trái phải vẫn là cùng phép chia. So độ lẫn nhãn sau chia để chọn."
      },
      {
        "text": "Bỏ thuộc tính vì không phải số",
        "why": "Có thể hỏi “thuộc nhóm nào” mà không cần thứ tự số. Một số phần mềm đòi mã hóa đầu vào, nhưng điều đó không buộc bỏ biến."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 22,
    "guide": "CART đặt một câu hỏi có hai kết quả. Với dữ liệu hạng mục, câu hỏi là giá trị có thuộc một nhóm đã chọn không."
  },
  {
    "id": "5.19",
    "label": "BT 5.19",
    "topic": "phuong-sai",
    "prompt": "Lá cây hồi quy bình phương dự đoán bằng gì?",
    "options": [
      {
        "text": "Giá trị xuất hiện nhiều nhất",
        "why": "Giá trị xuất hiện nhiều nhất bỏ qua độ xa của các đích khác. Đoán 1 cho tổng bình phương lỗi 36."
      },
      {
        "text": "Trung vị",
        "why": "Trung vị của 1, 1, 7 cũng là 1. Nó phù hợp với lỗi tuyệt đối, còn lỗi bình phương phạt mạnh điểm 7 ở xa."
      },
      {
        "text": "Trung bình các giá trị mục tiêu trong nút",
        "why": "Trung bình của ba đích trong ví dụ minh họa là (1 + 1 + 7)/3 = 3. Tổng lỗi 4 + 4 + 16 = 24, nhỏ hơn khi đoán 1. Quy tắc chung là tổng đích chia số mẫu trong lá."
      },
      {
        "text": "Giá trị lớn nhất",
        "why": "Dự đoán 7 cho cả ba mẫu trong ví dụ sẽ chịu hai lỗi bình phương 36, tổng 72. Giá trị lớn nhất kéo dự đoán quá xa hai mẫu còn lại."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 22,
    "guide": "Chỉ dùng các đích y của mẫu học đi tới lá đang xét. Cây cần một số đại diện duy nhất làm tổng bình phương sai lệch nhỏ nhất. Ví dụ minh họa, xét một lá có các đích 1, 1, 7."
  },
  {
    "id": "5.20",
    "label": "BT 5.20",
    "topic": "phuong-sai",
    "prompt": "Với cùng nút cha, khi nào mức giảm phương sai lớn nhất?",
    "options": [
      {
        "text": "Phương sai hai con đều lớn",
        "why": "Nếu cả hai con vẫn phân tán mạnh thì lấy trung bình theo số mẫu vẫn còn nhiều sai số trong lá."
      },
      {
        "text": "Phương sai hai con đều nhỏ",
        "why": "B mô tả đúng hướng. Các giá trị đích trong từng nhóm càng gần nhau càng tốt. Với 1, 3, 9, 11, phương sai cha là 17. Chia thành (1, 3) và (9, 11) cho hai phương sai cùng bằng 1. Mức giảm là 17 − (2 × 1 + 2 × 1)/4 = 16. Muốn biết đây có phải mức cao nhất, hãy so với mọi phép chia được phép."
      },
      {
        "text": "Phương sai trọng số của con lớn hơn cha",
        "why": "Lấy phương sai cha trừ một số lớn hơn sẽ ra số âm. Khi dùng đúng trọng số và mẫu số là cỡ mỗi nhóm, phép chia không làm tăng phương sai trong nhóm tính trung bình."
      },
      {
        "text": "Một con bằng 0, con kia bằng phương sai cha",
        "why": "Nếu một con có phương sai 0, con kia bằng cha và chiếm phần lớn số mẫu, trung bình sau chia vẫn gần bằng cha. Chỉ một con thuần chưa bảo đảm mức giảm lớn nhất."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 23,
    "guide": "Cố định nút cha thì muốn mức giảm lớn nhất, phải làm **trung bình phương sai con có trọng số** nhỏ nhất. Trọng số mỗi nhánh là số mẫu của nhánh chia cho tổng số mẫu ở nút cha."
  }
];
