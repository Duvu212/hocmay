COURSE[3].quiz = [
  {
    "id": "1.7",
    "label": "BT 1.7",
    "topic": "gd",
    "prompt": "Trong cập nhật w ← w − η∇L(w), η là gì?",
    "options": [
      {
        "text": "Gradient",
        "why": "Gradient là dãy đạo hàm của hàm mất mát theo từng tham số. Trong công thức nó được nhân với η."
      },
      {
        "text": "Số vòng lặp",
        "why": "Số vòng lặp đếm ta đã cập nhật bao nhiêu lần. Một giá trị η có thể dùng suốt nhiều vòng."
      },
      {
        "text": "Tốc độ học",
        "why": "η là tốc độ học. Trong ví dụ độ dốc 5, chọn η = 0,1 thì bước dịch là −0,1 × 5 = −0,5."
      },
      {
        "text": "Giá trị loss",
        "why": "Loss L(w) đo mức sai hiện tại. Hai vị trí cao bằng nhau trên hai sườn dốc có thể phải đi ngược chiều nhau."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 4,
    "note": "Bản in thiếu ký hiệu gradient trong công thức. Phép cập nhật đúng dùng đạo hàm của hàm mất mát.",
    "guide": "Đọc tích η∇L theo hai phần. Gradient ∇L cho biết độ dốc, còn η điều chỉnh mức dịch chuyển theo độ dốc đó."
  },
  {
    "id": "1.18",
    "label": "BT 1.18",
    "topic": "gd",
    "prompt": "Tốc độ học quá lớn thường gây điều gì?",
    "options": [
      {
        "text": "Loss giảm đều",
        "why": "Muốn lỗi giảm đều cần kiểm soát bước theo độ cong của hàm. Tăng η tùy ý có thể làm lỗi tăng ngay lượt đầu."
      },
      {
        "text": "Loss dao động mạnh hoặc phân kỳ",
        "why": "Ví dụ minh họa, với L(w) = w² và η = 1,2, ta có w mới = w − 2,4w = −1,4w. Từ 1 đến −1,4 rồi 1,96, tham số đổi dấu và ngày càng xa 0. Đây là phân kỳ."
      },
      {
        "text": "Tự điều chỉnh η",
        "why": "Công thức dùng η cố định không có bước tự giảm η. Muốn thay đổi phải đặt lịch hoặc dùng phương pháp điều chỉnh."
      },
      {
        "text": "Chuyển sang underfitting",
        "why": "Thiếu khớp là chưa nắm được quy luật dữ liệu. Bước quá lớn có thể làm việc tìm nghiệm thất bại kể cả khi mô hình đủ khả năng biểu diễn."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 5,
    "guide": "Bước đi có độ dài bằng tốc độ học nhân độ lớn gradient. Bước quá dài có thể đưa ta qua đáy và lên cao hơn ở phía đối diện."
  },
  {
    "id": "3.1",
    "label": "BT 3.1",
    "topic": "gd",
    "prompt": "Gradient Descent chủ yếu dùng để làm gì?",
    "options": [
      {
        "text": "Giảm chiều",
        "why": "Giảm chiều nén số tọa độ của mỗi mẫu. Hạ gradient có thể giữ nguyên tất cả các tọa độ đó."
      },
      {
        "text": "Tối ưu hàm mục tiêu bằng cách tìm cực tiểu",
        "why": "Gradient chỉ hướng tăng nhanh nhất tại chỗ. Đi ngược lại với bước vừa đủ sẽ giảm hàm khi gradient khác 0. Với hàm không lồi, chưa chắc tìm được đáy thấp nhất."
      },
      {
        "text": "Phân cụm",
        "why": "Phân cụm cần quy tắc gán nhóm. Một bước điều chỉnh tham số theo độ dốc tự nó chưa tạo ra nhóm."
      },
      {
        "text": "Trực quan hóa",
        "why": "Vẽ đồ thị giúp quan sát đường đi của tham số. Thuật toán vẫn tính được bước tiếp theo khi không vẽ."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 10,
    "guide": "Gradient Descent là cách tìm tham số bằng những bước đi xuống trên hàm mục tiêu."
  },
  {
    "id": "3.2",
    "label": "BT 3.2",
    "topic": "gd",
    "prompt": "η điều khiển gì trong Gradient Descent?",
    "options": [
      {
        "text": "Số mẫu",
        "why": "Số mẫu do dữ liệu và cách chọn lô quyết định. Một lô có thể dùng nhiều tốc độ học khác nhau."
      },
      {
        "text": "Số vòng lặp",
        "why": "η có thể ảnh hưởng thời gian hội tụ, nhưng không ấn định số lượt lặp tối đa."
      },
      {
        "text": "Kích thước bước cập nhật",
        "why": "Ta dịch w một lượng −η∇L. Ví dụ minh họa, cùng độ dốc 4, η bằng 0,1 và 0,2 cho hai bước −0,4 và −0,8."
      },
      {
        "text": "Độ chính xác",
        "why": "Độ chính xác phải tính từ dự đoán so với nhãn. Đặt η = 0,9 không bảo đảm đúng 90%."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 10,
    "guide": "Giữ nguyên gradient rồi tăng η gấp đôi. Độ dài bước cập nhật cũng tăng gấp đôi."
  },
  {
    "id": "3.3",
    "label": "BT 3.3",
    "topic": "gd",
    "prompt": "Công thức cập nhật tham số của Gradient Descent?",
    "options": [
      {
        "text": "w ← w + η∇L",
        "why": "Dấu cộng đưa ta theo hướng tăng của L khi gradient khác 0 và bước đủ nhỏ."
      },
      {
        "text": "w ← η∇L",
        "why": "Gán thẳng η∇L làm mất vị trí xuất phát. Nếu gradient bằng 0, phép gán này còn kéo mọi nghiệm về 0."
      },
      {
        "text": "w ← w − η∇L",
        "why": "Lấy w trừ η lần gradient. Ví dụ minh họa, w = 3, η = 0,1, độ dốc 4 thì w mới = 3 − 0,4 = 2,6."
      },
      {
        "text": "w ← ∇L",
        "why": "Đạo hàm cho biết hàm thay đổi ra sao tại w. Dùng luôn đạo hàm làm vị trí mới bỏ mất cả w lẫn tốc độ học."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 10,
    "guide": "Muốn đi xuống, xuất phát từ w hiện tại rồi đi ngược gradient với tốc độ học η dương."
  },
  {
    "id": "3.4",
    "label": "BT 3.4",
    "topic": "gd",
    "prompt": "Điều kiện dừng thường dùng là gì?",
    "options": [
      {
        "text": "Gradient xấp xỉ 0",
        "why": "Khi các đạo hàm gần 0, bước cập nhật cũng nhỏ với η cố định. Đây là dấu hiệu gần điểm dừng, chưa chứng minh đó là cực tiểu."
      },
      {
        "text": "Dữ liệu huấn luyện hết",
        "why": "Dùng hết dữ liệu một lượt chỉ kết thúc một epoch. Có thể học lại trên cùng dữ liệu nhiều lượt."
      },
      {
        "text": "Sai số bằng 1",
        "why": "Giá trị lỗi 1 lớn hay nhỏ còn tùy đơn vị đo. Đổi từ mét sang centimét đã làm sai số bình phương đổi thang."
      },
      {
        "text": "Learning rate bằng 0",
        "why": "Đặt tốc độ học bằng 0 làm tham số đứng yên ngay cả trên sườn dốc. Nó không cho biết ta đã gần nghiệm."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 10,
    "guide": "Dấu hiệu dừng thường dùng là độ dài gradient đủ nhỏ so với ngưỡng đã đặt."
  },
  {
    "id": "3.5",
    "label": "BT 3.5",
    "topic": "gd",
    "prompt": "Nếu η dương nhưng quá nhỏ thì sao?",
    "options": [
      {
        "text": "Phân kỳ",
        "why": "Phân kỳ do bước nhảy vượt xa đáy thường gắn với η quá lớn. Giảm η sẽ thu ngắn bước ấy."
      },
      {
        "text": "Hội tụ chậm",
        "why": "Ví dụ minh họa, với L(w) = w², chọn η = 0,001 cho w mới = 0,998w. Mỗi bước chỉ giảm 0,2% độ lớn của w nên cần nhiều lượt."
      },
      {
        "text": "Không cập nhật",
        "why": "Trong số học chính xác, η vẫn dương và gradient khác 0 thì tích của chúng vẫn khác 0."
      },
      {
        "text": "Luôn tìm tối ưu toàn cục",
        "why": "Bước nhỏ không thay đổi hình dạng hàm. Nếu có nhiều đáy, điểm xuất phát vẫn có thể dẫn tới một đáy cục bộ."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 10,
    "guide": "Khi độ dốc giữ nguyên, η dương càng nhỏ thì quãng đường đi mỗi bước càng ngắn."
  },
  {
    "id": "3.6",
    "label": "BT 3.6",
    "topic": "gd",
    "prompt": "Nếu learning rate quá lớn thì sao?",
    "options": [
      {
        "text": "Luôn hội tụ chậm",
        "why": "Chậm chỉ là một khả năng. Nếu sau mỗi bước ta còn xa đáy hơn thì quá trình không hội tụ."
      },
      {
        "text": "Không ảnh hưởng",
        "why": "η nhân trực tiếp với gradient. Tăng η khi độ dốc khác 0 làm vị trí kế tiếp thay đổi."
      },
      {
        "text": "Có thể dao động và bỏ qua điểm tối ưu",
        "why": "Ví dụ minh họa, với f(x) = x² và η = 1, ta có x mới = x − 2x = −x. Từ 1, ta cứ qua lại giữa 1 và −1, bỏ qua đáy 0."
      },
      {
        "text": "Gradient luôn bằng 0",
        "why": "Gradient do hàm và vị trí hiện tại quyết định. Ở x = 1 của hàm x², đạo hàm vẫn là 2 dù chọn η lớn."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 10,
    "guide": "Một bước có thể đúng hướng ban đầu nhưng dài tới mức đi qua điểm cần tìm."
  },
  {
    "id": "3.7",
    "label": "BT 3.7",
    "topic": "batch",
    "prompt": "Batch GD dùng dữ liệu nào cho một cập nhật?",
    "options": [
      {
        "text": "Một mẫu",
        "why": "Cập nhật ngay sau một mẫu là cách của SGD cổ điển. Một lượt qua N mẫu sẽ có N bước."
      },
      {
        "text": "Một mini-batch",
        "why": "Một nhóm nhỏ chỉ đóng góp một phần dữ liệu. Cập nhật sau từng nhóm là mini-batch GD."
      },
      {
        "text": "Toàn bộ tập huấn luyện",
        "why": "Batch GD cộng đóng góp từ tất cả mẫu học, lấy trung bình nếu dùng loss trung bình, rồi cập nhật một lần cho cả lượt."
      },
      {
        "text": "Chỉ dữ liệu test",
        "why": "Nếu dùng test để chỉnh trọng số, mô hình đã học từ dữ liệu dành cho đánh giá cuối."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11,
    "guide": "Phân biệt các biến thể bằng số mẫu được dùng **trước một lần** thay đổi trọng số."
  },
  {
    "id": "3.8",
    "label": "BT 3.8",
    "topic": "batch",
    "prompt": "Với chi phí mỗi mẫu cố định, một cập nhật Batch GD có độ phức tạp nào?",
    "options": [
      {
        "text": "O(1)",
        "why": "O(1) nghĩa là chi phí không đổi khi N tăng. Điều này chỉ hợp với bước dùng số mẫu cố định trong giả thiết đề."
      },
      {
        "text": "O(log N)",
        "why": "O(log N) có thể gặp khi liên tục thu hẹp phạm vi tìm kiếm còn một nửa. Ở đây không được bỏ qua nửa số mẫu."
      },
      {
        "text": "O(N)",
        "why": "Mỗi mẫu tốn c phép tính cố định nên N mẫu tốn cN, cộng dồn cũng tuyến tính. Tăng gấp đôi N làm công việc xấp xỉ gấp đôi, tức O(N)."
      },
      {
        "text": "O(N²)",
        "why": "O(N²) gợi đến việc xét mọi cặp mẫu. Muốn cộng gradient từng mẫu chỉ cần một lượt qua tập."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11,
    "guide": "Gọi N là số mẫu. Một bước Batch GD phải tính đóng góp của từng mẫu trong cả tập."
  },
  {
    "id": "3.9",
    "label": "BT 3.9",
    "topic": "batch",
    "prompt": "SGD cổ điển cập nhật dựa trên gì?",
    "options": [
      {
        "text": "Toàn bộ dữ liệu",
        "why": "Chờ cộng đủ gradient của cả tập rồi mới đi một bước là Batch GD."
      },
      {
        "text": "Một mẫu ngẫu nhiên",
        "why": "Bốc một mẫu ngẫu nhiên hoặc đi lần lượt qua các mẫu đã xáo trộn. Độ dốc của riêng mẫu đó ước lượng độ dốc chung nên đường đi có thể dao động."
      },
      {
        "text": "Một mini-batch nhiều mẫu",
        "why": "Lấy trung bình trên nhiều mẫu cho mỗi bước là mini-batch. Một số thư viện cũng gọi cách này là SGD, nhưng đề hỏi dạng cổ điển."
      },
      {
        "text": "Tập kiểm tra",
        "why": "Mẫu kiểm tra cần nằm ngoài quá trình học. Dùng chúng cho mỗi bước sẽ làm sai lệch kết quả đánh giá."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 11,
    "guide": "Trong SGD cổ điển, mô hình sửa trọng số ngay khi xử lý xong một quan sát."
  },
  {
    "id": "3.10",
    "label": "BT 3.10",
    "topic": "batch",
    "prompt": "Ưu điểm nổi bật của SGD?",
    "options": [
      {
        "text": "Luôn đạt tối ưu toàn cục",
        "why": "Dùng mẫu ngẫu nhiên không bảo đảm tìm được đáy thấp nhất của mọi hàm, nhất là khi có nhiều cực tiểu."
      },
      {
        "text": "Chi phí cập nhật thấp",
        "why": "SGD chỉ cần gradient của một mẫu để đi bước tiếp theo. Với 1.000 mẫu, Batch GD phải xử lý đủ 1.000 mẫu mới đi được bước đầu."
      },
      {
        "text": "Không cần tốc độ học",
        "why": "Vẫn phải nhân gradient của mẫu với tốc độ học. Bước quá lớn vẫn có thể gây dao động."
      },
      {
        "text": "Không phụ thuộc dữ liệu",
        "why": "Đổi mẫu có thể đổi cả hướng đi vì mỗi mẫu có lỗi riêng. Chính điều đó làm đường đi của SGD ít đều hơn."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 11,
    "guide": "Hãy so chi phí để có **một lần cập nhật**, trước khi xét cả quá trình hội tụ."
  },
  {
    "id": "3.11",
    "label": "BT 3.11",
    "topic": "batch",
    "prompt": "Mini-batch GD kết hợp ưu điểm của hai cách nào?",
    "options": [
      {
        "text": "KNN và SVM",
        "why": "KNN dự đoán từ láng giềng, SVM tìm ranh giới có lề lớn. Đây là hai cách xây mô hình, không phải hai cỡ lô."
      },
      {
        "text": "SGD và cây quyết định",
        "why": "Cây quyết định chọn điều kiện chia nhánh. Mini-batch chỉ thay số mẫu tham gia tính một bước gradient."
      },
      {
        "text": "Batch GD và SGD",
        "why": "Giống Batch GD, lấy trung bình nhiều mẫu giúp giảm dao động. Giống SGD, ta có thể cập nhật trước khi đọc hết tập. Với 1.000 mẫu và nhóm 50, ta có 20 cơ hội cập nhật."
      },
      {
        "text": "PCA và K-means",
        "why": "PCA tìm hướng chiếu còn K-means tìm cụm. Hai nhiệm vụ đó không xác định cách chia lô khi học."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11,
    "guide": "Mini-batch lấy một nhóm nhỏ, tính gradient trung bình của nhóm rồi cập nhật ngay."
  },
  {
    "id": "3.12",
    "label": "BT 3.12",
    "topic": "pla",
    "prompt": "Ai đề xuất Perceptron?",
    "options": [
      {
        "text": "Geoffrey Hinton",
        "why": "Geoffrey Hinton gắn với việc phổ biến lan truyền ngược cho mạng nhiều tầng. Perceptron có trước công trình này."
      },
      {
        "text": "Yann LeCun",
        "why": "Yann LeCun nổi tiếng với mạng tích chập dùng trong nhận dạng chữ viết, một hướng phát triển sau Perceptron."
      },
      {
        "text": "Frank Rosenblatt",
        "why": "Frank Rosenblatt đề xuất Perceptron. Điểm dễ nhận ra của thuật toán học này là điều chỉnh trọng số khi phân lớp sai."
      },
      {
        "text": "Andrew Ng",
        "why": "Andrew Ng được biết đến qua các khóa học máy hiện đại. Câu hỏi tìm người đề xuất mô hình phân loại bằng dấu của tổng có trọng số từ thập niên 1950."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 11,
    "guide": "Hãy gắn tên tác giả với mô hình Perceptron ban đầu, bộ phân loại lấy dấu của một tổng có trọng số."
  },
  {
    "id": "3.13",
    "label": "BT 3.13",
    "topic": "pla",
    "prompt": "Perceptron nguyên thủy giải bài toán nào?",
    "options": [
      {
        "text": "Hồi quy tuyến tính",
        "why": "Tổng có trọng số có thể là số thực như ở hồi quy. Nhưng sau khi lấy dấu, ta mất thông tin về độ lớn của tổng."
      },
      {
        "text": "Phân lớp nhị phân",
        "why": "Hai phía của đường phân cách ứng với hai nhãn −1 và +1. Chọn một trong hai là phân lớp nhị phân."
      },
      {
        "text": "Phân cụm",
        "why": "Phân cụm tự tìm nhóm trong dữ liệu chưa gắn nhãn. Perceptron cần nhãn thật để biết khi nào phải sửa trọng số."
      },
      {
        "text": "Giảm chiều",
        "why": "Tính một điểm số từ nhiều biến chưa đủ để gọi là giảm chiều. Đích học là dự đoán đúng lớp."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 11,
    "guide": "Hãy nhìn bước cuối của Perceptron. Mô hình chỉ giữ dấu của điểm số để đưa ra một trong hai nhãn."
  },
  {
    "id": "3.14",
    "label": "BT 3.14",
    "topic": "pla",
    "prompt": "Với bias đã gộp, nhãn của x dựa trên gì?",
    "options": [
      {
        "text": "Khoảng cách Euclid",
        "why": "Khoảng cách Euclid thông thường không âm. Hai điểm ở hai phía biên có thể cách biên bằng nhau nhưng mang nhãn khác nhau."
      },
      {
        "text": "Dấu của wᵀx",
        "why": "Điểm dương cho nhãn +1, điểm âm cho −1. Với w = (−2, 1, 0) và x = (2, 3, 1), điểm −4 + 3 = −1 nên chọn lớp âm. Điểm bằng 0 nằm trên biên và được gán +1 theo quy ước của bài học."
      },
      {
        "text": "Giá trị trung bình",
        "why": "Trung bình các tọa độ coi chúng có vai trò ngang nhau. Điểm của Perceptron còn phụ thuộc cả dấu lẫn độ lớn từng trọng số."
      },
      {
        "text": "Hàm sigmoid",
        "why": "Sigmoid biến điểm thành số trong khoảng (0, 1). Perceptron nguyên thủy chỉ cần xét dấu trực tiếp."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 12,
    "guide": "Khi đã gộp bias bằng tọa độ hằng 1, biên phân lớp là nơi tích vô hướng wᵀx bằng 0."
  },
  {
    "id": "3.15",
    "label": "BT 3.15",
    "topic": "pla",
    "prompt": "Với mẫu dự đoán sai, η=1 và nhãn y∈{−1,+1}, chọn cập nhật PLA.",
    "options": [
      {
        "text": "w ← w − yx",
        "why": "Trừ yx khi y = +1 sẽ làm điểm giảm đi xᵀx, đẩy mẫu dương đang sai xa hơn về phía âm."
      },
      {
        "text": "w ← yxw",
        "why": "Tích yxw không chỉ ra cách cộng một vector hiệu chỉnh cùng kích thước vào w. Hai vector x và w cũng chưa có phép nhân nào được quy định ở đây."
      },
      {
        "text": "w ← w + yw",
        "why": "Cộng yw chỉ nhân w với 1 + y. Nếu y = −1 thì w mới bằng 0 và hoàn toàn bỏ qua đặc trưng của mẫu sai."
      },
      {
        "text": "w ← w + yx",
        "why": "Với η = 1, cộng yx làm điểm đổi thêm y nhân tổng bình phương các tọa độ. Trong bài học, (−2, 1, 0) + (2, 3, 1) = (0, 4, 1), điểm chuyển từ −1 thành 13."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 12,
    "guide": "Để sửa mẫu sai, điểm wᵀx phải tăng nếu nhãn là +1 và giảm nếu nhãn là −1. Hãy kiểm tra cả hai dấu."
  },
  {
    "id": "3.16",
    "label": "BT 3.16",
    "topic": "pla",
    "prompt": "Điều kiện dữ liệu để định lý hội tụ PLA áp dụng?",
    "options": [
      {
        "text": "Phân tách tuyến tính được",
        "why": "Đó là phân tách tuyến tính. Trên tập hữu hạn như vậy, sau hữu hạn lần sửa sai, PLA tìm được một mặt phân cách, dù có thể còn nhiều mặt khác."
      },
      {
        "text": "Lớp cân bằng",
        "why": "Hai lớp có thể đông bằng nhau mà xen kẽ. Ví dụ minh họa, bốn góc hình vuông có hai góc đối diện cùng nhãn thì một đường thẳng không tách nổi."
      },
      {
        "text": "Dữ liệu chuẩn hóa",
        "why": "Đổi thang đo có thể giúp tính toán thuận lợi. Hai mẫu trùng tọa độ nhưng trái nhãn vẫn trùng sau chuẩn hóa."
      },
      {
        "text": "Learning rate nhỏ",
        "why": "Tốc độ học nhỏ chỉ thu ngắn bước sửa. Nó không tạo ra được một đường phân cách nếu dữ liệu vốn không thể tách."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 12,
    "guide": "Định lý hội tụ cổ điển cần tồn tại một mặt phẳng đặt tất cả mẫu của hai lớp về đúng hai phía với khoảng cách dương."
  },
  {
    "id": "3.19",
    "label": "BT 3.19",
    "topic": "batch",
    "prompt": "Với 50.000 mẫu và nhu cầu cập nhật trực tuyến, chọn phương pháp nào?",
    "options": [
      {
        "text": "Batch GD",
        "why": "Batch GD phải gom gradient của cả tập cho mỗi bước. Mẫu mới phải chờ việc xử lý tất cả mẫu cũ."
      },
      {
        "text": "PLA với η=0",
        "why": "Với η = 0, phần sửa ηyx bằng 0. Perceptron sẽ giữ nguyên trọng số ngay cả khi vừa dự đoán sai."
      },
      {
        "text": "Giải đạo hàm bằng 0",
        "why": "Giải phương trình đạo hàm bằng 0 thường cần thông tin của cả bài toán và chưa chắc có công thức giải trực tiếp."
      },
      {
        "text": "SGD",
        "why": "SGD tính gradient từ mẫu vừa đến và điều chỉnh trọng số hiện thời. Mẫu kế tiếp có thể dùng ngay bộ trọng số mới."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 12,
    "guide": "“Trực tuyến” nghĩa là có thể học tiếp ngay khi một mẫu mới đến. Số 50.000 cho thấy chi phí nếu phải đọc lại cả tập."
  },
  {
    "id": "3.20",
    "label": "BT 3.20",
    "topic": "batch",
    "prompt": "N=1000, mini-batch k=50. Một epoch có bao nhiêu cập nhật?",
    "options": [
      {
        "text": "50",
        "why": "50 là số mẫu trong mỗi nhóm. Sau 50 mẫu đầu mới có một bước cập nhật."
      },
      {
        "text": "1000",
        "why": "1.000 bước ứng với mỗi nhóm chỉ một mẫu, tức SGD cổ điển."
      },
      {
        "text": "500",
        "why": "500 nhóm trên 1.000 mẫu tương ứng 1.000/500 = 2 mẫu mỗi nhóm, trái với k = 50."
      },
      {
        "text": "20",
        "why": "Số nhóm bằng 1.000/50 = 20, vừa hết nên có 20 cập nhật. Nếu đổi thành 1.003 mẫu và giữ cả nhóm cuối 3 mẫu thì cần làm tròn lên thành 21."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 12,
    "guide": "Một epoch là một lượt qua toàn bộ mẫu. Mỗi nhóm gây ra một lần cập nhật, nên cần đếm nhóm."
  },
  {
    "id": "4.1",
    "label": "BT 4.1",
    "topic": "mlp",
    "prompt": "Trong nơ-ron nhân tạo, x₁,…,xₘ là gì?",
    "options": [
      {
        "text": "Trọng số",
        "why": "Trọng số wᵢ nhân với xᵢ. Khi đổi mẫu mà giữ nguyên mạng, trọng số có thể giữ nguyên dù xᵢ thay đổi."
      },
      {
        "text": "Đầu vào",
        "why": "Các xᵢ là đầu vào. Ở tầng đầu chúng có thể là đặc trưng gốc, ở tầng sau chúng là kết quả của tầng trước."
      },
      {
        "text": "Bias",
        "why": "Bias b được cộng một lần vào tổng, không phải danh sách m giá trị của mẫu."
      },
      {
        "text": "Đầu ra",
        "why": "Đầu ra chỉ xuất hiện sau khi gộp các xᵢ và qua hàm kích hoạt. Một nơ-ron có thể nhận nhiều số nhưng trả một số."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 15,
    "guide": "Tách phép tính của nơ-ron thành các tích wᵢxᵢ, cộng b rồi áp dụng hàm kích hoạt. xᵢ là phần được đưa tới nơ-ron qua kết nối thứ i."
  },
  {
    "id": "4.2",
    "label": "BT 4.2",
    "topic": "mlp",
    "prompt": "Trong nơ-ron, wᵢ biểu diễn gì?",
    "options": [
      {
        "text": "Đầu vào",
        "why": "Đầu vào xᵢ mang thông tin của mẫu đang xét. Hệ số wᵢ quyết định thông tin ấy đóng góp bao nhiêu."
      },
      {
        "text": "Sai số",
        "why": "Sai số cần so dự đoán với đích thật. wᵢ đã được dùng trước khi có dự đoán để so."
      },
      {
        "text": "Trọng số kết nối",
        "why": "wᵢ là trọng số kết nối. Ví dụ minh họa, xᵢ = 3 và wᵢ = −2 thì riêng kết nối này đóng góp −6 vào tổng trước kích hoạt."
      },
      {
        "text": "Đầu ra",
        "why": "Đầu ra phụ thuộc tổng của mọi kết nối và hàm kích hoạt. Một trọng số riêng lẻ chưa xác định được nó."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 15,
    "guide": "Hãy nhìn hệ số nhân với tín hiệu xᵢ trên đường truyền tới nơ-ron."
  },
  {
    "id": "4.3",
    "label": "BT 4.3",
    "topic": "mlp",
    "prompt": "Bias thường dùng để làm gì?",
    "options": [
      {
        "text": "Tăng số mẫu",
        "why": "Thêm b chỉ thêm một tham số cho nơ-ron. Số hàng trong tập học vẫn vậy."
      },
      {
        "text": "Dịch chuyển ngưỡng kích hoạt",
        "why": "Điều kiện bật là tổng có trọng số lớn hơn −b. Ví dụ minh họa, với z = x − 2, ReLU bật khi x > 2, thay vì x > 0 khi bỏ bias."
      },
      {
        "text": "Giảm số nơ-ron",
        "why": "Dịch ngưỡng thay đổi phản ứng của từng nơ-ron đang có. Nó không xóa nơ-ron khỏi tầng."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa cần dùng thang đo của dữ liệu, chẳng hạn trung bình và độ lệch chuẩn. Cộng b không điều chỉnh độ phân tán."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 15,
    "guide": "Với ReLU, nơ-ron bắt đầu cho giá trị dương khi tổng có trọng số cộng bias b vượt 0."
  },
  {
    "id": "4.4",
    "label": "BT 4.4",
    "topic": "mlp",
    "prompt": "Tầng nào tiếp nhận trực tiếp dữ liệu bên ngoài?",
    "options": [
      {
        "text": "Hidden layer",
        "why": "Tầng ẩn đầu tiên nhận tín hiệu đã được đưa vào qua tầng đầu vào rồi tính biểu diễn mới."
      },
      {
        "text": "Output layer",
        "why": "Tầng đầu ra ở cuối đường truyền, dùng kết quả các tầng trước để đưa ra dự đoán."
      },
      {
        "text": "Input layer",
        "why": "Input layer là tầng đầu vào. Với x = (1, 2)ᵀ trong bài lan truyền xuôi, hai vị trí đầu vào mang 1 và 2."
      },
      {
        "text": "Activation layer",
        "why": "Hàm kích hoạt biến tổng có trọng số thành tín hiệu mới. Tách nó thành một tầng riêng vẫn không làm nó thành nơi tiếp nhận mẫu ban đầu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 15,
    "guide": "Đi theo đường đi của một mẫu từ ngoài vào mạng. Nơi đặt các tọa độ ban đầu chính là tầng được hỏi."
  },
  {
    "id": "4.5",
    "label": "BT 4.5",
    "topic": "mlp",
    "prompt": "Tầng nào cho dự đoán cuối?",
    "options": [
      {
        "text": "Input layer",
        "why": "Input layer chỉ đưa đặc trưng x vào mạng. Chưa có phép biến đổi nào để suy ra y."
      },
      {
        "text": "Hidden layer",
        "why": "Hidden layer tạo các giá trị trung gian. Chúng còn phải đi qua phần còn lại của mạng."
      },
      {
        "text": "Output layer",
        "why": "Output layer là tầng đầu ra. Trong mạng 2–2–1 của bài học, hai số ở tầng ẩn được gộp thành một số dự đoán ở tầng cuối."
      },
      {
        "text": "Bias layer",
        "why": "Bias là số cộng thêm khi tính một nơ-ron. Nó có thể xuất hiện ở nhiều tầng nên không xác định nơi lấy dự đoán cuối."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 15,
    "guide": "Hãy tìm tầng có kết quả được đọc ra để so với giá trị đích y."
  },
  {
    "id": "4.6",
    "label": "BT 4.6",
    "topic": "mlp",
    "prompt": "Tầng ẩn là tầng nào?",
    "options": [
      {
        "text": "Giữa đầu vào và đầu ra",
        "why": "Các tầng ở giữa nhận tín hiệu từ tầng trước và tạo đầu vào cho tầng sau. Mạng 2–2–1 có đúng một tầng ẩn gồm hai nơ-ron."
      },
      {
        "text": "Tạo kết quả cuối",
        "why": "Nếu kết quả được lấy làm dự đoán cuối thì đó là tầng đầu ra của mạng đang xét."
      },
      {
        "text": "Nhận trực tiếp dữ liệu thay cho input",
        "why": "Tầng nhận trực tiếp vector đặc trưng là tầng đầu vào. Tầng ẩn đầu tiên dùng các đặc trưng ấy để tính tiếp."
      },
      {
        "text": "Chỉ chứa bias",
        "why": "Một nơ-ron ẩn thường có cả trọng số, phép cộng và hàm kích hoạt. Bỏ bias vẫn có thể có tầng ẩn."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 15,
    "guide": "Xác định vai trò theo vị trí. Hãy bỏ qua tầng nhận mẫu và tầng trả dự đoán rồi xem còn những tầng nào."
  },
  {
    "id": "4.7",
    "label": "BT 4.7",
    "topic": "mlp",
    "prompt": "Vì sao có tên “tầng ẩn”?",
    "options": [
      {
        "text": "Không có nơ-ron",
        "why": "Có thể đếm rõ hai nơ-ron ẩn trong mạng 2–2–1. Tên gọi không có nghĩa tầng rỗng."
      },
      {
        "text": "Giá trị trung gian không phải đầu vào hoặc nhãn quan sát trực tiếp",
        "why": "Mạng tự tính các giá trị trung gian từ x và trọng số. Ta có thể in chúng ra, dù bộ dữ liệu không cung cấp đáp án riêng cho từng nơ-ron ẩn."
      },
      {
        "text": "Giá trị luôn bằng 0",
        "why": "Trong BT 4.19, kích hoạt ẩn là 1 và 2. Chỉ riêng trường hợp đó đã bác bỏ chữ “luôn”."
      },
      {
        "text": "Không tham gia tính toán",
        "why": "Tầng kế tiếp dùng kết quả tầng ẩn làm đầu vào. Đổi một giá trị ẩn có thể đổi dự đoán."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 16,
    "guide": "“Ẩn” nói về những đại lượng ta không được cho trực tiếp trong cặp dữ liệu học (x, y)."
  },
  {
    "id": "4.8",
    "label": "BT 4.8",
    "topic": "mlp",
    "prompt": "Vai trò chính của tầng ẩn là gì?",
    "options": [
      {
        "text": "Lưu trữ dữ liệu train",
        "why": "Khi dự đoán, mạng dùng trọng số đã học và mẫu mới. Nó không cần tra lại một kho chứa toàn bộ mẫu huấn luyện ở tầng ẩn."
      },
      {
        "text": "Học và trích xuất đặc trưng",
        "why": "Học đặc trưng nghĩa là học cách kết hợp các số đầu vào thành tín hiệu hữu ích. Ví dụ minh họa, từ độ sáng các điểm ảnh có thể tạo tín hiệu báo có cạnh."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa giúp đưa dữ liệu về thang đo thuận lợi. Một tầng ẩn vẫn học được tổ hợp đặc trưng khi không có bước chuẩn hóa riêng."
      },
      {
        "text": "Chia dữ liệu thành cụm",
        "why": "Gom cụm cần một tiêu chí về nhóm. Mạng dự đoán giá cũng có tầng ẩn dù không được yêu cầu chia nhóm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 16,
    "guide": "Tầng ẩn tạo cách biểu diễn mới từ các tín hiệu đầu vào để tầng sau dễ dự đoán hơn."
  },
  {
    "id": "4.9",
    "label": "BT 4.9",
    "topic": "mlp",
    "prompt": "hidden_layer_sizes=(3,2) nghĩa là gì?",
    "options": [
      {
        "text": "Một tầng có 5 nơ-ron",
        "why": "3 + 2 = 5 là tổng số nơ-ron ẩn, nhưng gộp thành một tầng sẽ mất kết nối từ tầng ba nơ-ron sang tầng hai nơ-ron."
      },
      {
        "text": "Hai tầng đầu ra",
        "why": "Hai phần tử mô tả phần ẩn. Số đầu ra phụ thuộc vào bài toán cần dự đoán."
      },
      {
        "text": "Ba tầng ẩn",
        "why": "Số 3 đứng đầu là độ rộng tầng đầu tiên. Muốn chỉ định ba tầng ẩn phải viết ba phần tử."
      },
      {
        "text": "Hai tầng ẩn lần lượt có 3 và 2 nơ-ron",
        "why": "Đọc từ trái sang phải, tầng ẩn thứ nhất có 3 nơ-ron và truyền kết quả cho tầng ẩn thứ hai có 2 nơ-ron."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 16,
    "guide": "Trong hidden_layer_sizes, số phần tử cho biết số tầng ẩn. Giá trị mỗi phần tử cho biết độ rộng của tầng tương ứng."
  },
  {
    "id": "4.10",
    "label": "BT 4.10",
    "topic": "mlp",
    "prompt": "Mục đích sử dụng nhiều tầng ẩn có kích hoạt phi tuyến?",
    "options": [
      {
        "text": "Học quan hệ phi tuyến phức tạp",
        "why": "Ví dụ minh họa, ReLU giữ phần dương và đặt phần âm bằng 0. Ghép nhiều lần những phép gấp khúc ấy giúp mạng mô tả ranh giới phức tạp."
      },
      {
        "text": "Giảm số trọng số",
        "why": "Thêm một tầng kết nối đầy đủ còn tạo thêm trọng số giữa các tầng. Số lượng phụ thuộc độ rộng từng tầng."
      },
      {
        "text": "Loại bỏ toàn bộ nhiễu",
        "why": "Mạng linh hoạt có thể học cả nhiễu. Vì thế vẫn phải kiểm tra trên mẫu giữ riêng."
      },
      {
        "text": "Giảm kích thước dữ liệu",
        "why": "Tầng sau có thể rộng hơn tầng trước. Muốn nén dữ liệu phải thiết kế cách biểu diễn có ít chiều hơn."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 16,
    "guide": "Kích hoạt phi tuyến cho phép tầng sau kết hợp những biến đổi mà một phép nhân ma trận duy nhất không biểu diễn được."
  },
  {
    "id": "4.11",
    "label": "BT 4.11",
    "topic": "mlp",
    "prompt": "Nếu mọi tầng ẩn dùng f(x)=x, thêm tầng sẽ ra sao?",
    "options": [
      {
        "text": "Luôn tăng accuracy",
        "why": "Nếu cả mạng vẫn chỉ vẽ được một đường thẳng, thêm tầng không bảo đảm phân loại đúng thêm một mẫu nào."
      },
      {
        "text": "Giảm số trọng số",
        "why": "Gộp được về mặt toán học không có nghĩa cách cài đặt nhiều tầng tự bớt trọng số. Mỗi tầng vẫn lưu ma trận riêng."
      },
      {
        "text": "Loại bỏ overfitting",
        "why": "Một mô hình tuyến tính có quá nhiều biến so với số mẫu vẫn có thể khớp cả nhiễu."
      },
      {
        "text": "Không tăng khả năng biểu diễn phi tuyến",
        "why": "Ví dụ minh họa, tầng đầu cho 2x + 1, tầng sau cho 3(2x + 1) − 4 = 6x − 1. Vẫn là đường thẳng. Xếp thêm tầng như vậy không tạo được đoạn cong mới."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 16,
    "guide": "Hàm đồng nhất f(x) = x chuyển nguyên giá trị sang tầng sau. Hai phép biến đổi tuyến tính có cộng bias vì thế gộp được thành một."
  },
  {
    "id": "4.12",
    "label": "BT 4.12",
    "topic": "mlp",
    "prompt": "Tầng kết nối đầy đủ có 3 đầu vào, 5 nơ-ron và không tính bias. Có bao nhiêu trọng số?",
    "options": [
      {
        "text": "8",
        "why": "3 + 5 = 8 đếm các vị trí ở hai phía, chưa đếm các đường nối giữa chúng."
      },
      {
        "text": "10",
        "why": "10 chia cho 5 chỉ cho 2 đường vào mỗi nơ-ron, thiếu một trong ba đầu vào."
      },
      {
        "text": "15",
        "why": "Mỗi nơ-ron nhận đủ 3 đầu vào. Năm nơ-ron cần 5 × 3 = 15 trọng số, đúng bằng số phần tử của ma trận W kích thước 5 × 3."
      },
      {
        "text": "20",
        "why": "15 + 5 = 20 tính cả một bias cho mỗi nơ-ron. Đề chỉ đếm trọng số kết nối."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 16,
    "guide": "Mỗi trọng số thuộc về một kết nối. Hãy đếm số đường đi vào một nơ-ron rồi nhân với số nơ-ron nhận tín hiệu."
  },
  {
    "id": "4.13",
    "label": "BT 4.13",
    "topic": "forward",
    "prompt": "Forward propagation thực hiện nhiệm vụ nào?",
    "options": [
      {
        "text": "Tính gradient",
        "why": "Gradient cho biết lỗi nhạy thế nào với từng tham số. Ta tính nó ở lượt truyền ngược sau khi đã có dự báo."
      },
      {
        "text": "Tính đầu ra từ đầu vào",
        "why": "Ở mỗi tầng, nhân ma trận trọng số với tín hiệu trước, cộng bias rồi áp dụng hàm kích hoạt. Lặp đến tầng cuối ta nhận ŷ."
      },
      {
        "text": "Cập nhật trọng số",
        "why": "Trong cả lượt xuôi, trọng số được giữ cố định. Bộ tối ưu mới thay đổi chúng khi huấn luyện."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa có thể diễn ra trước khi đưa x vào mạng. Chỉ đổi thang đo chưa cho ta dự đoán cuối."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 17,
    "guide": "Lan truyền xuôi trả lời câu hỏi với bộ trọng số hiện tại, mạng dự đoán gì cho mẫu x."
  },
  {
    "id": "4.14",
    "label": "BT 4.14",
    "topic": "backprop",
    "prompt": "Hàm mất mát được dùng để làm gì?",
    "options": [
      {
        "text": "Đo sai khác giữa dự đoán và giá trị thật",
        "why": "Ở BT 4.20, dự báo 3 trong khi đích là 5. Với bình phương sai số có hệ số một nửa, mất mát là (5 − 3)²/2 = 2. Dự báo đúng 5 sẽ cho 0."
      },
      {
        "text": "Tăng số nơ-ron",
        "why": "Số nơ-ron là lựa chọn về cấu trúc. Ta vẫn đo được mức sai khi giữ nguyên cấu trúc ấy."
      },
      {
        "text": "Giảm kích thước dữ liệu",
        "why": "Gộp các sai số thành một số để báo cáo không làm giảm số hàng hay số cột của tập học."
      },
      {
        "text": "Tạo dữ liệu mới",
        "why": "Hàm mất mát nhận dự đoán và đích để tính chi phí. Nó không sinh thêm cặp huấn luyện mới."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 17,
    "guide": "Hàm mất mát biến độ lệch giữa đầu ra của mạng và điều ta mong muốn thành một con số để tối ưu."
  },
  {
    "id": "4.15",
    "label": "BT 4.15",
    "topic": "backprop",
    "prompt": "Backpropagation được dùng để làm gì?",
    "options": [
      {
        "text": "Tính đầu ra mạng",
        "why": "Đầu ra đã được tính ở lượt xuôi và là dữ kiện để bắt đầu lượt ngược."
      },
      {
        "text": "Tính gradient của loss theo tham số",
        "why": "Backpropagation dùng quy tắc dây chuyền, nhân các đạo hàm dọc đường truyền rồi cộng đóng góp từ các đường liên quan. Kết quả là gradient của loss theo từng tham số."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa đổi thang đo đặc trưng. Lan truyền ngược tính đạo hàm kể cả khi dữ liệu đã chuẩn hóa."
      },
      {
        "text": "Tăng số tầng",
        "why": "Ta đi ngược qua các tầng đã có để tính gradient. Không có tầng mới nào được ghép vào mạng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 17,
    "guide": "Sau khi tính lỗi, cần biết mỗi trọng số góp phần làm lỗi thay đổi ra sao. Đó là việc của lan truyền ngược."
  },
  {
    "id": "4.16",
    "label": "BT 4.16",
    "topic": "backprop",
    "prompt": "Trong backpropagation, tín hiệu sai số đi theo hướng nào?",
    "options": [
      {
        "text": "Input đến output",
        "why": "Từ input tới output là chiều tính dự đoán. Khi ấy ta chưa có lỗi cuối để truyền về."
      },
      {
        "text": "Input đến hidden",
        "why": "Từ input đến hidden chỉ là đoạn đầu của lượt xuôi. Hướng này chưa dùng được tín hiệu lỗi ở đầu ra."
      },
      {
        "text": "Output về input",
        "why": "Truyền đạo hàm từ output về các tầng ẩn, hướng tới input. Muốn tính lỗi ở tầng trước phải biết tín hiệu từ tầng sau và trọng số nối chúng."
      },
      {
        "text": "Ngẫu nhiên",
        "why": "Mẫu huấn luyện có thể được chọn ngẫu nhiên, nhưng thứ tự tính đạo hàm phụ thuộc các kết nối của mạng."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 17,
    "guide": "Bắt đầu từ mất mát ở đầu ra rồi lần ngược xem các tầng trước đã tác động đến nó thế nào."
  },
  {
    "id": "4.17",
    "label": "BT 4.17",
    "topic": "backprop",
    "prompt": "Vai trò của Gradient Descent khi huấn luyện mạng?",
    "options": [
      {
        "text": "Cập nhật trọng số nhằm giảm loss",
        "why": "Gradient Descent trừ tốc độ học nhân gradient khỏi trọng số cũ. Nếu đạo hàm âm, trừ số âm làm trọng số tăng, đúng hướng giảm lỗi tại chỗ."
      },
      {
        "text": "Tăng số mẫu",
        "why": "Cập nhật nhiều lần trên cùng mẫu vẫn chỉ dùng mẫu đó. Không có quan sát mới được tạo."
      },
      {
        "text": "Chia cụm",
        "why": "Chia cụm là một nhiệm vụ học. Ta có thể dùng hạ gradient để học mạng hồi quy mà không hề gán cụm."
      },
      {
        "text": "Chuẩn hóa",
        "why": "Chuẩn hóa điều chỉnh thang đo đầu vào. Hạ gradient thay đổi tham số của mô hình."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 17,
    "guide": "Sau khi lan truyền ngược tính gradient, cần một quy tắc dùng gradient để thay đổi tham số."
  },
  {
    "id": "4.18",
    "label": "BT 4.18",
    "topic": "backprop",
    "prompt": "Mục tiêu tối ưu khi huấn luyện mạng là gì?",
    "options": [
      {
        "text": "Tăng số tầng",
        "why": "Tăng chiều sâu là thay kiến trúc. Một mạng cố định số tầng vẫn huấn luyện được."
      },
      {
        "text": "Tăng số trọng số",
        "why": "Thường ta thay giá trị các trọng số đang có. Tăng số trọng số không tự cho dự báo sát đích."
      },
      {
        "text": "Giảm giá trị hàm mất mát",
        "why": "Giảm hàm mất mát khiến dự đoán phù hợp hơn theo tiêu chí đã đặt. Vẫn cần kiểm tra trên mẫu mới để biết mạng có khớp quá sát tập học hay không."
      },
      {
        "text": "Tăng số mẫu",
        "why": "Thu thập nhiều mẫu hơn có thể giúp học tốt hơn, nhưng số mẫu không phải đại lượng mạng điều chỉnh khi cập nhật."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 17,
    "guide": "Trong lúc huấn luyện, ta so các bộ trọng số bằng giá trị của hàm mục tiêu đã chọn."
  },
  {
    "id": "4.19",
    "label": "BT 4.19",
    "topic": "forward",
    "prompt": "Mạng 2–2–1 dùng ReLU, không bias, $x=\\begin{bmatrix}1\\\\2\\end{bmatrix}$, $W^{(1)}=I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$, $W^{(2)}=\\begin{bmatrix}1&1\\end{bmatrix}$. Đầu ra là bao nhiêu?",
    "options": [
      {
        "text": "1",
        "why": "Hàng thứ nhất cho 1 × 1 + 0 × 2 = 1. Đó mới là tín hiệu của nơ-ron ẩn thứ nhất."
      },
      {
        "text": "2",
        "why": "Hàng thứ hai cho 0 × 1 + 1 × 2 = 2. Chỉ lấy 2 sẽ bỏ mất đóng góp từ nơ-ron ẩn thứ nhất."
      },
      {
        "text": "3",
        "why": "Hàng trọng số [1, 1] dùng cả hai tín hiệu. Tổng đầu ra là 1 × 1 + 1 × 2 = 3. ReLU(3) = 3 nên đây là dự đoán cuối."
      },
      {
        "text": "4",
        "why": "Muốn tổng bằng 4 khi tín hiệu thứ hai góp 2, tín hiệu thứ nhất cũng phải góp 2. Nhưng trọng số đầu tiên là 1 và đầu vào của nó chỉ bằng 1."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 18,
    "guide": "Tính lần lượt từng tầng. Ma trận đơn vị I₂ giữ nguyên x, còn ReLU giữ số dương và thay số âm bằng 0. Hai đầu ra ẩn là 1 và 2."
  },
  {
    "id": "4.20",
    "label": "BT 4.20",
    "topic": "backprop",
    "prompt": "Mạng 2–2–1 với $x=\\begin{bmatrix}1\\\\2\\end{bmatrix}$, $W^{(1)}=I_2=\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}$, $W^{(2)}=\\begin{bmatrix}1&1\\end{bmatrix}$, bias 0, ReLU, y=5 và J=½(y−ŷ)². Tính gradient theo W⁽²⁾.",
    "options": [
      {
        "text": "[2,4]",
        "why": "[2, 4] dùng hệ số 5 − 3 = 2. Khi lấy đạo hàm theo ŷ, biểu thức y − ŷ còn cho hệ số −1. Vì dự báo đang thấp, tăng trọng số một chút phải làm lỗi giảm."
      },
      {
        "text": "[1,2]",
        "why": "[1, 2] là đạo hàm của tổng đầu ra theo hai trọng số. Còn phải nhân với đạo hàm của mất mát theo đầu ra."
      },
      {
        "text": "[−1,−2]",
        "why": "[−1, −2] bằng −1 nhân [1, 2]. Hệ số ½ đã triệt tiêu với 2 khi lấy đạo hàm bình phương, nên không chia −2 cho 2 lần nữa."
      },
      {
        "text": "[−2,−4]",
        "why": "Tổng trước ReLU bằng 3, dương nên đạo hàm ReLU bằng 1. Nhân tín hiệu lỗi −2 × 1 với từng kích hoạt ẩn, ta được [−2 × 1, −2 × 2] = [−2, −4]. Gradient là một hàng hai cột như W⁽²⁾."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 18,
    "guide": "Lượt xuôi cho hai kích hoạt ẩn 1 và 2 vì ma trận đơn vị giữ nguyên đầu vào và ReLU giữ các số dương. Dự đoán là ŷ = 1 + 2 = 3. Cần tìm **đạo hàm** của J theo từng trọng số đầu ra. Với J = ½(y − ŷ)², ta có $\\partial J/\\partial \\hat y = \\hat y-y$ = 3 − 5 = −2."
  }
];
