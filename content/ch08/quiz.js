COURSE[8].quiz = [
  {
    "id": "3.17",
    "label": "BT 3.17",
    "topic": "nham-lan",
    "prompt": "Precision được tính bằng công thức nào?",
    "options": [
      {
        "text": "TP/(TP+FN)",
        "why": "Đây là recall, mẫu số là mọi ca dương thật."
      },
      {
        "text": "TP/(TP+FP)",
        "why": "Trong mọi dự đoán dương, lấy tỷ lệ thật sự dương."
      },
      {
        "text": "(TP+TN)/N",
        "why": "$(TP+TN)/N$ đếm cả hai lớp đúng, tức accuracy. Precision chỉ xét nhóm được dự đoán dương."
      },
      {
        "text": "TN/(TN+FP)",
        "why": "Đây là specificity, tỷ lệ nhận đúng âm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 12
  },
  {
    "id": "3.18",
    "label": "BT 3.18",
    "topic": "f1",
    "prompt": "F1-score là gì?",
    "options": [
      {
        "text": "Trung bình điều hòa của precision và recall",
        "why": "F1=2PR/(P+R), bị kéo xuống khi một trong hai nhỏ."
      },
      {
        "text": "Trung bình hình học",
        "why": "Trung bình nhân là $\\sqrt{PR}$. F1 dùng trung bình điều hòa nên có mẫu số P+R và tử số 2PR."
      },
      {
        "text": "Trung bình cộng",
        "why": "Sẽ là (P+R)/2, không phạt mất cân bằng như F1."
      },
      {
        "text": "Sai số trung bình",
        "why": "F1 là thước đo phân loại, không là trung bình phần dư."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 12
  },
  {
    "id": "dg01",
    "label": "ĐG 01",
    "topic": "nham-lan",
    "prompt": "Có 40 dương thật, mô hình báo dương 30 mẫu, trong đó đúng 24. FP và FN lần lượt là gì?",
    "options": [
      {
        "text": "16 và 6",
        "why": "Mẫu dương thật nhưng bị bỏ sót là FN=40−24=16. Số cảnh báo nhầm mới là FP=30−24=6."
      },
      {
        "text": "6 và 24",
        "why": "24 là số thật sự dương trong 30 cảnh báo, tức TP. Lấy tổng dương dự đoán hoặc tổng dương thật trừ TP mới ra hai loại lỗi."
      },
      {
        "text": "6 và 16",
        "why": "FP=30−24=6, FN=40−24=16."
      },
      {
        "text": "30 và 40",
        "why": "Đó là tổng dự đoán dương và tổng dương thật."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      21
    ]
  },
  {
    "id": "dg02",
    "label": "ĐG 02",
    "topic": "nham-lan",
    "prompt": "TP=18, FP=6, FN=12, TN=64. Accuracy bằng bao nhiêu?",
    "options": [
      {
        "text": "0,82",
        "why": "N=100, số đúng=18+64=82."
      },
      {
        "text": "0,75",
        "why": "18/24 dùng số dương dự đoán làm mẫu số, cho precision. Accuracy dùng toàn bộ 100 mẫu."
      },
      {
        "text": "0,60",
        "why": "18/30 dùng số dương thật làm mẫu số, cho recall. Accuracy còn phải tính các dự đoán âm đúng."
      },
      {
        "text": "0,64",
        "why": "Chỉ đếm TN=64 sẽ bỏ qua 18 dương đúng. Tổng dự đoán đúng phải là 64+18=82."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      20
    ]
  },
  {
    "id": "dg03",
    "label": "ĐG 03",
    "topic": "nham-lan",
    "prompt": "Khi mục tiêu là giảm ca bệnh bị bỏ sót, đại lượng nào cần ưu tiên theo dõi?",
    "options": [
      {
        "text": "Precision một mình",
        "why": "Đo độ tin cậy khi đã báo dương."
      },
      {
        "text": "Recall của lớp bệnh",
        "why": "Recall=TP/(TP+FN); ít bỏ sót làm tỷ lệ này cao."
      },
      {
        "text": "Chỉ tỷ lệ bệnh nền",
        "why": "Phụ thuộc dân số, không đo hiệu quả mô hình."
      },
      {
        "text": "Chỉ số chiều dữ liệu",
        "why": "Không đo số ca bỏ sót."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      22
    ]
  },
  {
    "id": "dg04",
    "label": "ĐG 04",
    "topic": "f1",
    "prompt": "Precision=0,8 và recall=0,5. F1 gần nhất với số nào?",
    "options": [
      {
        "text": "0,65",
        "why": "$(0.8+0.5)/2=0.65$ là trung bình cộng. F1 lấy trung bình điều hòa nên nhạy hơn với thành phần thấp."
      },
      {
        "text": "0,40",
        "why": "Tích PR chỉ bằng 0,4. Cần nhân 2 rồi chia cho P+R=1,3 mới có F1."
      },
      {
        "text": "0,615",
        "why": "2×0,8×0,5/(0,8+0,5)=0,8/1,3≈0,6154."
      },
      {
        "text": "0,80",
        "why": "Bằng riêng precision."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      24
    ]
  },
  {
    "id": "dg05",
    "label": "ĐG 05",
    "topic": "nham-lan",
    "prompt": "Có 990 âm, 10 dương. Mô hình luôn dự đoán âm. Nhận định đúng?",
    "options": [
      {
        "text": "Recall dương bằng 1",
        "why": "Không phát hiện ca dương nào."
      },
      {
        "text": "Có 10 FP",
        "why": "10 mẫu dương bị bỏ sót là FN."
      },
      {
        "text": "Accuracy bằng 0,01",
        "why": "Mười dương bị bỏ sót trong 1.000 mẫu tạo tỷ lệ sai 1%. Accuracy là phần bù, bằng 99%."
      },
      {
        "text": "Accuracy 99% nhưng recall dương bằng 0",
        "why": "Đúng 990/1000, còn TP/(TP+FN)=0/10."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      13,
      20
    ]
  },
  {
    "id": "dg06",
    "label": "ĐG 06",
    "topic": "macro",
    "prompt": "Micro-precision nhiều lớp được tính thế nào?",
    "options": [
      {
        "text": "Cộng TP và FP của mọi lớp rồi tính tỷ lệ",
        "why": "Micro-P=ΣTP/(ΣTP+ΣFP), mỗi quyết định đóng góp một lần."
      },
      {
        "text": "Lấy trung bình precision từng lớp",
        "why": "Tính precision riêng theo từng lớp rồi lấy trung bình là macro. Micro gộp cả tử và mẫu theo lớp trước khi chia."
      },
      {
        "text": "Chọn precision lớp ít nhất",
        "why": "Đây là chỉ số theo một lớp."
      },
      {
        "text": "Nhân mọi precision",
        "why": "Không phải phép gộp micro."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      23
    ]
  },
  {
    "id": "dg07",
    "label": "ĐG 07",
    "topic": "macro",
    "prompt": "Hai lớp có recall 0,90 và 0,30. Macro-recall là bao nhiêu?",
    "options": [
      {
        "text": "0,90",
        "why": "Chỉ xét lớp thứ nhất."
      },
      {
        "text": "0,60",
        "why": "(0,90+0,30)/2=0,60, mỗi lớp có trọng lượng bằng nhau."
      },
      {
        "text": "0,27",
        "why": "Đây là tích hai recall."
      },
      {
        "text": "Phải biết số mẫu từng lớp mới tính được",
        "why": "Chỉ cần số mẫu cho cách trung bình có trọng số."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      23
    ]
  },
  {
    "id": "dg08",
    "label": "ĐG 08",
    "topic": "macro",
    "prompt": "Trong phân loại đơn nhãn, mỗi mẫu được dự đoán đúng một lớp, tính trên toàn bộ lớp. Micro-F1 bằng gì?",
    "options": [
      {
        "text": "Luôn bằng macro-F1",
        "why": "Macro cho mỗi lớp trọng lượng như nhau."
      },
      {
        "text": "Bằng số lớp chia số mẫu",
        "why": "Không liên quan số đúng."
      },
      {
        "text": "Bằng accuracy",
        "why": "Mỗi mẫu sai tạo một FP và một FN khi gộp, nên micro-P=micro-R=số đúng/N."
      },
      {
        "text": "Luôn bằng 1",
        "why": "Chỉ đúng khi mọi mẫu đúng."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      23
    ]
  },
  {
    "id": "dg09",
    "label": "ĐG 09",
    "topic": "chia",
    "prompt": "Tập 200 mẫu chia hold-out 75% train, 25% test. Có bao nhiêu mẫu test?",
    "options": [
      {
        "text": "50",
        "why": "200×0,25=50, còn 150 để train."
      },
      {
        "text": "150",
        "why": "75% × 200 = 150 là phần train. Test là 25% còn lại, tương ứng 50 mẫu."
      },
      {
        "text": "25",
        "why": "Lẫn tỷ lệ phần trăm với số lượng."
      },
      {
        "text": "75",
        "why": "Không phải phần tư của 200."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      8
    ]
  },
  {
    "id": "dg10",
    "label": "ĐG 10",
    "topic": "chia",
    "prompt": "Dữ liệu có 5% dương, nên dùng stratified split khi nào và vì sao?",
    "options": [
      {
        "text": "Để mỗi tập có đúng 50% dương",
        "why": "Phân tầng cố giữ tỷ lệ gốc."
      },
      {
        "text": "Để đưa cùng quan sát vào cả hai tập",
        "why": "Hai tập phải rời nhau."
      },
      {
        "text": "Khi cần giữ gần 5% dương ở cả train/test",
        "why": "Giảm nguy cơ một tập thiếu hẳn lớp hiếm do chia ngẫu nhiên."
      },
      {
        "text": "Để tăng số mẫu dương gốc",
        "why": "Phân tầng không sinh thêm mẫu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      10
    ]
  },
  {
    "id": "dg11",
    "label": "ĐG 11",
    "topic": "chia",
    "prompt": "Repeated hold-out khác K-fold chuẩn ở điểm nào?",
    "options": [
      {
        "text": "Không cần chia train/test",
        "why": "Mỗi lượt vẫn phải chia."
      },
      {
        "text": "Mỗi mẫu chắc chắn làm test đúng một lần",
        "why": "Đây là tính chất một chu kỳ K-fold."
      },
      {
        "text": "Không thể lấy trung bình điểm qua lượt",
        "why": "Có thể tổng hợp các điểm."
      },
      {
        "text": "Tập test của các lần chia độc lập có thể chồng nhau",
        "why": "Một mẫu có thể nhiều lần hoặc chưa từng được kiểm tra."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      13,
      11
    ]
  },
  {
    "id": "dg12",
    "label": "ĐG 12",
    "topic": "chia",
    "prompt": "N=120 và K=6 chia đều. Mỗi lượt CV có bao nhiêu mẫu train và validation?",
    "options": [
      {
        "text": "20 train, 100 validation",
        "why": "Một fold 20 mẫu đóng vai validation, năm fold còn lại gồm 100 mẫu đóng vai train, nên phải giữ đúng thứ tự."
      },
      {
        "text": "100 train, 20 validation",
        "why": "Một fold có 120/6=20, năm fold kia có 100."
      },
      {
        "text": "120 train, 20 validation",
        "why": "Trùng dữ liệu nếu train cả 120."
      },
      {
        "text": "100 train, 6 validation",
        "why": "Số 6 đếm số fold. Số mẫu trong một fold là 120/6=20, khác số lần fit."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      12
    ]
  },
  {
    "id": "dg13",
    "label": "ĐG 13",
    "topic": "chia",
    "prompt": "LOOCV với 40 quan sát cần fit bao nhiêu lần cho một cấu hình?",
    "options": [
      {
        "text": "40",
        "why": "Mỗi lượt giữ một mẫu, học trên 39 mẫu khác."
      },
      {
        "text": "39",
        "why": "Đây là số mẫu train mỗi lượt."
      },
      {
        "text": "1",
        "why": "Chỉ đúng cho hold-out đơn."
      },
      {
        "text": "1600",
        "why": "Không phải tích số mẫu với số lượt."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      13
    ]
  },
  {
    "id": "dg14",
    "label": "ĐG 14",
    "topic": "chon",
    "prompt": "Muốn chọn C của SVM và báo cáo test đáng tin cậy, chọn quy trình nào?",
    "options": [
      {
        "text": "Thử mọi C trên test rồi báo điểm cao nhất",
        "why": "Dùng test để chọn gây lạc quan."
      },
      {
        "text": "Chọn C bằng validation/CV trong train, khóa cấu hình rồi đánh giá test",
        "why": "Tập test giữ vai trò ngoài toàn bộ quyết định."
      },
      {
        "text": "Chọn C ngẫu nhiên sau khi đọc lỗi test nhiều lần",
        "why": "Test đã ảnh hưởng quyết định."
      },
      {
        "text": "Fit scaler trên toàn bộ dữ liệu trước khi chia",
        "why": "Thống kê test đã rò vào tiền xử lý."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      17
    ]
  },
  {
    "id": "dg15",
    "label": "ĐG 15",
    "topic": "chon",
    "prompt": "Trong K-fold, StandardScaler cần được fit ở đâu?",
    "options": [
      {
        "text": "Trên toàn bộ dữ liệu trước khi tạo fold",
        "why": "Lộ thống kê của fold giữ lại."
      },
      {
        "text": "Chỉ trên fold validation",
        "why": "Sử dụng dữ liệu dành cho đánh giá để fit."
      },
      {
        "text": "Riêng trên phần train của từng lượt",
        "why": "Dùng cùng mean và scale đó để transform fold validation."
      },
      {
        "text": "Fit độc lập cả train và validation",
        "why": "Hai tập có quy ước khác nhau và validation tự cung cấp thống kê."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      17
    ]
  },
  {
    "id": "dg16",
    "label": "ĐG 16",
    "topic": "chon",
    "prompt": "Phân biệt model selection và model assessment như thế nào?",
    "options": [
      {
        "text": "Cả hai đều là chọn điểm train cao nhất",
        "why": "Không đo khả năng tổng quát."
      },
      {
        "text": "Assessment luôn làm trước selection trên test",
        "why": "Nếu dùng kết quả test để chọn thì đánh giá bị thiên lệch."
      },
      {
        "text": "Selection chỉ chọn số mẫu",
        "why": "Có thể chọn loại mô hình hoặc siêu tham số."
      },
      {
        "text": "Selection chọn cấu hình, assessment ước lượng hiệu năng quy trình đã chọn",
        "why": "Có thể dùng test độc lập hoặc vòng ngoài của nested CV cho assessment."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      13,
      17
    ]
  },
  {
    "id": "dg17",
    "label": "ĐG 17",
    "topic": "duong-hoc",
    "prompt": "Ở đường cong train/validation, train accuracy rất cao còn validation thấp; khoảng cách thu hẹp khi tăng mẫu. Diễn giải hợp lý?",
    "options": [
      {
        "text": "Chắc chắn do learning rate bằng 0",
        "why": "Dữ kiện không chỉ ra η."
      },
      {
        "text": "Có dấu hiệu phương sai cao, thêm dữ liệu có thể giúp",
        "why": "Train tốt hơn nhiều so với dữ liệu giữ lại, gap thu hẹp theo cỡ mẫu."
      },
      {
        "text": "Mô hình đã đạt hiệu năng hoàn hảo",
        "why": "Điểm validation thấp cho thấy mô hình chưa tổng quát tốt trên đánh giá ngoài train, dù điểm train cao."
      },
      {
        "text": "Đồ thị chứng minh nhân quả cho mọi bộ dữ liệu",
        "why": "Chỉ phản ánh thí nghiệm đang xét."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      28
    ]
  },
  {
    "id": "dg18",
    "label": "ĐG 18",
    "topic": "duong-hoc",
    "prompt": "Cả train và validation accuracy đều thấp, gần nhau và đã bão hòa. Điều gì đáng thử đầu tiên?",
    "options": [
      {
        "text": "Xem lại đặc trưng hoặc tăng năng lực mô hình, rồi kiểm tra validation",
        "why": "Mẫu hình gợi ý bias cao nếu nhãn và quy trình đánh giá đáng tin."
      },
      {
        "text": "Giảm năng lực mô hình mạnh hơn ngay",
        "why": "Có thể làm thiếu khớp nặng hơn."
      },
      {
        "text": "Chọn mô hình theo test qua nhiều lần",
        "why": "Gây thiên lệch đánh giá."
      },
      {
        "text": "Kết luận thêm dữ liệu chắc chắn đạt 100%",
        "why": "Đồ thị không cho bảo đảm này."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      28
    ]
  }
];
