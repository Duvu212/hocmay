COURSE[1].quiz = [
  {
    "id": "1.1",
    "label": "BT 1.1",
    "topic": "hoc",
    "prompt": "Theo Tom Mitchell, điều gì giúp chương trình cải thiện hiệu năng trên nhiệm vụ T?",
    "options": [
      {
        "text": "Tăng số lõi CPU",
        "why": "Thêm lõi CPU có thể rút ngắn thời gian xử lý ảnh. Nếu quy tắc nhận dạng giữ nguyên, máy vẫn có thể nhận sai đúng những ảnh cũ."
      },
      {
        "text": "Tăng dung lượng RAM",
        "why": "RAM lớn hơn giúp chứa nhiều ảnh hơn. Chỉ lưu thêm ảnh trong bộ nhớ chưa làm thay đổi cách phân loại."
      },
      {
        "text": "Kinh nghiệm E thu thập từ dữ liệu",
        "why": "Khi học từ ảnh đã gắn nhãn, chương trình điều chỉnh cách nhận dạng. Ví dụ minh họa, nếu độ chính xác tăng từ 90% lên 92% trên cùng bộ ảnh kiểm tra nhờ luyện thêm, ta thấy tác dụng của E."
      },
      {
        "text": "Lập trình thêm câu lệnh if–else",
        "why": "Với if–else do người viết bổ sung, chính người lập trình đã chỉ ra cách xử lý mới. Muốn gọi là học, chương trình phải tự rút ra điều chỉnh từ kinh nghiệm."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 3,
    "guide": "Hãy giữ nguyên nhiệm vụ T và cách đo hiệu năng P. Điều cần tìm là kinh nghiệm E nào giúp chương trình làm T tốt hơn."
  },
  {
    "id": "1.2",
    "label": "BT 1.2",
    "topic": "kieu-hoc",
    "prompt": "Dự đoán giá cổ phiếu bằng một con số thuộc loại bài toán nào?",
    "options": [
      {
        "text": "Phân loại nhị phân",
        "why": "Phân loại nhị phân trả lời một câu có hai khả năng, chẳng hạn giá tăng hay không tăng. Ta vẫn chưa biết giá cụ thể."
      },
      {
        "text": "Phân loại đa lớp",
        "why": "Chia giá thành ba mức thấp, vừa, cao mới tạo ra ba lớp. Mỗi mức có thể chứa nhiều mức giá khác nhau."
      },
      {
        "text": "Hồi quy",
        "why": "Hồi quy dự đoán giá trị số. Ví dụ minh họa, dự báo 52.000 đồng mỗi cổ phiếu cho phép đo sai số bằng đồng."
      },
      {
        "text": "Phân cụm",
        "why": "Phân cụm nhóm các cổ phiếu có diễn biến gần nhau. Biết mã nhóm chưa cho ta giá cần dự báo."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 3,
    "guide": "Hãy hỏi đầu ra có ý nghĩa gì. Giá là một đại lượng đo được, nên độ chênh giữa hai giá trị dự đoán cũng có ý nghĩa."
  },
  {
    "id": "1.3",
    "label": "BT 1.3",
    "topic": "kieu-hoc",
    "prompt": "Dữ liệu huấn luyện trong học có giám sát gồm gì?",
    "options": [
      {
        "text": "Chỉ các vector đặc trưng",
        "why": "Vector đặc trưng là dãy số mô tả mẫu. Chỉ biết diện tích và số phòng thì chưa có giá thật để kiểm tra dự báo."
      },
      {
        "text": "Các cặp đặc trưng và nhãn",
        "why": "Mỗi cặp gồm x mô tả mẫu và y là đích cần dự đoán. Ví dụ minh họa, với từng căn nhà, ghép diện tích và số phòng với giá bán của chính căn đó."
      },
      {
        "text": "Các nhãn sinh ngẫu nhiên",
        "why": "Gán nhãn ngẫu nhiên vẫn tạo được cặp số, nhưng phá mất mối liên hệ cần học giữa mẫu và đích thật."
      },
      {
        "text": "Không cần dữ liệu",
        "why": "Thiếu dữ liệu thì không có trường hợp mẫu nào để so dự đoán với đáp án và sửa mô hình."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 3,
    "guide": "Trong lúc học, mô hình phải biết câu trả lời mong muốn cho từng đầu vào để đối chiếu với dự đoán."
  },
  {
    "id": "1.4",
    "label": "BT 1.4",
    "topic": "kieu-hoc",
    "prompt": "Nhận định nào đúng về học không giám sát?",
    "options": [
      {
        "text": "Mọi dữ liệu phải có nhãn",
        "why": "Bắt buộc có nhãn cho từng mẫu là yêu cầu của cách học có giám sát đầy đủ."
      },
      {
        "text": "Mục tiêu là dự đoán nhãn đã biết",
        "why": "Học dự đoán nhãn đích từ những mẫu có đáp án cần sự giám sát. Một nhóm tự tìm được chưa chắc trùng với nhãn người dùng quan tâm."
      },
      {
        "text": "Tìm cấu trúc ẩn trong dữ liệu chưa gắn nhãn",
        "why": "Cấu trúc ẩn có thể là các nhóm khách có hành vi giao dịch gần nhau. Thuật toán phát hiện nhóm dù ngân hàng chưa đặt tên nhóm trước."
      },
      {
        "text": "Luôn kém hơn học có giám sát",
        "why": "“Luôn kém hơn” đòi hỏi một thước đo chung. Khám phá nhóm khách và dự báo gian lận giải quyết hai nhiệm vụ khác nhau."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 3,
    "guide": "Xét tín hiệu có sẵn khi huấn luyện. Nếu dữ liệu chỉ cho biết đặc điểm của từng mẫu, ta vẫn có thể tìm những mẫu giống nhau."
  },
  {
    "id": "1.5",
    "label": "BT 1.5",
    "topic": "kieu-hoc",
    "prompt": "K-means thuộc nhóm thuật toán nào?",
    "options": [
      {
        "text": "Có giám sát – hồi quy",
        "why": "Tâm là một vector số, nhưng thuật toán không học từ một cột giá trị đích như hồi quy."
      },
      {
        "text": "Có giám sát – phân loại",
        "why": "Mã cụm trông giống nhãn lớp. Điểm phân biệt là mã ấy được tạo khi chạy, còn phân loại có giám sát nhận nhãn mẫu từ trước."
      },
      {
        "text": "Không giám sát – phân cụm",
        "why": "Các mẫu tự gom quanh K tâm theo khoảng cách. Như vậy ta tìm nhóm mà không cần biết đáp án cho từng mẫu."
      },
      {
        "text": "Học tăng cường",
        "why": "Học tăng cường cần hành động và phản hồi thưởng hoặc phạt từ môi trường. Gán theo khoảng cách đến tâm không có bước ấy."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 3,
    "guide": "K-means lặp hai việc, gán mẫu cho tâm gần nhất rồi tính lại tâm bằng trung bình các mẫu trong nhóm."
  },
  {
    "id": "1.6",
    "label": "BT 1.6",
    "topic": "bayes",
    "prompt": "Định lý Bayes dùng để làm gì?",
    "options": [
      {
        "text": "Tính khoảng cách Euclid",
        "why": "Khoảng cách Euclid đo độ xa bằng căn tổng bình phương chênh lệch tọa độ. Nó không cho biết xác suất một giả thuyết."
      },
      {
        "text": "Ước lượng xác suất hậu nghiệm từ bằng chứng mới",
        "why": "Với giả thuyết H và bằng chứng E có xác suất dương, $P(H\\mid E)=P(E\\mid H)P(H)/P(E)$. Trong bài học, 20% thư là rác. Có 60% thư rác chứa “mua”, còn tỷ lệ chứa từ đó trong toàn bộ thư là 20%. Khi thấy “mua”, xác suất thư rác là (0,6 × 0,2)/0,2 = 0,6."
      },
      {
        "text": "Tối thiểu hóa MSE",
        "why": "MSE là trung bình bình phương sai số dự đoán. Tìm tham số để giảm lỗi ấy là bài toán tối ưu."
      },
      {
        "text": "Nhân hai ma trận lớn",
        "why": "Nhân ma trận ghép hàng với cột để tính tổng các tích. Công thức Bayes liên hệ các xác suất, dùng được ngay cả với một biến cố đơn giản."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 3,
    "guide": "Hậu nghiệm là xác suất của giả thuyết sau khi đã xét bằng chứng. Bayes cho cách cập nhật từ xác suất ban đầu."
  },
  {
    "id": "1.9",
    "label": "BT 1.9",
    "topic": "bayes",
    "prompt": "Làm mượt Laplace trong Naive Bayes có mục đích gì?",
    "options": [
      {
        "text": "Tăng tốc huấn luyện",
        "why": "Cộng số đếm giả vẫn phải thống kê từ. Mục đích là làm ước lượng bớt cực đoan khi ít dữ liệu."
      },
      {
        "text": "Tránh xác suất bằng 0 cho từ chưa xuất hiện trong một lớp",
        "why": "Làm mượt Laplace nghĩa là cộng 1 vào số lần gặp **mỗi** từ trong từ vựng ở từng lớp. Ví dụ minh họa, với 100 lượt từ trong lớp và từ vựng gồm 20 từ, từ chưa gặp ở lớp này có xác suất (0 + 1)/(100 + 20) = 1/120."
      },
      {
        "text": "Giảm số chiều vector",
        "why": "Mỗi từ vẫn có một tọa độ sau khi cộng 1. Muốn giảm chiều phải bỏ hoặc kết hợp các tọa độ."
      },
      {
        "text": "Đưa dữ liệu về phân phối chuẩn",
        "why": "Xác suất được điều chỉnh để tổng vẫn là 1. Điều đó không buộc tần suất từ có hình chuông của phân phối chuẩn."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 4,
    "guide": "Naive Bayes nhân các xác suất của từ trong từng lớp. Nếu một từ chưa từng xuất hiện trong thư rác, một thừa số bằng 0 sẽ làm cả tích bằng 0, dù các từ khác đều gợi ý thư rác."
  },
  {
    "id": "1.10",
    "label": "BT 1.10",
    "topic": "vector",
    "prompt": "Theo quy ước mỗi hàng là một mẫu, ma trận X có kích thước m × n nghĩa là gì?",
    "options": [
      {
        "text": "m mẫu, mỗi mẫu có n đặc trưng",
        "why": "Mỗi hàng mô tả một mẫu qua n giá trị. Có m hàng nên ta có m mẫu, mỗi mẫu n đặc trưng."
      },
      {
        "text": "n mẫu, mỗi mẫu có m đặc trưng",
        "why": "Cách đếm này phù hợp nếu mỗi cột chứa một mẫu. Đề đã quy ước mẫu nằm theo hàng."
      },
      {
        "text": "m đặc trưng và n nhãn",
        "why": "Các cột của X chứa đặc trưng đầu vào. Nhãn cần dự đoán thường nằm trong vector y riêng."
      },
      {
        "text": "m lớp và n mẫu",
        "why": "Số lớp phải đếm từ các nhãn phân biệt. Hai tập có cùng kích thước X vẫn có thể có số lớp khác nhau."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 4,
    "guide": "Đọc kích thước theo thứ tự hàng rồi cột. Hãy thử chỉ vào một hàng và đếm xem nó mô tả bao nhiêu đối tượng."
  },
  {
    "id": "1.12",
    "label": "BT 1.12",
    "topic": "kieu-hoc",
    "prompt": "Thuật toán nào học có giám sát?",
    "options": [
      {
        "text": "K-means",
        "why": "K-means dùng khoảng cách tới tâm cụm. Đổi tên các lớp thật mà giữ tọa độ sẽ không đổi các khoảng cách ấy."
      },
      {
        "text": "PCA",
        "why": "PCA tìm hướng mà dữ liệu trải rộng nhất bằng phương sai của đặc trưng. Phép tính đó chỉ cần X."
      },
      {
        "text": "Cây quyết định phân loại",
        "why": "Cây phân loại xem các nhãn trong mỗi nhánh có bớt lẫn lộn sau khi chia hay không. Phải có nhãn lúc học mới đếm được từng lớp."
      },
      {
        "text": "DBSCAN",
        "why": "DBSCAN đếm các điểm lân cận để tìm vùng đông điểm. Nó có thể phát hiện cụm mà chưa biết nhãn."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 4,
    "guide": "Tìm thuật toán phải xem nhãn thật mới đánh giá được cách chia dữ liệu."
  },
  {
    "id": "1.13",
    "label": "BT 1.13",
    "topic": "kieu-hoc",
    "prompt": "Khi nào học bán giám sát phù hợp nhất?",
    "options": [
      {
        "text": "Tất cả các mẫu đều có nhãn",
        "why": "Khi mọi mẫu đã có nhãn, có thể dùng trực tiếp toàn bộ các cặp đầu vào và đích để học có giám sát."
      },
      {
        "text": "Một phần nhỏ có nhãn, phần lớn chưa có nhãn",
        "why": "Ví dụ minh họa, bác sĩ đã đọc 100 ảnh trong kho 10.000 ảnh. Ta có thể dùng 100 nhãn làm căn cứ và khai thác cấu trúc của 9.900 ảnh còn lại."
      },
      {
        "text": "Hoàn toàn không có nhãn",
        "why": "Nếu không có một nhãn nào thì thiếu phần giám sát. Tìm nhóm tự nhiên lúc này là học không giám sát."
      },
      {
        "text": "Học thử và sai với môi trường",
        "why": "Thử hành động rồi nhận thưởng hoặc phạt là học tăng cường. Cách gọi này dựa vào phản hồi sau hành động."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 4,
    "guide": "“Bán giám sát” nghĩa là dùng cả mẫu có đáp án lẫn mẫu chưa có đáp án để học cùng một nhiệm vụ."
  },
  {
    "id": "1.14",
    "label": "BT 1.14",
    "topic": "vector",
    "prompt": "Điều gì thuận lợi cho tích vô hướng của hai vector nhận giá trị dương lớn?",
    "options": [
      {
        "text": "Càng khác hướng",
        "why": "Khi góc tăng từ 0° đến 180°, cosin giảm từ 1 đến −1. Hai vector ngược hướng cho tích âm dù rất dài."
      },
      {
        "text": "Vuông góc",
        "why": "Góc vuông có cosin bằng 0. Với (3, 4) và (4, −3), ta được 3 × 4 + 4 × (−3) = 0."
      },
      {
        "text": "Gần cùng hướng và có độ dài lớn",
        "why": "Gần cùng hướng thì cosin gần 1 nên giữ được gần trọn tích hai độ dài. Ví dụ minh họa, (3, 4) nhân vô hướng với chính nó cho 9 + 16 = 25."
      },
      {
        "text": "Một vector bằng 0",
        "why": "Vector 0 có mọi tọa độ bằng 0. Từng tích thành phần đều bằng 0, dù vector kia dài đến đâu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 5,
    "guide": "Tích vô hướng bằng tích hai độ dài nhân cosin của góc giữa hai vector khác 0. Muốn giá trị dương lớn, cần xét cả góc lẫn độ dài."
  },
  {
    "id": "1.15",
    "label": "BT 1.15",
    "topic": "vector",
    "prompt": "Chuẩn L2 của một vector đo đại lượng nào?",
    "options": [
      {
        "text": "Tổng các phần tử",
        "why": "Cộng trực tiếp 3 + 4 được 7. Cách cộng này còn có thể triệt tiêu các tọa độ trái dấu của một vector khác 0."
      },
      {
        "text": "Độ dài Euclid",
        "why": "Bình phương từng tọa độ, cộng rồi lấy căn. Với (3, 4), độ dài là √(3² + 4²) = √25 = 5."
      },
      {
        "text": "Phần tử lớn nhất",
        "why": "Chỉ lấy phần tử lớn nhất sẽ bỏ qua đóng góp của các tọa độ khác. Với (3, 4) ta chỉ được 4."
      },
      {
        "text": "Số phần tử khác 0",
        "why": "Đếm tọa độ khác 0 cho kết quả 2 cả với (3, 4) lẫn (30, 40), dù vector sau dài gấp mười."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 5,
    "guide": "Chuẩn L2 là khoảng cách từ điểm biểu diễn vector tới gốc tọa độ. Hãy dùng định lý Pythagore."
  },
  {
    "id": "1.16",
    "label": "BT 1.16",
    "topic": "bayes",
    "prompt": "Trong lọc thư rác, P(“mua” ∣ Spam) biểu thị gì?",
    "options": [
      {
        "text": "Xác suất một email là spam",
        "why": "P(Spam) là tỷ lệ thư rác trong toàn bộ hộp thư, trước khi xét từ “mua”."
      },
      {
        "text": "Xác suất từ “mua” trong email bất kỳ",
        "why": "P(“mua”) gộp cả thư thường lẫn thư rác. Đề đã giới hạn nhóm xét ở thư rác."
      },
      {
        "text": "Xác suất thấy từ “mua” khi đã biết thư là spam",
        "why": "Mẫu số chỉ gồm thư rác. Trong ví dụ của bài học, 20 thư rác có 12 thư chứa “mua”, nên tỷ lệ cần tìm là 12/20 = 0,6."
      },
      {
        "text": "Xác suất thư là spam sau khi thấy từ “mua”",
        "why": "P(Spam ∣ “mua”) lấy tất cả thư chứa “mua” làm mẫu số. Hai xác suất có thể tình cờ bằng nhau nhưng trả lời hai câu hỏi khác nhau."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 5,
    "guide": "Đọc phần bên phải dấu ∣ trước để xác định nhóm thư được xét. Sau đó mới đếm biến cố bên trái."
  },
  {
    "id": "1.17",
    "label": "BT 1.17",
    "topic": "hoc",
    "prompt": "Ứng dụng nào không điển hình cho học máy?",
    "options": [
      {
        "text": "Nhận dạng khuôn mặt",
        "why": "Nhận dạng khuôn mặt có thể học đặc điểm từ ảnh mẫu để nhận ra cùng người ở ảnh mới. Đây là ứng dụng điển hình, nên loại A."
      },
      {
        "text": "Dịch tự động văn bản",
        "why": "Hệ dịch tự động có thể học cách chọn từ theo ngữ cảnh từ các cặp câu song ngữ. Đây là ứng dụng quen thuộc của học máy, nên loại B."
      },
      {
        "text": "Biên dịch bằng cách tra từ điển thủ công",
        "why": "Tra thủ công chỉ lấy nghĩa đã ghi trong từ điển. Không có bước nào học từ các bản dịch trước, nên chọn C khi đề hỏi cách làm không điển hình cho học máy."
      },
      {
        "text": "Phát hiện giao dịch gian lận",
        "why": "Phát hiện gian lận có thể học từ những giao dịch đã xác minh để cảnh báo giao dịch mới. D cũng là ứng dụng điển hình nên không chọn."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 5,
    "guide": "Đề hỏi ứng dụng **không điển hình**. Hãy tìm cách làm chỉ thực hiện quy tắc có sẵn mà không cần học từ ví dụ."
  },
  {
    "id": "1.19",
    "label": "BT 1.19",
    "topic": "kieu-hoc",
    "prompt": "Mục tiêu chính của giảm chiều dữ liệu là gì?",
    "options": [
      {
        "text": "Tăng số lượng đặc trưng",
        "why": "Thêm đặc trưng làm biểu diễn rộng hơn. Đó là hướng ngược với việc nén thông tin."
      },
      {
        "text": "Giảm số chiều, giữ thông tin quan trọng, có thể giảm nhiễu",
        "why": "Giảm chiều tìm biểu diễn ít tọa độ mà vẫn giữ phần thông tin cần thiết. Ví dụ minh họa, nếu các điểm gần một đường thẳng, vị trí dọc đường có thể đủ, còn dao động nhỏ ngang đường có thể là nhiễu."
      },
      {
        "text": "Gom dữ liệu thành cụm",
        "why": "Phân cụm trả về nhóm của từng mẫu. Mẫu vẫn có thể được lưu bằng đủ các tọa độ ban đầu."
      },
      {
        "text": "Chuyển hồi quy thành phân loại",
        "why": "Giá cần dự đoán vẫn là số tiền dù ta nén đặc trưng căn nhà. Muốn chuyển thành phân loại phải đổi đích thành các mức giá."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 5,
    "guide": "Hãy đếm số tọa độ cần dùng để mô tả **mỗi mẫu** trước và sau biến đổi."
  },
  {
    "id": "1.20",
    "label": "BT 1.20",
    "topic": "bayes",
    "prompt": "Phát biểu nào đúng về Naive Bayes?",
    "options": [
      {
        "text": "Giả định các đặc trưng phụ thuộc lẫn nhau",
        "why": "Mô hình bỏ qua sự phụ thuộc giữa các đặc trưng khi đã biết lớp. Ngoài đời chúng vẫn có thể liên quan, khiến giả thiết chỉ gần đúng."
      },
      {
        "text": "Không thể dùng cho văn bản",
        "why": "Lọc thư rác là phản ví dụ. Có thể học tần suất từng từ trong thư rác và thư thường rồi dùng chúng để phân loại thư mới."
      },
      {
        "text": "Dùng Bayes và giả định độc lập có điều kiện theo lớp",
        "why": "Khi đã cố định lớp, mô hình coi các đặc trưng độc lập nên nhân các xác suất riêng. Sau đó dùng Bayes để so xác suất các lớp khi đã thấy dữ liệu."
      },
      {
        "text": "Là thuật toán học không giám sát",
        "why": "Muốn đếm từ riêng trong thư rác và thư thường phải biết lớp của thư huấn luyện. Bộ phân loại này học có giám sát."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 5,
    "guide": "Điểm “ngây thơ” của Naive Bayes nằm ở giả thiết dùng để tính xác suất nhiều đặc trưng cùng xuất hiện trong một lớp."
  }
];
