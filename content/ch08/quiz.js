COURSE[8].quiz = [
  {
    "id": "3.17",
    "label": "BT 3.17",
    "topic": "nham-lan",
    "prompt": "Precision được tính bằng công thức nào?",
    "options": [
      {
        "text": "TP/(TP+FN)",
        "why": "FN là dương thật bị bỏ sót. TP + FN đếm tất cả dương thật nên tỷ lệ này là recall, tức mức tìm đủ các ca dương."
      },
      {
        "text": "TP/(TP+FP)",
        "why": "TP là báo dương đúng, FP là báo dương nhầm. Trong bài học, 18 lần đúng và 6 lần báo nhầm tạo 24 lần báo dương. Precision = 18/(18 + 6) = 0,75."
      },
      {
        "text": "(TP+TN)/N",
        "why": "Cộng cả TN, tức âm thật được báo âm, rồi chia tổng N cho accuracy. Nó tính cả hai loại dự đoán đúng."
      },
      {
        "text": "TN/(TN+FP)",
        "why": "TN + FP đếm tất cả mẫu thật sự âm. Tỷ lệ nhận ra đúng trong nhóm đó gọi là độ đặc hiệu."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 12,
    "guide": "Precision trả lời câu “Trong số những mẫu được báo dương, có bao nhiêu mẫu thật sự dương?”. Hãy khoanh cột dự đoán dương trước khi chia."
  },
  {
    "id": "3.18",
    "label": "BT 3.18",
    "topic": "f1",
    "prompt": "F1-score là gì?",
    "options": [
      {
        "text": "Trung bình điều hòa của precision và recall",
        "why": "Trung bình điều hòa là $2PR/(P+R)$. Với P = 0,75 và R = 0,60 trong bài học, F1 = 0,90/1,35 = 2/3 ≈ 0,667."
      },
      {
        "text": "Trung bình hình học",
        "why": "Trung bình hình học lấy căn của tích PR. Với 0,75 và 0,60 ta được √0,45 ≈ 0,671, khác với F1."
      },
      {
        "text": "Trung bình cộng",
        "why": "Trung bình cộng cho (0,75 + 0,60)/2 = 0,675. Nó không phạt sự chênh lệch giữa hai tỷ lệ mạnh như trung bình điều hòa."
      },
      {
        "text": "Sai số trung bình",
        "why": "Sai số trung bình thường càng thấp càng tốt. F1 là điểm chất lượng, đạt 1 khi vừa báo đúng hết vừa không bỏ sót ca dương."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 12,
    "guide": "F1 gộp độ tin cậy của các lần báo dương (precision P) và khả năng tìm đủ ca dương (recall R). Khi một tỷ lệ thấp, F1 bị kéo xuống."
  },
  {
    "id": "dg01",
    "label": "ĐG 01",
    "topic": "nham-lan",
    "prompt": "Có 40 dương thật, mô hình báo dương 30 mẫu, trong đó đúng 24. FP và FN lần lượt là gì?",
    "options": [
      {
        "text": "16 và 6",
        "why": "16 là số dương thật còn sót sau khi tìm được 24 trong 40, nên là FN. Đặt 16 trước đã đảo thứ tự FP và FN."
      },
      {
        "text": "6 và 24",
        "why": "6 báo nhầm là đúng, nhưng 24 là số tìm đúng. Ca đã được tìm đúng không thể đồng thời là ca bị bỏ sót."
      },
      {
        "text": "6 và 16",
        "why": "Trong 30 lần báo dương, FP = 30 − 24 = 6. Trong 40 ca thật, FN = 40 − 24 = 16. Đọc theo thứ tự đề được 6 và 16."
      },
      {
        "text": "30 và 40",
        "why": "30 và 40 là hai tổng đều còn chứa 24 mẫu đúng. Dùng cả hai tổng làm số lỗi sẽ tính nhầm phần chung."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      21
    ],
    "guide": "TP là 24 mẫu vừa thật sự dương vừa được báo dương. Trừ phần chung ấy khỏi từng tổng để tách báo nhầm (FP) và bỏ sót (FN)."
  },
  {
    "id": "dg02",
    "label": "ĐG 02",
    "topic": "nham-lan",
    "prompt": "TP=18, FP=6, FN=12, TN=64. Accuracy bằng bao nhiêu?",
    "options": [
      {
        "text": "0,82",
        "why": "Tổng N = 18 + 6 + 12 + 64 = 100. Có 18 + 64 = 82 dự đoán đúng nên accuracy = 82/100 = 0,82."
      },
      {
        "text": "0,75",
        "why": "0,75 = 18/(18 + 6) chỉ xét 24 lần báo dương. Đây là precision."
      },
      {
        "text": "0,60",
        "why": "0,60 = 18/(18 + 12) chỉ xét 30 ca dương thật. Đây là recall."
      },
      {
        "text": "0,64",
        "why": "0,64 = 64/100 mới đếm số âm đúng trên toàn tập. Còn thiếu 18 ca dương đúng ở tử số."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      20
    ],
    "guide": "Accuracy đếm mọi dự đoán đúng trên toàn bộ mẫu. TP là dương đúng, TN là âm đúng, còn FP và FN lần lượt là báo nhầm và bỏ sót."
  },
  {
    "id": "dg03",
    "label": "ĐG 03",
    "topic": "nham-lan",
    "prompt": "Khi mục tiêu là giảm ca bệnh bị bỏ sót, đại lượng nào cần ưu tiên theo dõi?",
    "options": [
      {
        "text": "Precision một mình",
        "why": "Precision chỉ xét những người đã được báo bệnh. Một hệ chỉ báo một ca và đúng ca đó có thể đạt precision 100% dù bỏ sót nhiều người khác."
      },
      {
        "text": "Recall của lớp bệnh",
        "why": "Recall chia số phát hiện đúng cho tổng số ca bệnh thật. Trong bài học, phát hiện 18 trên 30 ca cho recall 60%, còn 12/30 = 40% bị bỏ sót."
      },
      {
        "text": "Chỉ tỷ lệ bệnh nền",
        "why": "Tỷ lệ bệnh nền cho biết bệnh phổ biến đến đâu. Hai mô hình trên cùng dân số có cùng tỷ lệ nền nhưng có thể bỏ sót số ca rất khác nhau."
      },
      {
        "text": "Chỉ số chiều dữ liệu",
        "why": "Số chiều chỉ đếm đặc trưng của mỗi người. Muốn biết có bỏ sót hay không phải so dự đoán với chẩn đoán thật."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      22
    ],
    "guide": "Chọn người có bệnh làm lớp dương. Muốn theo dõi bỏ sót, hãy bắt đầu với **tất cả người thật sự có bệnh**."
  },
  {
    "id": "dg04",
    "label": "ĐG 04",
    "topic": "f1",
    "prompt": "Precision=0,8 và recall=0,5. F1 gần nhất với số nào?",
    "options": [
      {
        "text": "0,65",
        "why": "0,65 = (0,8 + 0,5)/2 là trung bình cộng. Khi hai tỷ lệ khác nhau, trung bình điều hòa nhỏ hơn số này."
      },
      {
        "text": "0,40",
        "why": "0,40 = 0,8 × 0,5 là tích PR. Còn thiếu hệ số 2 và phép chia cho tổng P + R."
      },
      {
        "text": "0,615",
        "why": "Tử số là 2 × 0,8 × 0,5 = 0,8. Mẫu số là 0,8 + 0,5 = 1,3. Chia được 0,61538… nên chọn 0,615."
      },
      {
        "text": "0,80",
        "why": "0,80 bằng precision ban đầu. Recall chỉ đạt 0,5 nên F1 phải nằm giữa hai giá trị, thấp hơn 0,8."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      24
    ],
    "guide": "Dùng trung bình điều hòa $F_1=2PR/(P+R)$, với P là precision và R là recall. Giữ đủ chữ số tới phép chia cuối."
  },
  {
    "id": "dg05",
    "label": "ĐG 05",
    "topic": "nham-lan",
    "prompt": "Có 990 âm, 10 dương. Mô hình luôn dự đoán âm. Nhận định đúng?",
    "options": [
      {
        "text": "Recall dương bằng 1",
        "why": "Recall dương bằng 1 đòi phát hiện đủ cả 10 ca dương. Mô hình chưa báo dương lần nào."
      },
      {
        "text": "Có 10 FP",
        "why": "FP là báo dương nhầm trên ca âm. Vì không có lần báo dương nào, FP = 0. Mười lỗi ở đây là FN, tức bỏ sót."
      },
      {
        "text": "Accuracy bằng 0,01",
        "why": "0,01 = 10/1.000 là tỷ lệ sai. Accuracy phải dùng số đúng ở tử số."
      },
      {
        "text": "Accuracy 99% nhưng recall dương bằng 0",
        "why": "Có 990 dự đoán đúng trên 1.000 nên accuracy = 0,99 = 99%. Nhưng số dương tìm được là 0 trên 10 nên recall dương = 0. Lớp đông đã che mất thất bại ở lớp hiếm."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      13,
      20
    ],
    "guide": "Mô hình chỉ trả lời “âm”. Hãy đếm riêng 990 ca âm được nhận đúng và 10 ca dương bị bỏ sót trước khi tính tỷ lệ."
  },
  {
    "id": "dg06",
    "label": "ĐG 06",
    "topic": "macro",
    "prompt": "Micro-precision nhiều lớp được tính thế nào?",
    "options": [
      {
        "text": "Cộng TP và FP của mọi lớp rồi tính tỷ lệ",
        "why": "Với mỗi lớp, TP đếm dự đoán đúng vào lớp ấy và FP đếm dự đoán nhầm vào đó. Micro-precision = ΣTP/(ΣTP + ΣFP), tức tổng số báo đúng chia tổng số đã báo."
      },
      {
        "text": "Lấy trung bình precision từng lớp",
        "why": "Tính precision riêng rồi lấy trung bình đều cho mỗi lớp cùng trọng số. Đó là macro-precision."
      },
      {
        "text": "Chọn precision lớp ít nhất",
        "why": "Chỉ xem lớp ít mẫu giúp khảo sát riêng lớp hiếm, nhưng bỏ qua mọi dự đoán ở những lớp khác."
      },
      {
        "text": "Nhân mọi precision",
        "why": "Nhân các tỷ lệ khiến chỉ một lớp có precision 0 cũng làm kết quả bằng 0, dù còn nhiều dự đoán đúng ở lớp khác."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      23
    ],
    "guide": "Micro cho mỗi lượt dự đoán một phần đóng góp như nhau. Hãy gộp số đếm trước, chia sau."
  },
  {
    "id": "dg07",
    "label": "ĐG 07",
    "topic": "macro",
    "prompt": "Hai lớp có recall 0,90 và 0,30. Macro-recall là bao nhiêu?",
    "options": [
      {
        "text": "0,90",
        "why": "0,90 chỉ phản ánh lớp thứ nhất. Chọn số này bỏ qua lớp thứ hai chỉ tìm được 30% số mẫu."
      },
      {
        "text": "0,60",
        "why": "Cộng hai recall rồi chia số lớp, (0,90 + 0,30)/2 = 1,20/2 = 0,60. Cả hai lớp ảnh hưởng ngang nhau."
      },
      {
        "text": "0,27",
        "why": "0,27 = 0,90 × 0,30 là tích hai tỷ lệ. Để lấy trung bình đều, phải cộng rồi chia cho 2."
      },
      {
        "text": "Phải biết số mẫu từng lớp mới tính được",
        "why": "Cỡ lớp cần khi gộp số ca theo micro. Với 90 và 10 mẫu như bài học, micro-recall là (81 + 3)/100 = 0,84, còn macro vẫn bằng 0,60."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      23
    ],
    "guide": "Macro cho mỗi lớp một phiếu ngang nhau. Recall của lớp là tỷ lệ mẫu thật thuộc lớp được mô hình tìm đúng."
  },
  {
    "id": "dg08",
    "label": "ĐG 08",
    "topic": "macro",
    "prompt": "Trong phân loại đơn nhãn, mỗi mẫu được dự đoán đúng một lớp, tính trên toàn bộ lớp. Micro-F1 bằng gì?",
    "options": [
      {
        "text": "Luôn bằng macro-F1",
        "why": "Macro-F1 lấy trung bình điểm F1 của từng lớp. Một lớp hiếm dự đoán rất kém có thể kéo macro xuống mạnh dù tổng số mẫu sai ít."
      },
      {
        "text": "Bằng số lớp chia số mẫu",
        "why": "Giữ nguyên số lớp và số mẫu rồi sửa một dự đoán sai thành đúng. Tỷ số này không đổi, trong khi điểm đánh giá phải tăng."
      },
      {
        "text": "Bằng accuracy",
        "why": "Gọi D là số đúng trên N mẫu. Gộp mọi lớp cho TP = D, FP = FN = N − D. Cả micro-precision lẫn micro-recall bằng D/N nên micro-F1 cũng bằng D/N, tức accuracy."
      },
      {
        "text": "Luôn bằng 1",
        "why": "Mỗi mẫu có một dự đoán chỉ bảo đảm đủ số lần trả lời. Muốn điểm bằng 1 còn phải trả lời đúng mọi mẫu."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      23
    ],
    "guide": "Mỗi mẫu có một nhãn thật và một nhãn dự báo. Một lần nhầm từ A sang B tạo đúng một ca bỏ sót ở A và một ca báo nhầm ở B."
  },
  {
    "id": "dg09",
    "label": "ĐG 09",
    "topic": "chia",
    "prompt": "Tập 200 mẫu chia hold-out 75% train, 25% test. Có bao nhiêu mẫu test?",
    "options": [
      {
        "text": "50",
        "why": "Test chiếm 25% nên có 200 × 25/100 = 50 mẫu. Kiểm tra lại, 150 mẫu học cộng 50 mẫu kiểm tra vừa đủ 200."
      },
      {
        "text": "150",
        "why": "150 = 200 × 0,75 là số mẫu dùng để học. Đổi sang phần kiểm tra cần lấy 200 − 150."
      },
      {
        "text": "25",
        "why": "25 là số phần trên mỗi 100. Có hai nhóm 100 mẫu nên phải lấy hai lần 25 mẫu."
      },
      {
        "text": "75",
        "why": "75 là tỷ lệ phần trăm của train. Nó vừa chỉ nhầm phần vừa chưa được đổi ra số mẫu trên tổng 200."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      8
    ],
    "guide": "Hold-out giữ riêng một phần dữ liệu để kiểm tra. Tìm đúng tỷ lệ của phần đề hỏi rồi nhân với tổng số mẫu."
  },
  {
    "id": "dg10",
    "label": "ĐG 10",
    "topic": "chia",
    "prompt": "Dữ liệu có 5% dương, nên dùng stratified split khi nào và vì sao?",
    "options": [
      {
        "text": "Để mỗi tập có đúng 50% dương",
        "why": "Ép thành 50% dương làm thay đổi tỷ lệ gốc 5%. Đó là cân bằng lại lớp, khác với giữ nguyên cơ cấu."
      },
      {
        "text": "Để đưa cùng quan sát vào cả hai tập",
        "why": "Ta chia các quan sát dương cho hai tập rời nhau. Lặp cùng người ở cả hai phía có thể làm kết quả kiểm tra quá lạc quan."
      },
      {
        "text": "Khi cần giữ gần 5% dương ở cả train/test",
        "why": "Khi dương hiếm, chia ngẫu nhiên đơn thuần có thể khiến test thiếu ca dương. Ví dụ minh họa, 200 mẫu có 10 dương, tách 100 và 100 thì mỗi bên có thể nhận 5 dương."
      },
      {
        "text": "Để tăng số mẫu dương gốc",
        "why": "Phân tầng chỉ phân bổ lại số ca hiện có. Nếu ban đầu có 10 ca dương, tổng ở hai phần vẫn là 10."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      10
    ],
    "guide": "Chia phân tầng nghĩa là chia riêng trong từng lớp rồi ghép lại để mỗi phần gần với cơ cấu lớp ban đầu."
  },
  {
    "id": "dg11",
    "label": "ĐG 11",
    "topic": "chia",
    "prompt": "Repeated hold-out khác K-fold chuẩn ở điểm nào?",
    "options": [
      {
        "text": "Không cần chia train/test",
        "why": "Mỗi lượt vẫn phải giữ riêng một nhóm để kiểm tra mô hình đã học trên nhóm còn lại."
      },
      {
        "text": "Mỗi mẫu chắc chắn làm test đúng một lần",
        "why": "Mỗi mẫu làm kiểm định đúng một lần là đặc điểm của một chu kỳ K-fold có các phần rời nhau. Chia ngẫu nhiên lặp lại không bảo đảm điều đó."
      },
      {
        "text": "Không thể lấy trung bình điểm qua lượt",
        "why": "Vẫn có thể lấy trung bình điểm qua nhiều lượt. Chỉ cần nhớ những lượt có mẫu trùng nhau không phải các phép đo hoàn toàn độc lập."
      },
      {
        "text": "Tập test của các lần chia độc lập có thể chồng nhau",
        "why": "Ví dụ minh họa, hai lần rút tập kiểm tra có thể cho {A, B} và {B, C}. B được kiểm tra hai lần, trong khi một mẫu D có thể chưa được kiểm tra lần nào."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      13,
      11
    ],
    "guide": "Phân biệt việc tách trong **một lượt** và quan hệ **giữa các lượt**. Repeated hold-out bốc lại cách chia ở mỗi lượt."
  },
  {
    "id": "dg12",
    "label": "ĐG 12",
    "topic": "chia",
    "prompt": "N=120 và K=6 chia đều. Mỗi lượt CV có bao nhiêu mẫu train và validation?",
    "options": [
      {
        "text": "20 train, 100 validation",
        "why": "20 mẫu là kích thước một phần. Dùng chỉ phần đó để học đã đảo vai trò của tập học và tập xác thực."
      },
      {
        "text": "100 train, 20 validation",
        "why": "Mỗi phần có 120/6 = 20 mẫu. Giữ 20 để xác thực, còn 120 − 20 = 100 mẫu học. Kiểm tra bằng 5 × 20 cũng được 100."
      },
      {
        "text": "120 train, 20 validation",
        "why": "120 + 20 = 140 vượt quá tổng 120 mẫu. Nếu dùng hết 120 để học, phần xác thực đã bị lộ trong lượt đó."
      },
      {
        "text": "100 train, 6 validation",
        "why": "6 là số lượt cũng là số phần. Lấy 6 làm cỡ xác thực khiến 100 + 6 chỉ bằng 106, còn thiếu 14 mẫu."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      12
    ],
    "guide": "K là số phần, không phải số mẫu giữ lại. Mỗi lượt dùng một phần xác thực và năm phần còn lại để học."
  },
  {
    "id": "dg13",
    "label": "ĐG 13",
    "topic": "chia",
    "prompt": "LOOCV với 40 quan sát cần fit bao nhiêu lần cho một cấu hình?",
    "options": [
      {
        "text": "40",
        "why": "Có 40 cách chọn một mẫu để lại. Mỗi cách cần huấn luyện trên 39 mẫu còn lại, nên một cấu hình cần 40 lần fit để đánh giá."
      },
      {
        "text": "39",
        "why": "39 = 40 − 1 đếm số mẫu học của **mỗi lần**, chưa đếm số lần đổi mẫu kiểm định."
      },
      {
        "text": "1",
        "why": "Học một lần chỉ tạo một mô hình. Muốn mỗi mẫu được dự đoán bởi mô hình chưa học nó phải đổi tập học theo từng lượt."
      },
      {
        "text": "1600",
        "why": "1.600 = 40 × 40 sẽ có thêm một vòng lặp 40 lần nữa. Đề chỉ xét một cấu hình và một chu kỳ bỏ từng mẫu."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      13
    ],
    "guide": "Leave-one-out cross-validation (LOOCV) giữ lại đúng một quan sát mỗi lượt và lần lượt cho mọi quan sát làm mẫu kiểm định."
  },
  {
    "id": "dg14",
    "label": "ĐG 14",
    "topic": "chon",
    "prompt": "Muốn chọn C của SVM và báo cáo test đáng tin cậy, chọn quy trình nào?",
    "options": [
      {
        "text": "Thử mọi C trên test rồi báo điểm cao nhất",
        "why": "Chọn điểm cao nhất trên test có thể chọn trúng cấu hình tình cờ hợp với tập đó. Báo lại chính điểm này dễ quá lạc quan."
      },
      {
        "text": "Chọn C bằng validation/CV trong train, khóa cấu hình rồi đánh giá test",
        "why": "Giữ riêng test. Trong phần còn lại, so các C bằng tập xác thực hoặc kiểm tra chéo rồi chốt C. Có thể huấn luyện lại trên phần phát triển trước khi đánh giá một lần trên test."
      },
      {
        "text": "Chọn C ngẫu nhiên sau khi đọc lỗi test nhiều lần",
        "why": "Chọn ngẫu nhiên không khai thác kết quả xác thực để tìm C phù hợp. Xem lỗi test nhiều lần còn khiến các quyết định dễ bị ảnh hưởng bởi test."
      },
      {
        "text": "Fit scaler trên toàn bộ dữ liệu trước khi chia",
        "why": "Bộ chuẩn hóa đã học trung bình và độ lệch chuẩn từ cả test trước khi chia. Thông tin rò rỉ ngay cả khi nhãn test chưa được dùng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      17
    ],
    "guide": "C điều khiển mức phạt vi phạm lề của SVM, tức chi phí khi mẫu ở quá gần biên hoặc bị phân sai. Việc chọn C là một phần của quá trình học nên cần tách khỏi lần đo hiệu năng cuối."
  },
  {
    "id": "dg15",
    "label": "ĐG 15",
    "topic": "chon",
    "prompt": "Trong K-fold, StandardScaler cần được fit ở đâu?",
    "options": [
      {
        "text": "Trên toàn bộ dữ liệu trước khi tạo fold",
        "why": "Tính trước trên toàn bộ dữ liệu khiến mỗi mẫu xác thực đóng góp vào cách biến đổi cả những hàng dùng để học."
      },
      {
        "text": "Chỉ trên fold validation",
        "why": "Chỉ học từ validation khiến mô hình dựa vào thống kê của chính những điểm đáng lẽ được giữ kín."
      },
      {
        "text": "Riêng trên phần train của từng lượt",
        "why": "Trong mỗi lượt, tính trung bình và độ lệch chuẩn từ train của lượt ấy. Dùng cùng các số này để biến đổi cả train lẫn validation rồi mới chấm."
      },
      {
        "text": "Fit độc lập cả train và validation",
        "why": "Fit riêng hai phía tạo hai hệ quy chiếu. Cùng một giá trị gốc có thể biến thành hai số khác nhau, và ta đã dùng thông tin của tập xác thực."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      13,
      17
    ],
    "guide": "Fit StandardScaler nghĩa là ước lượng trung bình và độ lệch chuẩn từng cột. Đây cũng là một bước học, nên phải làm lại khi phần train đổi."
  },
  {
    "id": "dg16",
    "label": "ĐG 16",
    "topic": "chon",
    "prompt": "Phân biệt model selection và model assessment như thế nào?",
    "options": [
      {
        "text": "Cả hai đều là chọn điểm train cao nhất",
        "why": "Điểm train cao có thể chỉ phản ánh việc ghi nhớ. Nó không thay được phép so trên validation hay đánh giá cuối trên mẫu độc lập."
      },
      {
        "text": "Assessment luôn làm trước selection trên test",
        "why": "Nếu dùng test trước để định hướng lựa chọn thì chính test đã tham gia chọn mô hình. Khi đó cần dữ liệu độc lập khác để đo kết quả cuối."
      },
      {
        "text": "Selection chỉ chọn số mẫu",
        "why": "Lựa chọn có thể liên quan họ mô hình, mức phạt C hay độ sâu cây ngay khi số mẫu cố định."
      },
      {
        "text": "Selection chọn cấu hình, assessment ước lượng hiệu năng quy trình đã chọn",
        "why": "Model selection dùng validation để chọn phương án, chẳng hạn chọn C cho SVM. Model assessment dùng dữ liệu độc lập để ước lượng hiệu năng của quy trình đã chốt."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      13,
      17
    ],
    "guide": "Tách hai câu hỏi, “Nên dùng cấu hình nào?” và “Sau khi chọn, có thể kỳ vọng kết quả thế nào trên mẫu mới?”."
  },
  {
    "id": "dg17",
    "label": "ĐG 17",
    "topic": "duong-hoc",
    "prompt": "Ở đường cong train/validation, train accuracy rất cao còn validation thấp; khoảng cách thu hẹp khi tăng mẫu. Diễn giải hợp lý?",
    "options": [
      {
        "text": "Chắc chắn do learning rate bằng 0",
        "why": "Tốc độ học bằng 0 làm trọng số đứng yên khi dùng hạ gradient. Khoảng cách giữa hai đường không cho biết tốc độ học đã đặt bao nhiêu."
      },
      {
        "text": "Có dấu hiệu phương sai cao, thêm dữ liệu có thể giúp",
        "why": "Mô hình nhạy với tập học có thể bám cả nhiễu, tức có phương sai cao. Nếu thêm mẫu làm khoảng cách hẹp dần, đáng thử thêm dữ liệu và xem chính điểm validation có tăng không."
      },
      {
        "text": "Mô hình đã đạt hiệu năng hoàn hảo",
        "why": "Đạt điểm cao trên train chưa đủ. Validation thấp nghĩa là vẫn còn nhiều lỗi trên những mẫu không dùng để học."
      },
      {
        "text": "Đồ thị chứng minh nhân quả cho mọi bộ dữ liệu",
        "why": "Đồ thị chỉ mô tả kết quả của mô hình, dữ liệu và cách chia đang xét. Muốn kết luận cho tập khác cần đo lại trong điều kiện đó."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      13,
      28
    ],
    "guide": "So hai đường tại cùng số mẫu huấn luyện. Điểm train cao cho thấy khớp mẫu quen, còn điểm validation thấp cho thấy dự đoán kém hơn trên mẫu mới."
  },
  {
    "id": "dg18",
    "label": "ĐG 18",
    "topic": "duong-hoc",
    "prompt": "Cả train và validation accuracy đều thấp, gần nhau và đã bão hòa. Điều gì đáng thử đầu tiên?",
    "options": [
      {
        "text": "Xem lại đặc trưng hoặc tăng năng lực mô hình, rồi kiểm tra validation",
        "why": "Đây có thể là thiếu khớp. Hãy thử bổ sung đặc trưng có ích hoặc dùng mô hình linh hoạt hơn, giữ cách chia và so điểm xác thực để xem thay đổi có giúp ích."
      },
      {
        "text": "Giảm năng lực mô hình mạnh hơn ngay",
        "why": "Giảm khả năng biểu diễn thường nhằm xử lý khoảng cách lớn do quá khớp. Ở đây ngay cả đường train cũng thấp nên làm mô hình đơn giản hơn có thể tăng lỗi."
      },
      {
        "text": "Chọn mô hình theo test qua nhiều lần",
        "why": "Dùng đi dùng lại test để chọn sẽ làm mất tính độc lập của đánh giá cuối. Nên so các thay đổi trên validation."
      },
      {
        "text": "Kết luận thêm dữ liệu chắc chắn đạt 100%",
        "why": "Đường đã gần nằm ngang nghĩa là tăng mẫu trong khoảng quan sát chỉ đem lại ít cải thiện. Nếu thiếu đặc trưng quan trọng hay nhãn có nhiễu, thêm mẫu cũng không bảo đảm đạt 100%."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      13,
      28
    ],
    "guide": "Hai đường gần nhau chỉ nói rằng kết quả trên mẫu quen và mẫu mới ít chênh lệch. Khi cả hai cùng thấp, mô hình còn gặp khó ngay trên tập học."
  }
];
