COURSE[7].quiz = [
  {
    "id": "8.1",
    "label": "BT 8.1",
    "topic": "ket-hop",
    "prompt": "Ý tưởng chính của ensemble learning là gì?",
    "options": [
      {
        "text": "Chỉ dùng một mô hình phức tạp",
        "why": "Một cây dù rất sâu vẫn chỉ cho một ý kiến. Độ phức tạp của riêng nó không tạo nên một tổ hợp."
      },
      {
        "text": "Kết hợp nhiều mô hình con để cải thiện dự đoán",
        "why": "Ba cây hồi quy của bài học cho 8, 10, 12. Lấy trung bình được 10, hai độ lệch ngược chiều đã bù nhau. Với nhãn lớp có thể dùng bỏ phiếu."
      },
      {
        "text": "Tăng số đặc trưng",
        "why": "Thêm cột là đổi cách mô tả đầu vào. Nhiều mô hình vẫn có thể kết hợp dù dùng cùng danh sách đặc trưng."
      },
      {
        "text": "Giảm tập huấn luyện để tránh quá khớp",
        "why": "Rút bớt hàng chỉ tạo tập nhỏ hơn. Muốn thành học kết hợp còn phải huấn luyện nhiều mô hình và phối hợp kết quả."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 34,
    "guide": "Học kết hợp dùng nhiều dự đoán cho cùng một mẫu rồi ghép chúng thành một kết quả. Lợi ích lớn hơn khi các mô hình không cùng sai theo một kiểu."
  },
  {
    "id": "8.2",
    "label": "BT 8.2",
    "topic": "bootstrap",
    "prompt": "Bootstrapping chuẩn với tập N quan sát là gì?",
    "options": [
      {
        "text": "Lấy mẫu không hoàn lại",
        "why": "Rút N lần không hoàn lại từ N mẫu sẽ lấy đủ mỗi mẫu đúng một lần. Khi ấy chỉ thứ tự thay đổi."
      },
      {
        "text": "Lấy ngẫu nhiên N lần có hoàn lại",
        "why": "Ví dụ minh họa, từ A, B, C, D có thể rút B, B, D, A. Vẫn có 4 lượt nhưng B lặp và C vắng, đúng cơ chế bootstrap."
      },
      {
        "text": "Thêm nhiễu vào mẫu",
        "why": "Thêm nhiễu làm biến đổi giá trị quan sát. Bootstrap chỉ rút lại các hàng có sẵn, kể cả khi gặp lại cùng hàng."
      },
      {
        "text": "Chuẩn hóa dữ liệu",
        "why": "Chuẩn hóa đổi thang đo của cột. Bootstrap thay tần suất xuất hiện của các hàng trong tập rút."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 34,
    "guide": "Một lần rút có hoàn lại nghĩa là ghi nhận mẫu rồi đặt nó lại vào tập trước lượt rút kế tiếp."
  },
  {
    "id": "8.3",
    "label": "BT 8.3",
    "topic": "bootstrap",
    "prompt": "Xác suất một mẫu gốc vắng khỏi bootstrap kích thước n khi n lớn gần bằng bao nhiêu?",
    "options": [
      {
        "text": "0,5",
        "why": "0,5 có thể là xác suất bỏ qua một mẫu trong **một** lượt rút từ hai mẫu. Đề yêu cầu vắng trong cả n lượt khi n lớn."
      },
      {
        "text": "0,632",
        "why": "0,632 ≈ 1 − 0,368 là xác suất xuất hiện ít nhất một lần. Đây là biến cố đối của điều đề hỏi."
      },
      {
        "text": "0,368",
        "why": "Xác suất vắng là $(1-1/n)^n$. Khi n lớn, giá trị tiến tới 1/e ≈ 0,367879, làm tròn thành 0,368. Với n = 4 mới chỉ được 81/256 ≈ 0,3164."
      },
      {
        "text": "0,1",
        "why": "Ví dụ minh họa, nếu có 10 mẫu thì 0,1 là xác suất rút trúng một mẫu xác định trong một lần. Để vắng cả 10 lần phải tính 0,9¹⁰ ≈ 0,349."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 34,
    "guide": "Cố định một mẫu gốc. Một lần rút đều tránh mẫu đó với xác suất (n − 1)/n. Vì có hoàn lại, ta nhân n xác suất như thế."
  },
  {
    "id": "8.4",
    "label": "BT 8.4",
    "topic": "ket-hop",
    "prompt": "Trong bagging, các mô hình con được huấn luyện thế nào?",
    "options": [
      {
        "text": "Tuần tự trên lỗi mô hình trước",
        "why": "Huấn luyện để sửa lỗi của mô hình trước tạo quan hệ phụ thuộc giữa các vòng. Đó là ý tưởng boosting."
      },
      {
        "text": "Độc lập trên đúng cùng một tập mẫu",
        "why": "Nếu dùng đúng cùng các hàng với cùng số lần lặp và cùng thuật toán tất định, các mô hình sẽ cho kết quả giống nhau. Bagging chủ động rút lại mẫu."
      },
      {
        "text": "Độc lập về quy trình trên các mẫu bootstrap khác nhau",
        "why": "Mỗi mô hình học riêng trên một lần rút có hoàn lại. Các tập có thể trùng nhiều hàng, nhưng quy trình học không phụ thuộc lỗi của nhau nên có thể chạy song song."
      },
      {
        "text": "Đồng thời chia sẻ trọng số",
        "why": "Mỗi cây tự chọn phép chia và lưu kết quả ở lá của mình. Việc kết hợp diễn ra ở đầu ra, không cần chia sẻ trọng số trong lúc học."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 35,
    "guide": "Trong bagging, mỗi mô hình có bộ dữ liệu rút lại riêng. Không cần đợi mô hình trước dự đoán xong mới biết phải học gì."
  },
  {
    "id": "8.5",
    "label": "BT 8.5",
    "topic": "ket-hop",
    "prompt": "Bagging hiệu quả nhất trong giảm thành phần sai số nào?",
    "options": [
      {
        "text": "Bias",
        "why": "Bias là độ lệch có hệ thống. Nếu mọi cây đều đánh giá thấp một mức gần như nhau, lấy trung bình vẫn bị thấp."
      },
      {
        "text": "Variance",
        "why": "Những cây nhạy với dữ liệu thường lệch theo các hướng khác nhau. Lấy trung bình giúp các dao động bù nhau, nhất là khi lỗi giữa các cây ít tương quan."
      },
      {
        "text": "Nhiễu bất khả quy",
        "why": "Nhiễu bất khả quy là phần ngẫu nhiên còn lại dù đã biết quan hệ thật với đầu vào. Thêm cây không tạo ra thông tin đang thiếu."
      },
      {
        "text": "Bias và variance bằng nhau",
        "why": "Độ lệch chung có thể gần như giữ nguyên trong khi dao động giảm nhiều. Không có quy tắc hai phần giảm bằng nhau."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35,
    "guide": "Hãy tưởng tượng thay tập học rồi dự đoán lại cùng một điểm. Độ dao động giữa các lần dự đoán gọi là phương sai (variance)."
  },
  {
    "id": "8.6",
    "label": "BT 8.6",
    "topic": "rung",
    "prompt": "Random Forest chọn ngẫu nhiên tập đặc trưng ở mỗi nút để làm gì?",
    "options": [
      {
        "text": "Tăng accuracy mỗi cây",
        "why": "Giới hạn ứng viên đôi lúc còn buộc một cây bỏ qua biến tốt nhất. Độ chính xác riêng từng cây chưa chắc tăng."
      },
      {
        "text": "Giảm tương quan giữa các cây",
        "why": "Bốc lại nhóm đặc trưng ở mỗi nút giúp các cây khám phá cách chia khác nhau. Khi dự đoán bớt biến động cùng chiều, lấy trung bình giảm dao động tốt hơn."
      },
      {
        "text": "Giảm bắt buộc số cây",
        "why": "Số cây do người huấn luyện đặt riêng. Thử ít biến ở một nút vẫn có thể dùng rừng 500 cây."
      },
      {
        "text": "Chỉ nhằm dự đoán nhanh hơn",
        "why": "Thử ít biến giúp giảm việc tìm phép chia khi học. Lúc dự đoán, mỗi nút đã có sẵn câu hỏi nên không phải thử lại các biến."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35,
    "guide": "Nếu luôn có một biến rất mạnh để chọn, nhiều cây dễ hỏi cùng một câu ở gần gốc và lặp lại cùng kiểu dự đoán."
  },
  {
    "id": "8.7",
    "label": "BT 8.7",
    "topic": "rung",
    "prompt": "Thường thử bao nhiêu đặc trưng ở một nút của Random Forest phân loại với p biến?",
    "options": [
      {
        "text": "p",
        "why": "Thử đủ p biến bỏ mất bước lấy ngẫu nhiên một tập con đặc trưng. Các cây dễ cùng chọn biến mạnh nhất."
      },
      {
        "text": "Khoảng √p",
        "why": "Quy tắc thường dùng là khoảng √p. Ví dụ minh họa, p = 100 thì bốc 10 biến để xét ở nút hiện tại rồi có thể bốc lại ở nút sau."
      },
      {
        "text": "Luôn log₂p",
        "why": "log₂p là một cấu hình có thể thử. Chữ “luôn” sai vì số biến ứng viên là tham số điều chỉnh được."
      },
      {
        "text": "p/3",
        "why": "p/3 thường gặp trong quy tắc kinh nghiệm cho rừng hồi quy. Đề đang hỏi quy tắc phổ biến của phân loại."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35,
    "guide": "Đề hỏi số biến **ứng viên ở một nút** của rừng phân loại. Sau khi thử chúng, nút thường chỉ chọn một biến để chia."
  },
  {
    "id": "8.8",
    "label": "BT 8.8",
    "topic": "rung",
    "prompt": "Ước lượng lỗi out-of-bag được tính bằng cách nào?",
    "options": [
      {
        "text": "Lỗi train của toàn bộ rừng",
        "why": "Nếu dùng toàn bộ rừng để dự đoán lại tập học, nhiều cây đã thấy chính mẫu cần chấm. Lỗi khi đó dễ thấp quá mức."
      },
      {
        "text": "Tập dữ liệu không được dùng trong một lần bootstrap",
        "why": "B xác định đúng những hàng ngoài túi của **một cây**. Còn thiếu bước dự đoán từng hàng bằng các cây phù hợp và so với nhãn thật."
      },
      {
        "text": "Với mỗi quan sát, chỉ dùng các cây đã bỏ nó khỏi bootstrap để dự đoán",
        "why": "Với mỗi mẫu, chọn các cây không rút trúng nó, gộp dự đoán rồi so với đích thật. Tổng hợp lỗi trên các mẫu có dự đoán OOB. Với 500 cây và tập lớn, mỗi mẫu có trung bình khoảng 500 × 0,368 = 184 cây như vậy."
      },
      {
        "text": "Dùng một kỹ thuật chọn đặc trưng",
        "why": "Chọn đặc trưng là chọn cột để chia nút. OOB xét hàng nào vắng khi huấn luyện một cây."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 35,
    "note": "B mô tả tập OOB của một mẫu bootstrap. Đề luyện làm rõ rằng câu hỏi hướng đến phương pháp ước lượng lỗi, tương ứng C trong bảng in.",
    "guide": "Out-of-bag (OOB) nghĩa là nằm ngoài mẫu rút của một cây. Muốn ước lượng lỗi, phải xét riêng cây nào chưa học từng quan sát."
  },
  {
    "id": "8.9",
    "label": "BT 8.9",
    "topic": "ket-hop",
    "prompt": "Trong bagging hồi quy, dự đoán cuối thường là gì?",
    "options": [
      {
        "text": "Trung vị",
        "why": "Trung vị là số giữa sau khi sắp. Ví dụ minh họa, với 8, 10, 15 thì trung vị là 10, còn trung bình là 33/3 = 11. Hai cách có thể khác nhau."
      },
      {
        "text": "Trung bình các dự đoán thành phần",
        "why": "Cộng các dự báo cùng đơn vị rồi chia số mô hình. Với 8, 10, 12 của bài học, ta được (8 + 10 + 12)/3 = 10."
      },
      {
        "text": "Biểu quyết đa số",
        "why": "Biểu quyết đa số hợp với nhãn rời rạc. Khi mỗi cây cho một giá trị số khác nhau, có thể không có số nào giành đa số."
      },
      {
        "text": "Dự đoán cây đầu",
        "why": "Dùng riêng cây đầu sẽ bỏ hai dự báo còn lại. Chỉ cần đổi thứ tự cây đã có thể đổi kết quả."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 35,
    "guide": "Đích hồi quy là số. Bagging chuẩn cho mỗi mô hình một phần đóng góp bằng nhau vào dự đoán cuối."
  },
  {
    "id": "8.10",
    "label": "BT 8.10",
    "topic": "ada",
    "prompt": "Các mô hình boosting được huấn luyện thế nào?",
    "options": [
      {
        "text": "Độc lập",
        "why": "Nếu học độc lập, mô hình sau không biết mẫu nào vừa bị phân sai hay dự đoán còn thiếu bao nhiêu."
      },
      {
        "text": "Song song hoàn toàn",
        "why": "Có thể tính song song một số việc trong một vòng. Nhưng vòng kế tiếp phải chờ kết quả hiện tại để biết mục tiêu mới."
      },
      {
        "text": "Tuần tự, mô hình sau sửa lỗi hoặc phần còn thiếu của tổ hợp hiện tại",
        "why": "AdaBoost tăng sức ảnh hưởng của mẫu khó. Gradient Boosting học phần cần điều chỉnh của dự báo hiện tại. Cả hai đều thêm mô hình theo thứ tự."
      },
      {
        "text": "Trên cùng một bootstrap bắt buộc",
        "why": "Rút mẫu có hoàn lại là cách phổ biến để tạo các tập học cho bagging. Boosting có thể dùng nguyên tập và chỉ đổi trọng số hoặc đích cần khớp."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 35,
    "guide": "Boosting xây dần một bộ dự đoán. Muốn biết mô hình mới cần sửa gì, trước hết phải xem tổ hợp hiện tại đang sai ở đâu."
  },
  {
    "id": "8.11",
    "label": "BT 8.11",
    "topic": "ada",
    "prompt": "Trong AdaBoost, sau mỗi vòng đại lượng nào được cập nhật để học vòng sau?",
    "options": [
      {
        "text": "Nhãn thật",
        "why": "Nhãn thật vẫn là căn cứ chấm sai. Đổi nhãn theo dự đoán sẽ làm mất chính thông tin cần dùng để sửa lỗi."
      },
      {
        "text": "Trọng số các mẫu huấn luyện",
        "why": "Tăng trọng số mẫu sai, giảm trọng số mẫu đúng rồi chuẩn hóa tổng về 1. Với lỗi 0,1, trước chuẩn hóa mẫu sai nhân 3, mẫu đúng nhân 1/3 nên tỷ lệ trọng số giữa chúng tăng gấp 9."
      },
      {
        "text": "Số đặc trưng",
        "why": "Mỗi mẫu vẫn được mô tả bằng các cột cũ. Thuật toán đổi mức quan trọng của từng hàng."
      },
      {
        "text": "Hàm mất mát",
        "why": "Giá trị lỗi có thể đổi theo dự đoán, nhưng không cần định nghĩa lại hàm mất mát ở từng vòng. Chính phân bố trọng số mẫu được cập nhật."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36,
    "guide": "Sau một vòng AdaBoost, một mẫu bị dự đoán sai cần có ảnh hưởng lớn hơn khi học bộ phân loại tiếp theo."
  },
  {
    "id": "8.12",
    "label": "BT 8.12",
    "topic": "ada",
    "prompt": "Với α=½ ln((1−ε)/ε) và ε=0,1, α xấp xỉ bao nhiêu?",
    "options": [
      {
        "text": "0",
        "why": "α = 0 đòi ln của tỷ số bằng 0, tức phần đúng bằng phần sai. Khi đó ε = 0,5."
      },
      {
        "text": "1,1",
        "why": "Với ε = 0,1, ta có (1 − 0,1)/0,1 = 9. Vì ln 9 ≈ 2,1972 nên α ≈ 2,1972/2 = 1,0986, làm tròn một chữ số thập phân được 1,1."
      },
      {
        "text": "2,2",
        "why": "2,2 là kết quả gần đúng ở bước ln 9. Công thức còn hệ số ½ phía trước log."
      },
      {
        "text": "0,5",
        "why": "0,5 là hệ số nhân với ln 9. Muốn kết quả đúng bằng 0,5 thì log phải bằng 1, trong khi ln 9 lớn hơn 2."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36,
    "guide": "ε là tỷ lệ lỗi có trọng số ở vòng hiện tại. Tính tỷ số phần đúng trên phần sai trước, rồi lấy log tự nhiên và nhân một nửa."
  },
  {
    "id": "8.13",
    "label": "BT 8.13",
    "topic": "ada",
    "prompt": "Điều kiện để thêm một weak learner có trọng số dương trong AdaBoost nhị phân?",
    "options": [
      {
        "text": "ε>0,5",
        "why": "Nếu lỗi lớn hơn một nửa và nhỏ hơn 1 thì phần đúng ít hơn phần sai. Log của tỷ số nhỏ hơn 1 sẽ âm."
      },
      {
        "text": "ε<0,5",
        "why": "Giải 1 − ε > ε được ε < 0,5. B nêu đúng ngưỡng trên. Để áp dụng công thức hữu hạn cần thêm ε > 0. Nếu lỗi bằng 0 như bài cây một nút phân đúng hết, hãy dừng sớm."
      },
      {
        "text": "ε=1",
        "why": "Với ε = 1, phần đúng bằng 0. Log của 0 không xác định nên không thể có phiếu dương hữu hạn."
      },
      {
        "text": "Không phụ thuộc ε",
        "why": "Trọng số được tính từ chính tỷ lệ lỗi có trọng số. Ví dụ minh họa, ε = 0,5 cho α = 0, còn ε = 0,1 cho α ≈ 1,1."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36,
    "guide": "Weak learner là bộ phân loại thành phần, có thể chỉ tốt hơn đoán ngẫu nhiên một chút. Muốn trọng số phiếu α dương và hữu hạn, tỷ số (1 − ε)/ε trong log tự nhiên phải lớn hơn 1 và ε phải dương."
  },
  {
    "id": "8.14",
    "label": "BT 8.14",
    "topic": "gradient-boost",
    "prompt": "Gradient Boosting khác AdaBoost cơ bản ở đâu?",
    "options": [
      {
        "text": "Dùng bagging",
        "why": "Bagging huấn luyện riêng các mô hình trên nhiều tập rút lại. Cả hai phương pháp đề hỏi đều xây tổ hợp tuần tự."
      },
      {
        "text": "Khớp hướng giảm của hàm mất mát; với bình phương là phần dư",
        "why": "Cây mới khớp âm đạo hàm của lỗi theo dự đoán hiện tại. Với ½(y − F)², đạo hàm là F − y nên hướng giảm là y − F, tức phần còn thiếu."
      },
      {
        "text": "Chỉ dùng hồi quy",
        "why": "Đổi hàm mất mát cho phù hợp với nhãn lớp thì Gradient Boosting cũng dùng được cho phân loại."
      },
      {
        "text": "Không điều chỉnh trọng số",
        "why": "Cụm “không điều chỉnh trọng số” không mô tả mục tiêu cây mới. Đóng góp của cây còn có thể được nhân với một hệ số bước học."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36,
    "guide": "Xem mô hình sau nhận nhiệm vụ gì. AdaBoost cơ bản nhấn mạnh các mẫu sai bằng trọng số. Gradient Boosting tính hướng cần sửa từ hàm mất mát."
  },
  {
    "id": "8.15",
    "label": "BT 8.15",
    "topic": "gradient-boost",
    "prompt": "Với squared loss, cây mới trong Gradient Boosting khớp gì?",
    "options": [
      {
        "text": "Nhãn y ban đầu ở mọi vòng",
        "why": "Khớp lại toàn bộ y rồi cộng vào F sẽ tính lặp phần mô hình cũ đã giải thích. Chỉ khi F bằng 0 thì phần dư mới bằng y."
      },
      {
        "text": "Trọng số mẫu",
        "why": "Trọng số mẫu cho biết mẫu nào quan trọng hơn. Nó chưa cho biết dự báo ở mẫu đó phải tăng hay giảm bao nhiêu."
      },
      {
        "text": "Phần dư y−F trước đó",
        "why": "Từ y = (5, 8) và F = (4, 6), tính y − F = (1, 2). Nếu cây khớp đúng hai phần dư và tốc độ học là 0,1 thì hai dự báo mới lần lượt là 4 + 0,1 = 4,1 và 6 + 0,2 = 6,2."
      },
      {
        "text": "Đặc trưng ngẫu nhiên",
        "why": "Có thể chọn ngẫu nhiên một số đặc trưng làm đầu vào. Đích cần khớp vẫn được tính từ sai số dự báo hiện tại."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 36,
    "guide": "Phần dư là chênh lệch còn lại sau các cây đã học. Nếu dự đoán F đang thấp hơn y, cây mới cần đề xuất một mức tăng."
  },
  {
    "id": "8.16",
    "label": "BT 8.16",
    "topic": "rung",
    "prompt": "Vì sao rừng thường ít quá khớp hơn một cây sâu?",
    "options": [
      {
        "text": "Vì dùng ít cây hơn",
        "why": "So với một cây đơn lẻ, rừng dùng nhiều cây hơn. Lợi ích đến từ cách gộp chúng."
      },
      {
        "text": "Trung bình nhiều cây và ngẫu nhiên hóa giảm phương sai",
        "why": "Rút lại mẫu và chọn ngẫu nhiên đặc trưng làm các cây bớt cùng sai. Trung bình dự đoán số hoặc gộp phiếu phân lớp giúp một cây quá nhạy ít chi phối kết quả."
      },
      {
        "text": "Vì luôn dùng mọi đặc trưng tại mỗi nút",
        "why": "Thử mọi biến ở mọi nút có thể khiến các cây đều chọn cùng biến mạnh. Lấy tập con ngẫu nhiên mới giúp tạo khác biệt."
      },
      {
        "text": "Vì luôn cắt tỉa tất cả cây",
        "why": "Rừng vẫn có thể dùng các cây mọc sâu. Giảm dao động bằng phối hợp không đòi từng cây đều được cắt tỉa."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 36,
    "guide": "Cây sâu có thể đổi dự đoán mạnh khi chỉ thay vài mẫu học. Rừng giảm độ nhạy đó bằng cách phối hợp các cây có cách chia khác nhau."
  },
  {
    "id": "8.17",
    "label": "BT 8.17",
    "topic": "gradient-boost",
    "prompt": "XGBoost là cải tiến của họ nào?",
    "options": [
      {
        "text": "Random Forest",
        "why": "Random Forest xây các cây có thể học độc lập. Cây kế tiếp của XGBoost dạng boosting cần biết dự đoán đã tích lũy."
      },
      {
        "text": "Bagging",
        "why": "Bagging lấy trung bình hoặc bỏ phiếu từ các mô hình riêng. XGBoost cộng từng phần hiệu chỉnh nối tiếp."
      },
      {
        "text": "Gradient Boosting",
        "why": "XGBoost thuộc Gradient Boosting. Ngoài độ dốc, nó còn dùng độ cong của lỗi. Với tổng đạo hàm G = −6, tổng đạo hàm bậc hai H = 3 và mức phạt λ = 1, giá trị lá là −G/(H + λ) = 6/4 = 1,5."
      },
      {
        "text": "AdaBoost",
        "why": "AdaBoost cũng thêm mô hình tuần tự nhưng cách cơ bản tăng trọng số các mẫu phân sai và tính phiếu từ tỷ lệ lỗi. XGBoost dùng độ dốc và độ cong của hàm mất mát để xác định mức sửa ở mỗi lá."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 36,
    "guide": "Hãy xác định cây mới được thêm bằng tiêu chí gì. XGBoost dùng đạo hàm của lỗi tại dự đoán hiện tại và thêm chi phí phạt độ phức tạp."
  },
  {
    "id": "8.18",
    "label": "BT 8.18",
    "topic": "rung",
    "prompt": "Lỗi OOB có thể đảm nhiệm vai trò nào khi ước lượng lỗi tổng quát?",
    "options": [
      {
        "text": "Thay tập train",
        "why": "Mỗi cây vẫn phải học từ mẫu rút của nó. Các hàng vắng mặt chỉ đảm nhiệm vai trò đánh giá cho những cây đó."
      },
      {
        "text": "Ước lượng hiệu năng ngoài mẫu như một tập giữ lại nội bộ",
        "why": "Gộp dự đoán ngoài túi theo từng mẫu rồi đo lỗi sẽ cho ước lượng nội bộ về khả năng dự đoán mẫu mới. Nếu dùng nó nhiều lần để chọn cấu hình, vẫn nên có đánh giá cuối độc lập."
      },
      {
        "text": "Thay dữ liệu thô",
        "why": "Muốn tính OOB vẫn cần đặc trưng để dự đoán và nhãn thật để đối chiếu. Một con số lỗi không thay thế được dữ liệu."
      },
      {
        "text": "Thay ma trận nhầm lẫn",
        "why": "Ma trận nhầm lẫn chỉ rõ lớp nào hay bị nhận nhầm thành lớp nào. Có thể lập ma trận ấy từ dự đoán OOB, còn một tỷ lệ lỗi chung không chứa đủ chi tiết đó."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 37,
    "guide": "Cây nào chưa rút trúng một hàng thì có thể dự đoán hàng ấy như một mẫu chưa thấy. Đó là cơ sở dùng lỗi ngoài túi (OOB)."
  },
  {
    "id": "8.19",
    "label": "BT 8.19",
    "topic": "rung",
    "prompt": "Xu hướng thường gặp khi tăng số cây của Random Forest đủ lớn?",
    "options": [
      {
        "text": "Overfit nhanh chỉ vì thêm cây",
        "why": "Thêm một cây vào phép lấy trung bình khác với cho một cây mọc sâu hơn để nhớ thêm ngoại lệ. Chỉ tăng số cây chưa đủ để kết luận quá khớp nhanh."
      },
      {
        "text": "Lỗi OOB luôn tăng",
        "why": "Lỗi ngoài túi có thể dao động, nhất là khi còn ít cây bỏ một mẫu ra ngoài. Không có lý do buộc mỗi cây mới làm lỗi tăng."
      },
      {
        "text": "Lỗi tổng quát thường giảm rồi ổn định",
        "why": "Ban đầu nhiều dự báo bù dao động cho nhau nên lỗi thường giảm. Về sau phần sai chung giữa các cây vẫn còn, nên lợi ích nhỏ dần và lỗi thường ổn định."
      },
      {
        "text": "Phương sai tổ hợp tăng mạnh",
        "why": "Nếu các dự đoán độc lập và cùng phương sai, trung bình B cây có phương sai bằng phương sai một cây chia B. Tương quan dương làm lợi ích nhỏ lại chứ không mặc nhiên gây tăng mạnh."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 37,
    "guide": "Giữ cố định cách xây từng cây. Khi rừng lớn dần, đóng góp của mỗi cây mới vào trung bình ngày càng nhỏ."
  },
  {
    "id": "8.20",
    "label": "BT 8.20",
    "topic": "ket-hop",
    "prompt": "Base learner có bias thấp và variance cao. Bagging chủ yếu giúp gì?",
    "options": [
      {
        "text": "Giảm riêng bias",
        "why": "Độ lệch có hệ thống vốn đã thấp. Nếu các mô hình cùng lệch một lượng, lấy trung bình vẫn giữ lượng lệch đó."
      },
      {
        "text": "Tăng bias để giảm variance bắt buộc",
        "why": "Không bắt buộc phải làm từng cây đơn giản hơn. Ta vẫn có thể dùng cây sâu rồi giảm dao động bằng cách gộp dự đoán."
      },
      {
        "text": "Giảm variance, bias thường gần giữ nguyên",
        "why": "Ví dụ minh họa, nếu đích là 10, ba dự báo 8, 10, 12 lệch −2, 0, 2. Trung bình vẫn là 10 và hai độ lệch trái dấu bù nhau. Đó là lý do bagging chủ yếu giảm phương sai."
      },
      {
        "text": "Tăng cả bias và variance",
        "why": "Ngay trong trường hợp mọi cây cho dự đoán giống hệt, lấy trung bình chỉ trả lại dự đoán cũ. Không có cơ chế bắt buộc cả độ lệch lẫn phương sai tăng."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 37,
    "guide": "Mô hình gốc có bias thấp nghĩa là xét trung bình đã gần đích, nhưng variance cao nghĩa là dự đoán từng lần học còn dao động nhiều."
  }
];
