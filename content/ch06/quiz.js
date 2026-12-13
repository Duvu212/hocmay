COURSE[6].quiz = [
  {
    "id": "7.1",
    "label": "BT 7.1",
    "topic": "kmeans",
    "prompt": "K-means thuộc loại học nào?",
    "options": [
      {
        "text": "Có giám sát",
        "why": "Không cần giá trị mục tiêu y."
      },
      {
        "text": "Không giám sát",
        "why": "Nhóm hình thành từ khoảng cách giữa các vector đặc trưng."
      },
      {
        "text": "Bán giám sát",
        "why": "Không cần một nhóm mẫu có nhãn."
      },
      {
        "text": "Tăng cường",
        "why": "Không có phần thưởng hay chính sách hành động."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 29
  },
  {
    "id": "7.2",
    "label": "BT 7.2",
    "topic": "kmeans",
    "prompt": "Mỗi cụm trong K-means được đại diện bởi gì?",
    "options": [
      {
        "text": "Điểm xa nhất",
        "why": "Cực trị không tối thiểu tổng bình phương khoảng cách."
      },
      {
        "text": "Trung vị",
        "why": "Phù hợp với mất mát L1 một chiều."
      },
      {
        "text": "Trung bình các điểm trong cụm",
        "why": "Nghiệm của điều kiện đạo hàm SSE bằng 0 là trung bình từng tọa độ."
      },
      {
        "text": "Điểm quan sát gần tâm nhất",
        "why": "Tâm không bắt buộc là mẫu có thật."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 29
  },
  {
    "id": "7.3",
    "label": "BT 7.3",
    "topic": "kmeans",
    "prompt": "Hàm mục tiêu cần giảm trong K-means?",
    "options": [
      {
        "text": "Tổng bình phương khoảng cách giữa các cụm",
        "why": "Không phải sai lệch điểm đến tâm."
      },
      {
        "text": "Tổng bình phương khoảng cách nội cụm WCSS",
        "why": "Mỗi điểm đóng góp bình phương khoảng cách đến tâm được gán."
      },
      {
        "text": "Silhouette",
        "why": "Là chỉ số đánh giá riêng."
      },
      {
        "text": "Log-likelihood",
        "why": "Lloyd tối ưu trực tiếp WCSS dù có liên hệ với mô hình xác suất."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 29
  },
  {
    "id": "7.4",
    "label": "BT 7.4",
    "topic": "hoi-tu",
    "prompt": "Với quy tắc phá hòa nhất quán và cụm hợp lệ, K-means hội tụ ra sao?",
    "options": [
      {
        "text": "Luôn đạt cực tiểu toàn cục",
        "why": "Khởi tạo khác có thể tới nghiệm khác."
      },
      {
        "text": "Dao động không hội tụ",
        "why": "Lloyd giảm mục tiêu hoặc giữ nguyên khi đã ổn định."
      },
      {
        "text": "Hội tụ đến nghiệm cục bộ sau hữu hạn bước gán",
        "why": "Có hữu hạn phân hoạch, từng bước gán/cập nhật không tăng WCSS."
      },
      {
        "text": "Không hội tụ nếu có nhiễu",
        "why": "Ngoại lai ảnh hưởng kết quả nhưng không nhất thiết phá hội tụ."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 29
  },
  {
    "id": "7.5",
    "label": "BT 7.5",
    "topic": "kmeans",
    "prompt": "K-means chuẩn cập nhật tâm cụm bằng gì?",
    "options": [
      {
        "text": "Điểm gần tâm cũ nhất",
        "why": "Không sử dụng đầy đủ thành viên."
      },
      {
        "text": "Trung vị",
        "why": "Không tối ưu tổng bình phương chung."
      },
      {
        "text": "Trung bình mọi điểm trong cụm",
        "why": "Đặt gradient theo μ bằng 0 cho μ=Σx/n."
      },
      {
        "text": "Gradient descent bắt buộc",
        "why": "Có nghiệm cập nhật đóng bằng trung bình."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 29
  },
  {
    "id": "7.6",
    "label": "BT 7.6",
    "topic": "hoi-tu",
    "prompt": "Khởi tạo tâm ảnh hưởng đến điều gì?",
    "options": [
      {
        "text": "Không ảnh hưởng",
        "why": "Mục tiêu chung không lồi theo tâm và nhãn đồng thời."
      },
      {
        "text": "Tốc độ hội tụ và chất lượng phân cụm cuối",
        "why": "Khởi tạo quyết định vùng nghiệm mà thuật toán tiếp cận."
      },
      {
        "text": "Chỉ số vòng lặp",
        "why": "WCSS cuối có thể khác."
      },
      {
        "text": "Có thể bỏ qua khi dùng Euclid",
        "why": "Euclid không loại nghiệm cục bộ."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 29
  },
  {
    "id": "7.7",
    "label": "BT 7.7",
    "topic": "hoi-tu",
    "prompt": "K-means++ chọn tâm ban đầu thế nào?",
    "options": [
      {
        "text": "Chọn tất cả tâm hoàn toàn ngẫu nhiên đều",
        "why": "Chỉ tâm đầu được chọn đều trong cách chuẩn."
      },
      {
        "text": "Tâm đầu là gốc tọa độ",
        "why": "Tâm đầu lấy từ dữ liệu."
      },
      {
        "text": "Ưu tiên các điểm xa các tâm đã chọn",
        "why": "Xác suất chọn điểm mới tỷ lệ với bình phương khoảng cách đến tâm gần nhất."
      },
      {
        "text": "Chọn các điểm gần biên nhất",
        "why": "Chưa có biên cụm cố định lúc khởi tạo."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 30
  },
  {
    "id": "7.8",
    "label": "BT 7.8",
    "topic": "kmeans",
    "prompt": "Một vòng Lloyd với N điểm, K tâm và d chiều có chi phí bậc nào?",
    "options": [
      {
        "text": "O(Nd)",
        "why": "Thiếu việc so từng điểm với K tâm."
      },
      {
        "text": "O(NKd)",
        "why": "Có NK khoảng cách, mỗi khoảng cách cần d tọa độ."
      },
      {
        "text": "O(K²d)",
        "why": "Không chỉ đo khoảng cách giữa các tâm."
      },
      {
        "text": "O(N log N)",
        "why": "Không phải thuật toán sắp xếp."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30
  },
  {
    "id": "7.9",
    "label": "BT 7.9",
    "topic": "hoi-tu",
    "prompt": "Khi K tăng, WCSS tối ưu có xu hướng nào?",
    "options": [
      {
        "text": "Luôn tăng",
        "why": "Thêm tâm vẫn có thể mô phỏng nghiệm cũ."
      },
      {
        "text": "Giảm hoặc giữ nguyên",
        "why": "Phương án cũ vẫn đạt được, nên giá trị tối ưu không tăng. Ví dụ WCSS đã 0 thì giữ bằng 0."
      },
      {
        "text": "Luôn giữ nguyên",
        "why": "Thêm tâm có thể tách hai nhóm và giảm WCSS."
      },
      {
        "text": "Tăng rồi giảm",
        "why": "Không phải quy luật của tối ưu toàn cục."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30,
    "note": "Sách ghi B với chữ “luôn giảm”. Phương án luyện đã sửa thành “không tăng ở nghiệm tối ưu” để bao quát trường hợp bằng nhau."
  },
  {
    "id": "7.10",
    "label": "BT 7.10",
    "topic": "hoi-tu",
    "prompt": "Nhược điểm cơ bản của K-means?",
    "options": [
      {
        "text": "Không chạy được ở nhiều chiều",
        "why": "Thuật toán vẫn tính được khoảng cách."
      },
      {
        "text": "Cần chọn K và thiên về cụm gọn gần dạng cầu",
        "why": "Phép gán theo tâm tạo miền Voronoi, khó biểu diễn dạng vòng."
      },
      {
        "text": "Luôn cho kết quả khác nhau",
        "why": "Cùng khởi tạo và quy tắc có thể cho cùng kết quả."
      },
      {
        "text": "Chỉ chạy dưới 1000 điểm",
        "why": "Không có giới hạn đó."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30
  },
  {
    "id": "7.11",
    "label": "BT 7.11",
    "topic": "kmeans",
    "prompt": "Trong bước gán, một điểm thuộc cụm nào?",
    "options": [
      {
        "text": "Tâm xa nhất",
        "why": "Làm tăng đóng góp SSE."
      },
      {
        "text": "Tâm gần nhất theo Euclid",
        "why": "Bình phương khoảng cách nhỏ nhất cũng cho đóng góp WCSS nhỏ nhất."
      },
      {
        "text": "Mật độ cao nhất",
        "why": "Đây là cách nhìn theo mật độ."
      },
      {
        "text": "Silhouette cao nhất",
        "why": "Lloyd không tối ưu từng silhouette."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30
  },
  {
    "id": "7.12",
    "label": "BT 7.12",
    "topic": "kmeans",
    "prompt": "Với K-means chuẩn và cập nhật bằng mean, khoảng cách nào phù hợp?",
    "options": [
      {
        "text": "Euclid (mục tiêu bình phương Euclid)",
        "why": "Trung bình là nghiệm của tổng bình phương Euclid."
      },
      {
        "text": "Cả Euclid và Manhattan với cùng cập nhật",
        "why": "Manhattan gắn với median, không mặc định dùng mean."
      },
      {
        "text": "Bất kỳ metric nào",
        "why": "Đổi metric có thể mất tính giảm mục tiêu."
      },
      {
        "text": "Chỉ cosine similarity",
        "why": "Đây là một biến thể có chuẩn hóa và mục tiêu khác."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 30
  },
  {
    "id": "7.13",
    "label": "BT 7.13",
    "topic": "hoi-tu",
    "prompt": "Phương pháp elbow dựa vào gì để chọn K?",
    "options": [
      {
        "text": "Đồ thị WCSS theo K và vị trí khuỷu",
        "why": "Chọn nơi ích lợi giảm WCSS thêm bắt đầu nhỏ đi."
      },
      {
        "text": "Accuracy phân lớp",
        "why": "Accuracy cần một nhãn lớp tham chiếu. Elbow dùng sự suy giảm WCSS trên chính phân hoạch, có thể áp dụng khi chưa có nhãn."
      },
      {
        "text": "Log-likelihood",
        "why": "Không phải đại lượng vẽ trong elbow WCSS."
      },
      {
        "text": "Số tâm hội tụ",
        "why": "Số tâm được đặt trước là K."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 30
  },
  {
    "id": "7.14",
    "label": "BT 7.14",
    "topic": "hoi-tu",
    "prompt": "Với hai vòng tròn đồng tâm, K-means thường thế nào?",
    "options": [
      {
        "text": "Phân tách hoàn hảo",
        "why": "Khoảng cách tới tâm không thể mô tả vòng trong và vòng ngoài tốt."
      },
      {
        "text": "Gặp khó khăn và thường chia sai cấu trúc thật",
        "why": "Các miền Voronoi lồi có xu hướng cắt xuyên qua các vòng."
      },
      {
        "text": "Chỉ cần tăng K là được đúng hai vòng",
        "why": "Nhiều tâm có thể tạo các mảnh thay vì hai vòng."
      },
      {
        "text": "Không chạy được",
        "why": "Thuật toán vẫn cho phân hoạch."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31
  },
  {
    "id": "7.15",
    "label": "BT 7.15",
    "topic": "kmeans",
    "prompt": "Inertia của K-means trong scikit-learn là gì?",
    "options": [
      {
        "text": "Tổng khoảng cách đến tâm",
        "why": "Thiếu phép bình phương."
      },
      {
        "text": "Tổng bình phương khoảng cách đến tâm cụm",
        "why": "Chính là WCSS của phân hoạch đang xét."
      },
      {
        "text": "Số lần lặp",
        "why": "Được theo dõi bằng thuộc tính khác."
      },
      {
        "text": "Số điểm gán sai",
        "why": "Không có nhãn thật để đếm sai."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31
  },
  {
    "id": "7.16",
    "label": "BT 7.16",
    "topic": "hoi-tu",
    "prompt": "Khi một cụm rỗng, điều gì có thể xảy ra?",
    "options": [
      {
        "text": "Phải dừng ngay",
        "why": "Không thể tính trung bình của cụm rỗng, nhưng thuật toán có thể chọn điểm sai số lớn làm tâm mới rồi tiếp tục."
      },
      {
        "text": "Tâm luôn giữ nguyên",
        "why": "Một số cách cài giữ tâm nhưng không bắt buộc."
      },
      {
        "text": "Có thể khởi tạo lại hoặc bỏ cụm theo quy ước",
        "why": "Trung bình của tập rỗng không xác định; nếu cần giữ K, đặt tâm mới ở điểm xa."
      },
      {
        "text": "Gán mọi điểm vào cụm đó",
        "why": "Xóa cấu trúc của các cụm khác."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 31
  },
  {
    "id": "7.17",
    "label": "BT 7.17",
    "topic": "kmeans",
    "prompt": "K-means khác k-medoids ở đâu?",
    "options": [
      {
        "text": "Dùng quan sát thật làm đại diện",
        "why": "Chọn một mẫu quan sát làm đại diện là tính chất của medoid. Trung bình của (0,0) và (2,0) là (1,0) dù tập chỉ có hai điểm ban đầu."
      },
      {
        "text": "Dùng trung bình có thể không trùng quan sát nào",
        "why": "Ví dụ cụm {0,2} có mean bằng 1."
      },
      {
        "text": "Bắt buộc dùng Mahalanobis",
        "why": "K-means chuẩn dùng bình phương Euclid."
      },
      {
        "text": "Không cần K",
        "why": "Cả hai đều cần số cụm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31
  },
  {
    "id": "7.18",
    "label": "BT 7.18",
    "topic": "hoi-tu",
    "prompt": "Sau khi hội tụ tại điểm cố định, chạy thêm một vòng sẽ thế nào?",
    "options": [
      {
        "text": "Tâm tiếp tục đổi",
        "why": "Trái với điều kiện điểm cố định."
      },
      {
        "text": "Nhãn đổi do tâm thay đổi",
        "why": "Tâm không còn thay đổi theo quy ước đã dùng."
      },
      {
        "text": "Các tâm và nhãn giữ nguyên",
        "why": "Gán cùng tâm rồi lấy trung bình cùng tập điểm."
      },
      {
        "text": "Mục tiêu tiếp tục giảm",
        "why": "Không có cập nhật mới để giảm."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 31
  },
  {
    "id": "7.19",
    "label": "BT 7.19",
    "topic": "hoi-tu",
    "prompt": "K-means liên hệ sát nhất với thuật toán nào?",
    "options": [
      {
        "text": "Gradient boosting",
        "why": "Ghép nhiều mô hình dự đoán tuần tự."
      },
      {
        "text": "EM cho hỗn hợp Gaussian cầu",
        "why": "Gán cứng ở giới hạn phương sai chung nhỏ cho bước gán gần tâm rồi cập nhật mean."
      },
      {
        "text": "SVM",
        "why": "SVM dùng nhãn để tối ưu lề phân loại. Cách gán điểm vào thành phần rồi điều chỉnh tham số cụm gần với các bước trong EM."
      },
      {
        "text": "Logistic regression",
        "why": "Mô hình xác suất có giám sát."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31
  },
  {
    "id": "7.20",
    "label": "BT 7.20",
    "topic": "kmeans",
    "prompt": "Tuổi từ 0 đến 100 còn thu nhập từ 0 đến 100 triệu. Nên làm gì trước khi áp dụng K-means?",
    "options": [
      {
        "text": "Không cần làm gì",
        "why": "Thu nhập có thể lấn át khoảng cách."
      },
      {
        "text": "Chuẩn hóa dữ liệu (standardize / normalize)",
        "why": "Đưa các chiều về quy mô phù hợp trước khi dùng Euclid."
      },
      {
        "text": "Tăng K gấp đôi",
        "why": "Không giải quyết sự chênh lệch đơn vị."
      },
      {
        "text": "Đổi sang độ đo cosine",
        "why": "Thay đổi mục tiêu và không còn K-means chuẩn như đề."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31
  },
  {
    "id": "7.21",
    "label": "BT 7.21",
    "topic": "dbscan",
    "prompt": "DBSCAN viết tắt của cụm nào?",
    "options": [
      {
        "text": "Density-Based Spatial Clustering of Applications with Noise",
        "why": "Tên gọi nêu cả cơ sở mật độ và việc nhận diện nhiễu."
      },
      {
        "text": "Distribution-Based Sampling Clustering and Noise",
        "why": "Thuật toán không dựa trên lấy mẫu phân phối."
      },
      {
        "text": "Distance-Based Scanning Clustering Algorithm",
        "why": "Khoảng cách định nghĩa lân cận nhưng đây không phải tên đầy đủ."
      },
      {
        "text": "Data-Based Smart Clustering Network",
        "why": "DBSCAN không phải mạng nơ-ron."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 32
  },
  {
    "id": "7.22",
    "label": "BT 7.22",
    "topic": "dbscan",
    "prompt": "Đại lượng nào không phải tham số đầu vào của DBSCAN?",
    "options": [
      {
        "text": "ε",
        "why": "Đặt bán kính lân cận."
      },
      {
        "text": "minPts",
        "why": "Đặt số điểm tối thiểu để làm lõi."
      },
      {
        "text": "Số cụm K",
        "why": "Số cụm phát sinh từ các miền mật độ nối được."
      },
      {
        "text": "Hàm khoảng cách",
        "why": "Cần chọn metric để xác định ε-lân cận."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 32
  },
  {
    "id": "7.23",
    "label": "BT 7.23",
    "topic": "dbscan",
    "prompt": "Điều kiện của một core point là gì?",
    "options": [
      {
        "text": "Nằm ở trung tâm cụm",
        "why": "Vị trí hình học trung tâm không đủ."
      },
      {
        "text": "Có ít nhất minPts điểm trong ε-lân cận",
        "why": "Đếm cả chính điểm đang xét theo quy ước sử dụng."
      },
      {
        "text": "Cách mọi điểm khác không quá ε",
        "why": "Chỉ cần đủ số lân cận, không cần cả tập."
      },
      {
        "text": "Không có láng giềng",
        "why": "Điểm cô lập thường là noise."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32
  },
  {
    "id": "7.24",
    "label": "BT 7.24",
    "topic": "dbscan",
    "prompt": "Điểm biên trong DBSCAN là gì?",
    "options": [
      {
        "text": "Core point ở rìa cụm",
        "why": "Điểm biên theo định nghĩa không đạt ngưỡng lõi."
      },
      {
        "text": "Không phải lõi nhưng nằm trong lân cận của một lõi",
        "why": "Có thể nhận nhãn cụm nhưng không tự mở rộng vùng."
      },
      {
        "text": "Luôn là nhiễu",
        "why": "Nó được gán vào cụm lõi lân cận."
      },
      {
        "text": "Có đúng minPts điểm trong lân cận",
        "why": "Nếu đạt ngưỡng gồm chính nó thì đã là lõi."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32
  },
  {
    "id": "7.25",
    "label": "BT 7.25",
    "topic": "dbscan",
    "prompt": "Một cụm DBSCAN được đặc trưng bởi gì?",
    "options": [
      {
        "text": "Các điểm gần tâm nhất",
        "why": "DBSCAN không cần tâm."
      },
      {
        "text": "Tập tối đại các điểm nối theo mật độ",
        "why": "Mở rộng qua chuỗi điểm lõi, kèm các điểm biên đạt tới được."
      },
      {
        "text": "Một quả cầu bán kính ε",
        "why": "Cụm có thể dài hơn ε qua nhiều lân cận nối tiếp."
      },
      {
        "text": "Cùng nhãn từ K-means",
        "why": "Hai thuật toán có tiêu chí độc lập."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32
  },
  {
    "id": "7.26",
    "label": "BT 7.26",
    "topic": "dbscan",
    "prompt": "Điểm noise là gì?",
    "options": [
      {
        "text": "Điểm không thuộc cụm nào",
        "why": "Không là lõi và không đạt tới được từ lõi theo mật độ."
      },
      {
        "text": "Điểm trong cụm nhưng xa tâm",
        "why": "Không có tiêu chí khoảng cách đến tâm chung."
      },
      {
        "text": "Core không có điểm biên",
        "why": "Vẫn thuộc cụm của nó."
      },
      {
        "text": "Điểm mật độ cao nhất",
        "why": "Nếu có đủ minPts điểm trong lân cận thì đó là lõi. Nhiễu phải nằm ngoài mọi cụm dù bản thân điểm không đủ láng giềng."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 32
  },
  {
    "id": "7.27",
    "label": "BT 7.27",
    "topic": "dbscan",
    "prompt": "Ưu điểm DBSCAN so với K-means?",
    "options": [
      {
        "text": "Luôn nhanh hơn",
        "why": "Còn phụ thuộc chỉ mục tìm láng giềng và dữ liệu."
      },
      {
        "text": "Không ấn định K, có thể tìm nhiễu và cụm hình bất kỳ",
        "why": "Tính nối mật độ cho phép các vùng cong, phi lồi."
      },
      {
        "text": "Không cần tham số",
        "why": "DBSCAN bỏ yêu cầu cho trước K nhưng vẫn cần bán kính ε, ngưỡng minPts và cách đo khoảng cách."
      },
      {
        "text": "Luôn tốt với nhiều chiều không tiền xử lý",
        "why": "Khoảng cách có thể mất khả năng phân biệt ở cao chiều."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32
  },
  {
    "id": "7.28",
    "label": "BT 7.28",
    "topic": "dbscan",
    "prompt": "Hạn chế chính của DBSCAN?",
    "options": [
      {
        "text": "Không chạy được trên 1000 điểm",
        "why": "Không có ngưỡng cố định đó."
      },
      {
        "text": "Nhạy với ε, minPts và chênh lệch mật độ cụm",
        "why": "Một bán kính chung có thể gộp cụm dày hoặc bỏ cụm thưa."
      },
      {
        "text": "Chỉ tìm được cụm hình cầu",
        "why": "DBSCAN tìm được cụm phi lồi."
      },
      {
        "text": "Luôn yêu cầu chuẩn hóa",
        "why": "Chỉ cần metric và đơn vị có ý nghĩa cho bài toán."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 33
  },
  {
    "id": "7.29",
    "label": "BT 7.29",
    "topic": "dbscan",
    "prompt": "Nếu ε quá lớn, điều gì thường xảy ra?",
    "options": [
      {
        "text": "Tạo nhiều cụm nhỏ",
        "why": "Lân cận mở rộng làm cụm dễ nối nhau."
      },
      {
        "text": "Hợp thành một hoặc rất ít cụm",
        "why": "Nhiều điểm đủ lõi và các lân cận chồng lên nhau."
      },
      {
        "text": "Mọi điểm thành nhiễu",
        "why": "Thường ngược lại vì lân cận chứa nhiều điểm."
      },
      {
        "text": "Không ảnh hưởng",
        "why": "ε trực tiếp quyết định quan hệ láng giềng."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 33
  },
  {
    "id": "7.30",
    "label": "BT 7.30",
    "topic": "dbscan",
    "prompt": "Giữ ε và dữ liệu cố định, khi tăng minPts thì số điểm lõi thế nào?",
    "options": [
      {
        "text": "Tăng lên",
        "why": "Điều kiện trở thành lõi chặt hơn."
      },
      {
        "text": "Giảm hoặc giữ nguyên",
        "why": "Chỉ điểm đang có đủ lân cận theo ngưỡng mới còn là lõi."
      },
      {
        "text": "Luôn giữ nguyên",
        "why": "Có thể mất các lõi sát ngưỡng cũ."
      },
      {
        "text": "Không phụ thuộc",
        "why": "Ngưỡng đếm chính là điều kiện lõi."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 33,
    "note": "Bảng in chọn B (giảm đi). Số điểm lõi có thể giữ nguyên, nên phát biểu chặt chẽ là không tăng."
  },
  {
    "id": "pca01",
    "label": "PCA 01",
    "topic": "pca-co-so",
    "prompt": "Vì sao PCA thường trừ vector trung bình trước khi tính ma trận hiệp phương sai?",
    "options": [
      {
        "text": "Để mọi chiều có phương sai bằng 1",
        "why": "Trừ trung bình không chia độ lệch chuẩn."
      },
      {
        "text": "Để phân tích độ lệch quanh tâm dữ liệu",
        "why": "Sau định tâm, moment bậc hai quanh gốc là covariance theo quy ước 1/N."
      },
      {
        "text": "Để các chiều tự động độc lập",
        "why": "Định tâm không khử tương quan."
      },
      {
        "text": "Để xóa mọi điểm ngoại lai",
        "why": "Điểm ngoại lai vẫn còn trong tập."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      29
    ]
  },
  {
    "id": "pca02",
    "label": "PCA 02",
    "topic": "pca-co-so",
    "prompt": "Theo slide, X̂ có d hàng và N cột, mỗi cột là mẫu đã định tâm. Covariance kích thước d×d là gì?",
    "options": [
      {
        "text": "X̂ᵀX̂/N",
        "why": "Cho ma trận Gram N×N."
      },
      {
        "text": "X̂X̂/N",
        "why": "Phép nhân thường không tương thích chiều."
      },
      {
        "text": "X̂X̂ᵀ/N",
        "why": "Tích d×N với N×d cộng tích các cặp thành phần trên N mẫu."
      },
      {
        "text": "X̂ᵀ/N",
        "why": "Chỉ chuyển vị, chưa tổng hợp tích chéo."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      11,
      30
    ]
  },
  {
    "id": "pca03",
    "label": "PCA 03",
    "topic": "pca-co-so",
    "prompt": "Hai biến đã định tâm có covariance bằng 0. Kết luận nào luôn đúng?",
    "options": [
      {
        "text": "Hai biến độc lập",
        "why": "Có thể phụ thuộc phi tuyến."
      },
      {
        "text": "Hai biến có cùng phương sai",
        "why": "Covariance chéo không quy định từng phương sai."
      },
      {
        "text": "Mọi mẫu nằm trên một đường thẳng",
        "why": "Không suy ra quan hệ tuyến tính hoàn hảo."
      },
      {
        "text": "Hai biến không tương quan tuyến tính",
        "why": "Kỳ vọng tích độ lệch bằng 0; tính độc lập là điều kiện mạnh hơn."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      11,
      19
    ]
  },
  {
    "id": "pca04",
    "label": "PCA 04",
    "topic": "pca-pho",
    "prompt": "Phương sai dọc hướng đơn vị u là đại lượng nào?",
    "options": [
      {
        "text": "uᵀSu",
        "why": "Var(uᵀx)=uᵀCov(x)u theo quy tắc biến đổi tuyến tính."
      },
      {
        "text": "uᵀu",
        "why": "Luôn bằng 1 vì u đơn vị."
      },
      {
        "text": "trace(S) với mọi u",
        "why": "Trace cộng phương sai trên tất cả các trục."
      },
      {
        "text": "det(S)",
        "why": "Định thức là tích các trị riêng."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      11,
      25
    ]
  },
  {
    "id": "pca05",
    "label": "PCA 05",
    "topic": "pca-pho",
    "prompt": "S có trị riêng 8, 2 và 0. Tỷ lệ phương sai của thành phần chính thứ nhất?",
    "options": [
      {
        "text": "20%",
        "why": "Đây là tỷ lệ của trị riêng 2."
      },
      {
        "text": "80%",
        "why": "Trị riêng là phương sai từng trục. Trục đầu giữ $8/(8+2+0)=0.8$, tức 80% tổng phương sai."
      },
      {
        "text": "100%",
        "why": "Còn trị riêng 2 mang phương sai."
      },
      {
        "text": "8%",
        "why": "Quên chia cho tổng trị riêng theo đơn vị phần trăm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      31
    ]
  },
  {
    "id": "pca06",
    "label": "PCA 06",
    "topic": "pca-pho",
    "prompt": "S có trị riêng 9,4,2,1. K nhỏ nhất để giữ ít nhất 80% phương sai?",
    "options": [
      {
        "text": "1",
        "why": "Nếu chỉ giữ một trục thì $9/16=56.25\\%$, thấp hơn yêu cầu ít nhất 80%."
      },
      {
        "text": "3",
        "why": "15/16 đạt nhưng chưa tối thiểu."
      },
      {
        "text": "2",
        "why": "(9+4)/16=81,25%, trong khi một thành phần chưa đạt."
      },
      {
        "text": "4",
        "why": "Giữ toàn bộ, không phải K nhỏ nhất."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      11,
      31
    ]
  },
  {
    "id": "pca07",
    "label": "PCA 07",
    "topic": "pca-chieu",
    "prompt": "x=(4,2)ᵀ, trung bình (2,1)ᵀ và u=(1,0)ᵀ. Tọa độ PCA trên u là bao nhiêu?",
    "options": [
      {
        "text": "2",
        "why": "Định tâm thành (2,1), tích uᵀ(x−μ)=2."
      },
      {
        "text": "4",
        "why": "Lấy trực tiếp tọa độ đầu tiên cho 4 là phép chiếu x chưa định tâm. Dữ kiện yêu cầu chiếu $x-\\mu$."
      },
      {
        "text": "1",
        "why": "Đây là tọa độ dọc trục thứ hai sau định tâm."
      },
      {
        "text": "0",
        "why": "Chỉ khi vector đã định tâm vuông góc u."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      11,
      33
    ]
  },
  {
    "id": "pca08",
    "label": "PCA 08",
    "topic": "pca-chieu",
    "prompt": "Với μ=(2,1), u=(1,0) và điểm chiếu z=2, tái tạo điểm trong hệ gốc ra sao?",
    "options": [
      {
        "text": "(2,0)",
        "why": "Tích $uz=(2,0)$ vẫn ở hệ đã định tâm. Tọa độ trong hệ gốc cần cộng thêm trung bình (2,1)."
      },
      {
        "text": "(4,1)",
        "why": "μ+uz=(2,1)+(2,0)=(4,1)."
      },
      {
        "text": "(4,2)",
        "why": "Tọa độ bị loại không tự khôi phục."
      },
      {
        "text": "(0,1)",
        "why": "Đã trừ phần chiếu thay vì cộng lại."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      27
    ]
  },
  {
    "id": "pca09",
    "label": "PCA 09",
    "topic": "pca-pho",
    "prompt": "Nếu đổi vector riêng đơn vị u thành −u thì điều gì xảy ra?",
    "options": [
      {
        "text": "Phương sai tăng gấp đôi",
        "why": "Dạng toàn phương không đổi khi đổi dấu hai lần."
      },
      {
        "text": "Mất tính trực giao",
        "why": "Đổi dấu giữ các tích vô hướng bằng 0."
      },
      {
        "text": "Điểm tái tạo phản xạ sang phía đối diện",
        "why": "Tọa độ chiếu cũng đổi dấu nên tích tái tạo giữ nguyên."
      },
      {
        "text": "Điểm số chiếu đổi dấu, phép chiếu hình học giữ nguyên",
        "why": "Phép chiếu lên không gian con giữ nguyên vì $(-u)(-u)^\\top=uu^\\top$. Chỉ dấu của tọa độ theo trục thay đổi."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      11,
      31
    ]
  },
  {
    "id": "pca10",
    "label": "PCA 10",
    "topic": "pca-chieu",
    "prompt": "Phổ covariance là (5,3,1), giữ hai trục. Sai số tái tạo bình phương trung bình trên mỗi mẫu bằng bao nhiêu theo 1/N?",
    "options": [
      {
        "text": "8",
        "why": "Đây là phương sai giữ lại."
      },
      {
        "text": "9",
        "why": "Đây là tổng phương sai."
      },
      {
        "text": "1",
        "why": "Sai số trung bình tổng trên các tọa độ bằng tổng trị riêng bị bỏ, ở đây là 1."
      },
      {
        "text": "1/9",
        "why": "Đây là tỷ lệ phương sai bị bỏ."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      11,
      27
    ]
  },
  {
    "id": "pca11",
    "label": "PCA 11",
    "topic": "pca-co-so",
    "prompt": "Đặc trưng đo bằng đồng và bằng mét có thang số rất khác nhau. Lựa chọn nào hợp lý trước PCA?",
    "options": [
      {
        "text": "Luôn giữ nguyên vì PCA bất biến theo thang",
        "why": "Thay đơn vị làm thay covariance."
      },
      {
        "text": "Cân nhắc chuẩn hóa bằng thống kê train nếu muốn hai chiều có trọng lượng tương đương",
        "why": "PCA tối đa hóa phương sai, nên cần chọn đơn vị theo ý nghĩa bài toán."
      },
      {
        "text": "Fit scaler trên cả tập test",
        "why": "Làm lộ thông tin của dữ liệu đánh giá."
      },
      {
        "text": "Nhân cả hai chiều với 0",
        "why": "Làm mất toàn bộ tín hiệu."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      18
    ]
  },
  {
    "id": "pca12",
    "label": "PCA 12",
    "topic": "pca-chieu",
    "prompt": "Trong ví dụ khuôn mặt Yale, ý nghĩa của eigenface là gì?",
    "options": [
      {
        "text": "Một hướng biến thiên chính trong không gian pixel",
        "why": "Có thể cộng mặt trung bình với tổ hợp các hướng này để tái tạo ảnh."
      },
      {
        "text": "Một nhãn người đã được huấn luyện có giám sát",
        "why": "PCA không tối ưu nhãn danh tính."
      },
      {
        "text": "Chính ảnh gốc bắt buộc có trong tập",
        "why": "Vector riêng là hướng của covariance."
      },
      {
        "text": "Một cụm các ảnh có cùng người",
        "why": "PCA không thực hiện gán cụm."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      11,
      36
    ]
  }
];
