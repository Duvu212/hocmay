COURSE[2].quiz = [
  {
    "id": "1.8",
    "label": "BT 1.8",
    "topic": "binh-phuong",
    "prompt": "Hàm mất mát nào thường dùng cho hồi quy?",
    "options": [
      {
        "text": "Cross-entropy",
        "why": "Cross-entropy phạt mô hình khi gán xác suất thấp cho lớp thật. Giá nhà trực tiếp không phải xác suất lớp."
      },
      {
        "text": "Hinge loss",
        "why": "Hinge loss thường phạt điểm nằm sai phía hoặc quá sát ranh giới phân lớp của SVM. Hồi quy giá nhà không có hai phía lớp như vậy."
      },
      {
        "text": "Mean Squared Error",
        "why": "Mean Squared Error (MSE) là trung bình bình phương sai số. Ví dụ minh họa, hai lần dự đoán lệch 1 và −3 cho (1² + (−3)²)/2 = 5. Hai dấu trái nhau không triệt tiêu."
      },
      {
        "text": "Accuracy",
        "why": "Accuracy đếm tỷ lệ nhãn đúng. Đếm số lần trùng giá chính xác sẽ coi lệch một đồng và một triệu đồng như nhau."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 4,
    "guide": "Với giá nhà hay cân nặng, dự đoán lệch bao nhiêu cũng quan trọng. Hãy tìm hàm mất mát phạt dự đoán lệch xa nhiều hơn dự đoán lệch ít."
  },
  {
    "id": "1.11",
    "label": "BT 1.11",
    "topic": "khop",
    "prompt": "Khi nào mô hình bị overfitting?",
    "options": [
      {
        "text": "Quá đơn giản, bỏ sót quy luật",
        "why": "Mô hình quá đơn giản còn bỏ sót cả quy luật trên tập học. Đó là thiếu khớp."
      },
      {
        "text": "Học cả nhiễu của tập train, dự đoán kém trên dữ liệu mới",
        "why": "Nhiễu là phần biến động không lặp lại ổn định. Trong mục về độ khớp, mô hình C đạt lỗi huấn luyện 0,1 nhưng lỗi trên tập xác thực tới 30. Khoảng cách lớn này gợi ý mô hình đã học cả nhiễu."
      },
      {
        "text": "Tập train quá nhỏ nên không thể học",
        "why": "Ít mẫu làm tăng nguy cơ ghi nhớ từng trường hợp. Chỉ biết cỡ mẫu chưa cho thấy mô hình đã ghi nhớ hay chưa."
      },
      {
        "text": "Learning rate quá cao gây phân kỳ",
        "why": "Phân kỳ nghĩa là quá trình cập nhật đi xa nghiệm. Khi ấy ngay cả lỗi huấn luyện cũng có thể tăng, khác với việc khớp tập học quá sát."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 4,
    "guide": "Quá khớp xảy ra khi mô hình bám cả những chi tiết ngẫu nhiên của mẫu học nên mất độ chính xác khi sang mẫu mới."
  },
  {
    "id": "2.1",
    "label": "BT 2.1",
    "topic": "tuyen-tinh",
    "prompt": "Mục tiêu của Linear Regression là gì?",
    "options": [
      {
        "text": "Phân loại dữ liệu",
        "why": "Phân loại chọn một nhãn như nhà đắt hay rẻ. Một mức giá cụ thể chứa nhiều thông tin hơn nhãn ấy."
      },
      {
        "text": "Dự báo giá trị liên tục",
        "why": "Giá nhà thay đổi trên một thang liên tục. Với dữ liệu (50, 2, 8) của bài học, mô hình cho giá 3 × 50/70 + 46 × 2/7 − 4 × 8/7 = 75/7 ≈ 10,71 theo đơn vị của bảng."
      },
      {
        "text": "Giảm số lượng dữ liệu",
        "why": "Giảm số mẫu là chọn bớt hàng dữ liệu. Ta có thể dùng mọi căn nhà đã khảo sát để học phương trình."
      },
      {
        "text": "Tăng số chiều dữ liệu",
        "why": "Thêm cột đặc trưng chỉ thay đổi đầu vào. Ngay với một cột diện tích ta đã có thể dự báo giá."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6,
    "guide": "Xác định thứ cần dự báo trước khi nhìn dạng phương trình. Hồi quy tuyến tính dùng đặc trưng đầu vào để ước lượng một đại lượng số."
  },
  {
    "id": "2.2",
    "label": "BT 2.2",
    "topic": "tuyen-tinh",
    "prompt": "Hồi quy tuyến tính đơn theo biến x có dạng nào?",
    "options": [
      {
        "text": "y = wx² + b",
        "why": "Với x², tăng x thêm 1 làm dự đoán đổi w(2x + 1). Mô hình vẫn tuyến tính theo hệ số nhưng thường cong theo x."
      },
      {
        "text": "y = wx + b",
        "why": "Thay x bằng x + 1 trong wx + b rồi trừ giá trị cũ, còn đúng w. Hệ số b đặt độ cao của đường tại x = 0."
      },
      {
        "text": "y = ln(x + b)",
        "why": "ln(x + b) chỉ có nghĩa khi x + b dương và có độ dốc thay đổi theo x."
      },
      {
        "text": "y = exp(wx + b)",
        "why": "Hàm mũ nhân dự đoán với exp(w) sau mỗi bước tăng 1 của x. Đó là tỷ lệ cố định, khác với lượng cộng cố định."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6,
    "guide": "Vẽ dự đoán theo chính x. Đường thẳng có tính chất mỗi khi x tăng một đơn vị thì dự đoán thay đổi một lượng cố định w."
  },
  {
    "id": "2.3",
    "label": "BT 2.3",
    "topic": "tuyen-tinh",
    "prompt": "Trong hồi quy tuyến tính, w biểu diễn gì?",
    "options": [
      {
        "text": "Sai số mô hình",
        "why": "Sai số phải so dự đoán với giá trị thật, chẳng hạn ŷ − y. Có thể biết w khi chưa biết y của mẫu mới."
      },
      {
        "text": "Trọng số các đặc trưng",
        "why": "Trọng số cho biết hướng và mức tác động lên dự báo. Tăng riêng xⱼ một đơn vị, giữ các biến khác cố định, dự báo đổi wⱼ đơn vị."
      },
      {
        "text": "Số lượng dữ liệu",
        "why": "Số mẫu là số hàng của X khi mỗi hàng mô tả một mẫu. Một nghìn mẫu có thể dùng chung một trọng số độ dốc."
      },
      {
        "text": "Giá trị đầu ra",
        "why": "Đầu ra ŷ chỉ có sau khi nhân các trọng số với đầu vào, cộng lại rồi thêm b."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6,
    "guide": "Trong $\\hat y = w^T x + b$, mỗi thành phần của w nhân với một đặc trưng tương ứng."
  },
  {
    "id": "2.4",
    "label": "BT 2.4",
    "topic": "tuyen-tinh",
    "prompt": "Tham số b thường được gọi là gì?",
    "options": [
      {
        "text": "Weight",
        "why": "Weight thường chỉ hệ số w nhân với x. Nếu gộp b vào vector trọng số, b sẽ nhân với đặc trưng hằng 1."
      },
      {
        "text": "Learning rate",
        "why": "Learning rate là tốc độ học, điều khiển bước cập nhật khi tìm tham số. Nó không cộng vào mỗi dự đoán."
      },
      {
        "text": "Bias (intercept)",
        "why": "Bias hay intercept là hệ số chặn. Tăng b thêm 1 nâng mọi dự đoán lên 1 mà giữ nguyên độ dốc."
      },
      {
        "text": "Loss function",
        "why": "Loss function là hàm đo mức sai giữa dự báo và dữ liệu thật. Có thể điều chỉnh b để giảm hàm này."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 6,
    "guide": "Thử cho x bằng 0 trong ŷ = wx + b. Phần còn lại là giá trị đường thẳng cắt trục tung."
  },
  {
    "id": "2.5",
    "label": "BT 2.5",
    "topic": "binh-phuong",
    "prompt": "Loss phổ biến của Linear Regression là gì?",
    "options": [
      {
        "text": "Cross-entropy",
        "why": "Cross-entropy cần xác suất dự đoán cho nhãn. Đường thẳng có thể cho kết quả âm hoặc lớn hơn 1, nên không thể dùng trực tiếp như xác suất."
      },
      {
        "text": "MSE",
        "why": "MSE lấy tổng các (ŷᵢ − yᵢ)² chia cho số mẫu. Một độ lệch lớn gấp ba đóng góp vào tổng lớn gấp chín."
      },
      {
        "text": "Accuracy",
        "why": "Accuracy đo tỷ lệ phân lớp chính xác. Nó bỏ qua khoảng cách số học giữa dự báo và đích."
      },
      {
        "text": "Hinge loss",
        "why": "Hinge loss xét nhãn và khoảng lề của bộ phân loại. Trong bài này cần đo khoảng lệch so với giá trị y."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 6,
    "guide": "Trong hồi quy tuyến tính theo bình phương tối thiểu, đại lượng đưa vào hàm mất mát là độ lệch giữa dự báo và giá trị thật."
  },
  {
    "id": "2.6",
    "label": "BT 2.6",
    "topic": "binh-phuong",
    "prompt": "Trong huấn luyện hồi quy bằng bình phương tối thiểu, ta muốn làm gì?",
    "options": [
      {
        "text": "Tối thiểu hóa MSE",
        "why": "MSE bằng tổng bình phương sai số chia cho số mẫu cố định, dương. Chia như vậy giữ nguyên đường thẳng cho tổng nhỏ nhất."
      },
      {
        "text": "Tối đa hóa MSE",
        "why": "Tối đa hóa MSE sẽ ưu tiên dự báo xa đích. Chỉ cần đẩy đường thẳng lên rất cao đã làm MSE rất lớn."
      },
      {
        "text": "Tăng số đặc trưng",
        "why": "Thêm đặc trưng có thể cho nhiều cách khớp hơn. Dù giữ nguyên số đặc trưng, ta vẫn cần tìm hệ số tốt nhất."
      },
      {
        "text": "Giảm kích thước dữ liệu",
        "why": "Bỏ bớt mẫu làm thay đổi bài toán. Bình phương tối thiểu so các bộ hệ số trên cùng dữ liệu."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 7,
    "guide": "Mỗi đường thẳng cho một bộ sai số. Ta điều chỉnh độ dốc và hệ số chặn để tổng bình phương các sai số nhỏ nhất."
  },
  {
    "id": "2.7",
    "label": "BT 2.7",
    "topic": "khop",
    "prompt": "Training error là gì?",
    "options": [
      {
        "text": "Sai số trên tập huấn luyện",
        "why": "Áp dụng mô hình lên chính các hàng đã dùng để khớp nó rồi đo mức sai. Đó là training error."
      },
      {
        "text": "Sai số trên tập kiểm tra",
        "why": "Tập kiểm tra được giữ riêng đến cuối để đo lỗi trên mẫu mới. Kết quả này là test error."
      },
      {
        "text": "Sai số trên validation",
        "why": "Validation là tập xác thực dùng khi chọn cấu hình, chẳng hạn bậc đa thức. Lỗi của nó không đo độ khớp trên các hàng huấn luyện."
      },
      {
        "text": "Sai số trung bình toàn bộ dữ liệu",
        "why": "Trung bình toàn bộ sẽ trộn cả mẫu từng học và mẫu giữ riêng nếu đã chia tập, làm mất ý nghĩa của training error."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 7,
    "guide": "Tên của sai số cho biết ta lấy mẫu ở đâu để tính. Hãy xác định những hàng nào đã được dùng để học trọng số."
  },
  {
    "id": "2.8",
    "label": "BT 2.8",
    "topic": "validation",
    "prompt": "Test error được tính trên tập nào?",
    "options": [
      {
        "text": "Training set",
        "why": "Các trọng số đã được chỉnh cho vừa training set nên lỗi trên đó dễ lạc quan."
      },
      {
        "text": "Validation set",
        "why": "Validation set đã giúp quyết định dùng mô hình nào. Điểm trên tập này chịu ảnh hưởng của quá trình chọn."
      },
      {
        "text": "Test set",
        "why": "Test set là phần giữ riêng cho lần đánh giá cuối. Dùng mô hình đã chốt dự đoán trên đó rồi so với các đích thật."
      },
      {
        "text": "Toàn bộ dữ liệu",
        "why": "Gộp mọi mẫu sẽ tính cả lỗi trên hàng đã học. Khi tập học lớn, phần đó có thể che mất lỗi trên mẫu mới."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 7,
    "guide": "Sau khi chốt mô hình, cần một tập chưa tham gia học hay chọn cấu hình để ước lượng sai số trên dữ liệu mới."
  },
  {
    "id": "2.9",
    "label": "BT 2.9",
    "topic": "khop",
    "prompt": "Cặp sai số nào thường báo hiệu quá khớp?",
    "options": [
      {
        "text": "Train cao, test thấp",
        "why": "Lỗi học cao hơn lỗi kiểm tra đi ngược dấu hiệu cần tìm. Nên xem tập kiểm tra có dễ hơn bất thường hay không."
      },
      {
        "text": "Train thấp, test cao",
        "why": "Train thấp chứng tỏ mô hình khớp dữ liệu học. Test cao cho thấy quy luật học được không dùng tốt trên mẫu mới, có thể vì mô hình bám nhiễu."
      },
      {
        "text": "Train cao, test cao",
        "why": "Cả hai lỗi đều cao nghĩa là ngay mẫu quen cũng khó dự đoán. Cần xét khả năng thiếu khớp."
      },
      {
        "text": "Train thấp, test thấp",
        "why": "Hai lỗi cùng thấp cho thấy mô hình vừa học tốt vừa dùng được trên tập kiểm tra."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 7,
    "guide": "Đọc hai lỗi trên cùng thang đo và hai tập đại diện cho cùng nhiệm vụ. Dấu hiệu quá khớp là lợi thế lớn của mô hình trên những mẫu đã thấy."
  },
  {
    "id": "2.10",
    "label": "BT 2.10",
    "topic": "khop",
    "prompt": "Cặp sai số nào thường báo hiệu thiếu khớp?",
    "options": [
      {
        "text": "Train thấp, test cao",
        "why": "Train thấp nhưng test cao gợi ý mô hình đã học quá sát tập huấn luyện."
      },
      {
        "text": "Train cao, test cao",
        "why": "Khi cả hai lỗi đều cao, hãy thử xem mô hình có quá đơn giản không. Ví dụ minh họa, một đường thẳng khó bám sát cả hai nhánh của đường chữ U dù được xem nhiều điểm."
      },
      {
        "text": "Train thấp, test thấp",
        "why": "Hai lỗi thấp cho thấy dự đoán đã sát đích ở cả hai tập. Chưa có dấu hiệu bỏ sót quy luật lớn."
      },
      {
        "text": "Train cao, test thấp",
        "why": "Nếu mẫu mới dễ dự đoán hơn hẳn mẫu học, nên xem lại cách chia dữ liệu trước khi quy cho mô hình quá đơn giản."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 7,
    "guide": "Thiếu khớp nghĩa là mô hình chưa nắm được quy luật chính, kể cả ở những mẫu dùng để học."
  },
  {
    "id": "2.11",
    "label": "BT 2.11",
    "topic": "khop",
    "prompt": "Khi tăng độ phức tạp mô hình, training error thường thay đổi thế nào?",
    "options": [
      {
        "text": "Không đổi",
        "why": "Có thể giữ nguyên khi mô hình cũ đã khớp hoàn toàn. Đây là trường hợp biên, không phải xu hướng chung."
      },
      {
        "text": "Dao động ngẫu nhiên",
        "why": "Khởi tạo ngẫu nhiên có thể làm các lượt chạy khác nhau. Câu hỏi xét tác dụng của việc thêm khả năng biểu diễn."
      },
      {
        "text": "Tăng",
        "why": "Lỗi trên dữ liệu mới có thể tăng vì quá khớp. Trên tập học, mô hình linh hoạt hơn vẫn có thể dùng lại nghiệm cũ."
      },
      {
        "text": "Giảm",
        "why": "Thêm số hạng x² cho phép uốn đường để giảm lỗi. Nếu không có ích, đặt hệ số của nó bằng 0 sẽ thu lại đường thẳng. Vì vậy lỗi thường giảm, đôi khi bằng cũ."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 7,
    "guide": "So các mô hình trên cùng tập học. Nếu mô hình phức tạp hơn vẫn biểu diễn được mọi nghiệm cũ thì lỗi học nhỏ nhất không thể tăng."
  },
  {
    "id": "2.12",
    "label": "BT 2.12",
    "topic": "validation",
    "prompt": "Validation được dùng để làm gì?",
    "options": [
      {
        "text": "Giảm số đặc trưng",
        "why": "Có thể dùng điểm validation để chọn bao nhiêu biến nên giữ. Việc bỏ cột do bước chọn đặc trưng thực hiện."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa là đổi thang đo. Hãy tính trung bình và độ lệch chuẩn trên phần học rồi áp dụng chúng cho validation."
      },
      {
        "text": "Tăng kích thước dữ liệu",
        "why": "Tách validation chỉ phân vai lại các mẫu đang có, không sinh thêm quan sát."
      },
      {
        "text": "Đánh giá khả năng tổng quát hóa để chọn mô hình",
        "why": "So lỗi trên cùng tập xác thực để ước lượng mô hình nào làm tốt hơn trên mẫu chưa học. Trong bài học, lỗi 5 đáng chọn hơn 26 và 30 dù có mô hình đạt lỗi học 0,1."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 8,
    "guide": "Validation là lần thử trên mẫu giữ riêng trong lúc ta còn cân nhắc giữa các mô hình."
  },
  {
    "id": "2.13",
    "label": "BT 2.13",
    "topic": "validation",
    "prompt": "Sau khi giữ riêng test set, validation set thường lấy từ đâu?",
    "options": [
      {
        "text": "Test set",
        "why": "Rút validation từ test khiến các mẫu dự định dùng để đánh giá cuối tham gia chọn mô hình."
      },
      {
        "text": "Toàn bộ dữ liệu kể cả test",
        "why": "Trộn lại toàn bộ rồi chia có thể đưa cả mẫu test vào huấn luyện, làm mất sự độc lập của phép kiểm tra."
      },
      {
        "text": "Training set ban đầu",
        "why": "Tách tập huấn luyện ban đầu thành phần học trọng số và phần xác thực. Ví dụ minh họa, 100 mẫu còn lại có thể chia 80 để học và 20 để chọn cấu hình."
      },
      {
        "text": "Dữ liệu mới bắt buộc phải thu thêm",
        "why": "Thu thêm dữ liệu có thể hữu ích nhưng ta đã có thể dành một phần mẫu hiện có để xác thực."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 8,
    "guide": "Hãy khoanh phần test trước và để riêng đến cuối. Các lượt thử mô hình chỉ được dùng phần dữ liệu còn lại."
  },
  {
    "id": "2.14",
    "label": "BT 2.14",
    "topic": "validation",
    "prompt": "Trong các mô hình ứng viên, nên chọn theo tiêu chí nào?",
    "options": [
      {
        "text": "Validation error lớn nhất",
        "why": "Chọn lỗi xác thực lớn nhất sẽ ưu tiên ứng viên dự đoán sai nhiều nhất theo thước đo này."
      },
      {
        "text": "Training error lớn nhất",
        "why": "Lỗi huấn luyện lớn cho thấy chính dữ liệu học còn chưa được khớp tốt. Nó không bảo đảm dự báo tốt hơn ở mẫu mới."
      },
      {
        "text": "Validation error nhỏ nhất",
        "why": "Trong bài học, ba mô hình có lỗi xác thực lần lượt là 26, 5 và 30. Chọn mô hình thứ hai vì 5 nhỏ nhất. Nếu đề đổi sang độ chính xác thì chọn điểm lớn nhất."
      },
      {
        "text": "Test error lớn nhất",
        "why": "Thử các ứng viên trên test sẽ dùng mất tập đánh giá cuối. Hơn nữa, lỗi lớn là kết quả kém."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 8,
    "guide": "Đề so **sai số**, nên giá trị nhỏ tốt hơn. Cần đo trên những mẫu chưa dùng để khớp từng ứng viên."
  },
  {
    "id": "2.15",
    "label": "BT 2.15",
    "topic": "validation",
    "prompt": "Trong K-fold cross-validation, dữ liệu được chia thành gì?",
    "options": [
      {
        "text": "2 phần",
        "why": "Hai phần chỉ đúng nếu K = 2. Đừng nhầm hai vai trò học và xác thực với số phần đã chia."
      },
      {
        "text": "3 phần",
        "why": "Ba phần có thể gợi đến train, validation, test. Trong K-fold, test cuối nằm ngoài vòng chia này."
      },
      {
        "text": "K phần có kích thước bằng hoặc gần bằng nhau",
        "why": "Chia thành K phần gần đều để các lượt đánh giá có quy mô gần nhau. Ví dụ minh họa, 102 mẫu chia 5 phần có thể là 21, 21, 20, 20, 20."
      },
      {
        "text": "N phần ngẫu nhiên",
        "why": "Nếu N là số mẫu, chia thành N phần mỗi phần một mẫu là trường hợp đặc biệt K = N."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 8,
    "guide": "Fold là một phần dữ liệu. Mỗi mẫu thuộc đúng một phần và sẽ được giữ lại để xác thực đúng một lượt trong một vòng K-fold."
  },
  {
    "id": "2.16",
    "label": "BT 2.16",
    "topic": "validation",
    "prompt": "Mỗi lượt K-fold để chọn cấu hình sử dụng dữ liệu thế nào?",
    "options": [
      {
        "text": "Train toàn bộ",
        "why": "Học trên toàn bộ sẽ khiến cả mẫu dùng đo lỗi cũng đã được thấy. Có thể học lại trên toàn bộ phần phát triển sau khi chốt cấu hình."
      },
      {
        "text": "Một fold làm validation",
        "why": "Với 100 mẫu và K = 5, một fold gồm 20 mẫu làm validation. Mô hình học từ 4 × 20 = 80 mẫu còn lại."
      },
      {
        "text": "Một fold làm test cuối cùng",
        "why": "Điểm của fold giữ lại còn dùng để chọn cấu hình. Vì thế fold này đóng vai trò xác thực, khác với test cuối."
      },
      {
        "text": "Không cần validation",
        "why": "Nếu không để phần nào ra ngoài thì chỉ đo được lỗi học, mất mục đích kiểm tra chéo."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 8,
    "guide": "Trong một lượt, dành một phần để đo lỗi và dùng K − 1 phần còn lại để học. Lượt sau đổi phần giữ lại."
  },
  {
    "id": "2.17",
    "label": "BT 2.17",
    "topic": "validation",
    "prompt": "Cross-validation đặc biệt hữu ích khi nào?",
    "options": [
      {
        "text": "Có rất nhiều dữ liệu",
        "why": "Khi dữ liệu dồi dào, một tập xác thực riêng đã có thể đủ lớn. Huấn luyện K lần còn tốn thêm chi phí."
      },
      {
        "text": "Dữ liệu ít",
        "why": "Khi ít dữ liệu, một lần chia dễ cho kết quả phụ thuộc vào vài mẫu. Lấy trung bình K lượt giúp giảm lệ thuộc đó mà mỗi lượt vẫn học trên phần lớn dữ liệu nếu K đủ lớn."
      },
      {
        "text": "Không có nhiễu",
        "why": "Dữ liệu có nhiễu vẫn cần ước lượng lỗi trên mẫu mới. Kiểm tra chéo không đòi hỏi mọi quan sát đều chính xác."
      },
      {
        "text": "Chỉ có một đặc trưng",
        "why": "Một hay nhiều đặc trưng đều chia được theo hàng. Điều chi phối lợi ích ở đây là số mẫu có sẵn."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 8,
    "guide": "Kiểm tra chéo giúp tận dụng mẫu. Mỗi mẫu có lúc dùng để đo lỗi và có lúc dùng để huấn luyện, ở các lượt khác nhau."
  },
  {
    "id": "2.18",
    "label": "BT 2.18",
    "topic": "phat",
    "prompt": "Regularization nhằm mục đích chính gì?",
    "options": [
      {
        "text": "Tăng lượng dữ liệu",
        "why": "Ridge có thể áp dụng ngay trên cùng số hàng bằng cách phạt bình phương trọng số. Không có mẫu mới nào được tạo."
      },
      {
        "text": "Giảm độ phức tạp hiệu dụng",
        "why": "Hạn chế độ lớn trọng số giúp dự đoán bớt nhạy với từng đặc trưng. Đó là giảm độ phức tạp hiệu dụng ngay cả khi số hệ số vẫn như cũ."
      },
      {
        "text": "Tăng số tham số",
        "why": "Thêm tham số thường mở rộng khả năng khớp. LASSO còn có thể kéo một số hệ số về hẳn 0."
      },
      {
        "text": "Loại bỏ training set",
        "why": "Vẫn cần tập học để biết dự báo có sát đích hay không. Nếu chỉ phạt trọng số, nghiệm toàn 0 có thể thắng dù dự báo rất tệ."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 9,
    "guide": "Regularization là đặt thêm ràng buộc hoặc chi phí để mô hình khó chạy theo những dao động nhỏ của tập học."
  },
  {
    "id": "2.19",
    "label": "BT 2.19",
    "topic": "phat",
    "prompt": "Trong early stopping, khi nào nên dừng?",
    "options": [
      {
        "text": "Khi test error giảm",
        "why": "Dùng test để quyết định dừng khiến đánh giá cuối bị ảnh hưởng bởi lựa chọn thời điểm."
      },
      {
        "text": "Khi epoch bằng 0",
        "why": "Ở epoch 0 chưa có quá trình học để biết khi nào mô hình bắt đầu bám nhiễu."
      },
      {
        "text": "Khi training error tăng",
        "why": "Lỗi học có thể tiếp tục giảm ngay khi lỗi xác thực đã tăng. Chờ lỗi học tăng dễ bỏ qua thời điểm tốt nhất."
      },
      {
        "text": "Khi validation error có xu hướng tăng",
        "why": "Với dãy lỗi xác thực 8 → 5 → 3 → 3,4 → 4, mốc tốt nhất là lượt 3. Nếu sau số lượt chờ quy định vẫn không cải thiện, dừng và khôi phục trọng số ở mốc đó."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 9,
    "guide": "Dừng sớm nhằm giữ mô hình ở thời điểm dự báo tốt nhất trên tập xác thực. Một epoch là một lượt học qua tập huấn luyện."
  },
  {
    "id": "2.20",
    "label": "BT 2.20",
    "topic": "phat",
    "prompt": "Regularized loss tối ưu điều gì?",
    "options": [
      {
        "text": "Chỉ training error",
        "why": "Chỉ tối thiểu hóa lỗi học tương ứng với bỏ số hạng phạt. Mô hình có thể dùng trọng số rất lớn để khớp nhiễu."
      },
      {
        "text": "Chỉ số hạng phạt",
        "why": "Chỉ tối thiểu hóa mức phạt Ridge sẽ đưa các hệ số bị phạt về 0, bất kể quan hệ giữa x và y."
      },
      {
        "text": "Loss dữ liệu kết hợp với số hạng phạt",
        "why": "Ta tối thiểu hóa $L + \\lambda R$, với L là lỗi dữ liệu, R là mức phạt và λ điều khiển sức phạt. Tăng λ làm một mức tăng R trở nên đắt hơn."
      },
      {
        "text": "Tăng số feature",
        "why": "Thêm đặc trưng là đổi dữ liệu đầu vào. Ta vẫn có thể tối ưu hàm có phạt với nguyên bộ đặc trưng cũ."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 9,
    "guide": "Hàm mục tiêu cân nhắc hai chi phí, dự báo sai trên dữ liệu và dùng mô hình quá phức tạp."
  }
];
