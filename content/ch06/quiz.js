COURSE[6].quiz = [
  {
    "id": "7.1",
    "label": "BT 7.1",
    "topic": "kmeans",
    "prompt": "K-means thuộc loại học nào?",
    "options": [
      {
        "text": "Có giám sát",
        "why": "Học có giám sát phải có đích để kiểm tra dự đoán. K-means vẫn chạy khi cột nhãn bị bỏ đi."
      },
      {
        "text": "Không giám sát",
        "why": "Thuật toán tự gán nhóm theo khoảng cách rồi tính lại tâm. Mã nhóm xuất hiện sau khi học nên đây là học không giám sát."
      },
      {
        "text": "Bán giám sát",
        "why": "Biết K chỉ cho biết cần bao nhiêu nhóm. Nó không chỉ ra một mẫu cụ thể nào thuộc nhóm nào như các nhãn trong học bán giám sát."
      },
      {
        "text": "Tăng cường",
        "why": "Giảm khoảng cách trong cụm là tiêu chí tối ưu trực tiếp. Không có tác nhân thử hành động rồi nhận thưởng từ môi trường."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 29,
    "guide": "K-means cần tọa độ các điểm và số cụm muốn tìm. Hãy xem có ai đưa sẵn đáp án của từng điểm cho thuật toán hay không."
  },
  {
    "id": "7.2",
    "label": "BT 7.2",
    "topic": "kmeans",
    "prompt": "Mỗi cụm trong K-means được đại diện bởi gì?",
    "options": [
      {
        "text": "Điểm xa nhất",
        "why": "Lấy điểm xa nhất dễ kéo đại diện về một phía. Với nhóm {0, 2}, chọn 0 làm tâm cho tổng lỗi 0 + 4 = 4."
      },
      {
        "text": "Trung vị",
        "why": "Trung vị tối ưu tổng khoảng cách tuyệt đối trên trục số. Nếu dùng bình phương như K-means, quy tắc đúng là lấy trung bình."
      },
      {
        "text": "Trung bình các điểm trong cụm",
        "why": "Cộng từng tọa độ rồi chia cho số điểm trong nhóm. Nhóm {0, 2} có tâm 1, tổng bình phương khoảng cách là 1 + 1 = 2."
      },
      {
        "text": "Điểm quan sát gần tâm nhất",
        "why": "Tâm 1 của {0, 2} không phải quan sát thật. Buộc chọn một quan sát làm đại diện là ràng buộc của k-medoids."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 29,
    "guide": "Đại diện một cụm phải làm tổng bình phương khoảng cách từ các điểm trong cụm đến nó nhỏ nhất."
  },
  {
    "id": "7.3",
    "label": "BT 7.3",
    "topic": "kmeans",
    "prompt": "Hàm mục tiêu cần giảm trong K-means?",
    "options": [
      {
        "text": "Tổng bình phương khoảng cách giữa các cụm",
        "why": "Thu hẹp khoảng cách giữa các tâm có thể làm nhiều tâm tụ lại một chỗ. Việc đó không bảo đảm mỗi điểm gần đại diện của nó."
      },
      {
        "text": "Tổng bình phương khoảng cách nội cụm WCSS",
        "why": "WCSS là tổng bình phương khoảng cách nội cụm. Với {0, 2} và {8, 10}, tâm là 1 và 9. Bốn điểm đều cách tâm 1 nên tổng bằng 4 × 1² = 4."
      },
      {
        "text": "Silhouette",
        "why": "Silhouette so mức gần gũi trong cụm với khoảng cách tới cụm khác. Chỉ số này giúp đánh giá kết quả sau phân nhóm."
      },
      {
        "text": "Log-likelihood",
        "why": "Log-likelihood đo độ hợp lý theo một mô hình xác suất. Các bước K-means chuẩn so khoảng cách mà không cần ước lượng mật độ xác suất."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 29,
    "guide": "Hãy nối từng điểm với tâm của chính cụm chứa nó. K-means muốn các đoạn nối ấy ngắn khi tính theo bình phương."
  },
  {
    "id": "7.4",
    "label": "BT 7.4",
    "topic": "hoi-tu",
    "prompt": "Với quy tắc phá hòa nhất quán và cụm hợp lệ, K-means hội tụ ra sao?",
    "options": [
      {
        "text": "Luôn đạt cực tiểu toàn cục",
        "why": "Một cách gán có thể ổn định nhưng kém hơn kết quả từ bộ tâm ban đầu khác. Muốn bảo đảm tốt nhất phải loại trừ mọi cách chia tốt hơn."
      },
      {
        "text": "Dao động không hội tụ",
        "why": "Khi hai tâm xa bằng nhau, quy tắc phá hòa nhất quán giúp tránh đổi nhóm tùy tiện giữa các lượt có cùng chi phí."
      },
      {
        "text": "Hội tụ đến nghiệm cục bộ sau hữu hạn bước gán",
        "why": "Chỉ có hữu hạn cách gán N điểm vào K nhóm. Với các giả thiết đã nêu, việc gán và lấy trung bình đi tới cấu hình ổn định. Đó là nghiệm cục bộ theo hai bước này."
      },
      {
        "text": "Không hội tụ nếu có nhiễu",
        "why": "Điểm nhiễu có thể kéo lệch trung bình và làm cụm kém hữu ích. Tâm lệch vẫn có thể ổn định sau vài lượt."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 29,
    "guide": "Mỗi bước gán chọn tâm gần nhất, mỗi bước cập nhật chọn trung bình. Cả hai đều không làm tăng tổng bình phương khoảng cách nội cụm."
  },
  {
    "id": "7.5",
    "label": "BT 7.5",
    "topic": "kmeans",
    "prompt": "K-means chuẩn cập nhật tâm cụm bằng gì?",
    "options": [
      {
        "text": "Điểm gần tâm cũ nhất",
        "why": "Chỉ tìm điểm gần tâm cũ nhất bỏ qua phần còn lại của cụm. Với {8, 10}, chọn một trong hai sẽ bỏ lỡ tâm tốt nhất là 9."
      },
      {
        "text": "Trung vị",
        "why": "Trung vị thích hợp khi giảm tổng sai lệch tuyệt đối. Bình phương khiến điểm xa có ảnh hưởng lớn hơn."
      },
      {
        "text": "Trung bình mọi điểm trong cụm",
        "why": "Với n điểm trong cụm, đạo hàm tổng lỗi theo một tọa độ tâm c là 2nc − 2Σxᵢ. Cho bằng 0 được c = Σxᵢ/n. Làm vậy cho từng chiều."
      },
      {
        "text": "Gradient descent bắt buộc",
        "why": "Vì đã có công thức trung bình trực tiếp, ta không cần dò từng bước bằng hạ gradient để tìm tâm."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 29,
    "guide": "Bước cập nhật bắt đầu **sau khi** đã cố định các điểm thuộc mỗi cụm. Bây giờ cần tính một đại diện mới cho từng nhóm."
  },
  {
    "id": "7.6",
    "label": "BT 7.6",
    "topic": "hoi-tu",
    "prompt": "Khởi tạo tâm ảnh hưởng đến điều gì?",
    "options": [
      {
        "text": "Không ảnh hưởng",
        "why": "Đổi vị trí tâm có thể đổi điểm nào gần tâm nào ngay lập tức. Vì thế lần gán đầu không độc lập với khởi tạo."
      },
      {
        "text": "Tốc độ hội tụ và chất lượng phân cụm cuối",
        "why": "Khởi tạo gần những vùng đông điểm có thể cần ít bước hơn. Hai lần khởi tạo cũng có thể dừng ở hai cách chia có tổng lỗi khác nhau."
      },
      {
        "text": "Chỉ số vòng lặp",
        "why": "Số vòng chỉ phản ánh tốc độ. Muốn so chất lượng cuối còn phải tính tổng bình phương khoảng cách tới tâm sau hội tụ."
      },
      {
        "text": "Có thể bỏ qua khi dùng Euclid",
        "why": "Euclid quy định cách đo khoảng cách. Muốn đo từ mẫu đến tâm vẫn phải biết các tâm bắt đầu ở đâu."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 29,
    "guide": "Những tâm ban đầu quyết định lần gán đầu tiên. Nhóm vừa gán lại quyết định tâm ở bước sau."
  },
  {
    "id": "7.7",
    "label": "BT 7.7",
    "topic": "hoi-tu",
    "prompt": "K-means++ chọn tâm ban đầu thế nào?",
    "options": [
      {
        "text": "Chọn tất cả tâm hoàn toàn ngẫu nhiên đều",
        "why": "Từ tâm thứ hai, các điểm không còn đồng cơ hội nếu khoảng cách tới bộ tâm khác nhau."
      },
      {
        "text": "Tâm đầu là gốc tọa độ",
        "why": "Tâm đầu được chọn từ dữ liệu. Gốc tọa độ thậm chí có thể nằm rất xa mọi điểm quan sát."
      },
      {
        "text": "Ưu tiên các điểm xa các tâm đã chọn",
        "why": "Xác suất tỷ lệ với bình phương khoảng cách. Hai ứng viên cách 1 và 3 có trọng số 1 và 9 nên xác suất là 1/10 và 9/10. Điểm xa được ưu tiên nhưng không chắc chắn được chọn."
      },
      {
        "text": "Chọn các điểm gần biên nhất",
        "why": "Chưa có phân hoạch cuối để xác định biên cụm. Thuật toán đo độ xa tới các tâm đã có."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 30,
    "guide": "K-means++ chọn ngẫu nhiên tâm đầu. Sau đó khoảng cách từ mỗi ứng viên tới **tâm đã chọn gần nhất** quyết định trọng số bốc thăm."
  },
  {
    "id": "7.8",
    "label": "BT 7.8",
    "topic": "kmeans",
    "prompt": "Một vòng Lloyd với N điểm, K tâm và d chiều có chi phí bậc nào?",
    "options": [
      {
        "text": "O(Nd)",
        "why": "O(Nd) đủ cho bước cộng tọa độ theo nhóm đã biết. Nó bỏ mất việc thử K tâm khi gán."
      },
      {
        "text": "O(NKd)",
        "why": "Mỗi điểm so với K tâm, mỗi khoảng cách tốn O(d). N điểm tốn O(NKd). Cộng thêm bước lấy trung bình O(Nd) vẫn cho bậc O(NKd)."
      },
      {
        "text": "O(K²d)",
        "why": "K²d có thể xuất hiện khi so từng cặp tâm với nhau. Phép gán phải xét cả N điểm dữ liệu."
      },
      {
        "text": "O(N log N)",
        "why": "N log N thường gặp khi sắp xếp. Tìm tâm gần nhất chỉ cần giữ khoảng cách nhỏ nhất đã thấy cho từng điểm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30,
    "guide": "Một vòng Lloyd gồm gán nhóm và cập nhật tâm. Hãy đếm bao nhiêu cặp điểm – tâm được so và mỗi cặp cần đọc mấy tọa độ."
  },
  {
    "id": "7.9",
    "label": "BT 7.9",
    "topic": "hoi-tu",
    "prompt": "Khi K tăng, WCSS tối ưu có xu hướng nào?",
    "options": [
      {
        "text": "Luôn tăng",
        "why": "Thêm tâm không buộc điểm nào đi xa hơn. Có thể tách một nhóm rồi lấy trung bình riêng cho hai phần, tổng lỗi không tăng."
      },
      {
        "text": "Giảm hoặc giữ nguyên",
        "why": "Ví dụ minh họa, {0, 2, 8, 10} với một tâm 5 cho 25 + 9 + 9 + 25 = 68. Hai tâm 1 và 9 chỉ còn 4. Nếu lỗi đã bằng 0 do các điểm trùng nhau, thêm tâm vẫn có thể bằng 0."
      },
      {
        "text": "Luôn giữ nguyên",
        "why": "Hai điểm ở hai vị trí khác nhau phải chịu lỗi dương khi dùng chung một tâm. Nếu mỗi điểm có hẳn một tâm thì lỗi về 0. Vì vậy có trường hợp lỗi giảm hẳn."
      },
      {
        "text": "Tăng rồi giảm",
        "why": "Đường lên xuống có thể xuất hiện nếu từng lần chạy dừng ở các nghiệm cục bộ khác nhau. Đề so giá trị tối ưu của từng K."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30,
    "note": "Sách ghi B với chữ “luôn giảm”. Phương án luyện đã sửa thành “không tăng ở nghiệm tối ưu” để bao quát trường hợp bằng nhau.",
    "guide": "Xét **nghiệm tốt nhất** ở mỗi K. Nếu được thêm một tâm, ta có thể giữ chất lượng cũ hoặc tìm cách chia tốt hơn."
  },
  {
    "id": "7.10",
    "label": "BT 7.10",
    "topic": "hoi-tu",
    "prompt": "Nhược điểm cơ bản của K-means?",
    "options": [
      {
        "text": "Không chạy được ở nhiều chiều",
        "why": "Có thể tính khoảng cách bằng tổng bình phương chênh lệch trên nhiều tọa độ. Nhiều chiều có thể làm khoảng cách kém phân biệt, nhưng thuật toán vẫn chạy."
      },
      {
        "text": "Cần chọn K và thiên về cụm gọn gần dạng cầu",
        "why": "Cần đặt K trước. Với hai vòng tròn đồng tâm, các điểm gần cùng một tâm theo góc có thể thuộc hai vòng khác nhau. Một tâm cho mỗi vòng khó mô tả cấu trúc này."
      },
      {
        "text": "Luôn cho kết quả khác nhau",
        "why": "Giữ nguyên tâm ban đầu, dữ liệu và quy tắc phá hòa có thể cho lại đúng kết quả. Ngẫu nhiên chủ yếu đến từ khởi tạo."
      },
      {
        "text": "Chỉ chạy dưới 1000 điểm",
        "why": "Không có mốc dừng ở 1.000 điểm. Khi N tăng, một lượt tính khoảng cách tốn thêm công theo N."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30,
    "guide": "Mỗi nhóm chỉ có một tâm và mỗi điểm đi về tâm gần nhất. Cách mô tả này thuận lợi nhất khi các điểm tụ gọn quanh từng tâm."
  },
  {
    "id": "7.11",
    "label": "BT 7.11",
    "topic": "kmeans",
    "prompt": "Trong bước gán, một điểm thuộc cụm nào?",
    "options": [
      {
        "text": "Tâm xa nhất",
        "why": "Gán cho tâm xa nhất làm bình phương khoảng cách lớn nhất trong các lựa chọn, ngược mục tiêu."
      },
      {
        "text": "Tâm gần nhất theo Euclid",
        "why": "Khoảng cách không âm nên tâm gần nhất cũng có bình phương khoảng cách nhỏ nhất. Ví dụ minh họa, điểm 2 cách tâm 1 và 9 lần lượt 1 và 7, nên chọn tâm 1."
      },
      {
        "text": "Mật độ cao nhất",
        "why": "Để biết mật độ phải đếm láng giềng trong một vùng. Bước gán của K-means chỉ cần tọa độ điểm và các tâm."
      },
      {
        "text": "Silhouette cao nhất",
        "why": "Silhouette còn cần khoảng cách tới những điểm khác trong và ngoài cụm. K-means không tính chỉ số đó mỗi khi gán một điểm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 30,
    "guide": "Giữ các tâm cố định. Đổi nhóm của một điểm chỉ thay số hạng khoảng cách của chính điểm đó trong tổng lỗi."
  },
  {
    "id": "7.12",
    "label": "BT 7.12",
    "topic": "kmeans",
    "prompt": "Với K-means chuẩn và cập nhật bằng mean, khoảng cách nào phù hợp?",
    "options": [
      {
        "text": "Euclid (mục tiêu bình phương Euclid)",
        "why": "Gán theo Euclid hay bình phương Euclid đều chọn cùng tâm gần nhất. Khi cập nhật bằng trung bình, chính tổng bình phương mới được giảm tới nhỏ nhất trong từng cụm."
      },
      {
        "text": "Cả Euclid và Manhattan với cùng cập nhật",
        "why": "Với Manhattan trên một trục, cộng các độ lệch tuyệt đối dẫn tới trung vị. Ví dụ minh họa, {0, 0, 9} có trung vị 0 cho tổng 9, còn trung bình 3 cho 3 + 3 + 6 = 12."
      },
      {
        "text": "Bất kỳ metric nào",
        "why": "Mỗi cách đo phạt điểm xa theo cách riêng. Đổi cách đo mà vẫn lấy trung bình có thể khiến bước cập nhật làm tăng lỗi."
      },
      {
        "text": "Chỉ cosine similarity",
        "why": "Cosine so hướng của các vector. Hai điểm cùng hướng nhưng độ dài khác nhau có thể trùng về cosine mà cách xa theo Euclid."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 30,
    "guide": "Quy tắc cập nhật phải khớp với hàm lỗi. Trung bình là nghiệm tối ưu khi cộng **bình phương** khoảng cách Euclid."
  },
  {
    "id": "7.13",
    "label": "BT 7.13",
    "topic": "hoi-tu",
    "prompt": "Phương pháp elbow dựa vào gì để chọn K?",
    "options": [
      {
        "text": "Đồ thị WCSS theo K và vị trí khuỷu",
        "why": "Vẽ K theo chiều ngang, WCSS theo chiều dọc. Đoạn dốc chuyển sang khá phẳng tạo thành “khuỷu”. Nếu đường cong trơn đều, cách này có thể không chỉ ra một K duy nhất."
      },
      {
        "text": "Accuracy phân lớp",
        "why": "Accuracy cần nhãn chuẩn để đếm dự đoán đúng. Elbow dùng được ngay khi chỉ biết tọa độ các mẫu."
      },
      {
        "text": "Log-likelihood",
        "why": "Log-likelihood đánh giá một mô hình xác suất. Trục dọc của đồ thị đang xét đo sai số hình học trong cụm."
      },
      {
        "text": "Số tâm hội tụ",
        "why": "Các tâm có thể ổn định ở nhiều giá trị K. Hội tụ cho biết lúc dừng một lần chạy, chưa giúp so lợi ích giữa các K."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 30,
    "guide": "K tăng thường làm tổng bình phương khoảng cách trong cụm (WCSS) giảm. Hãy tìm nơi lợi ích của mỗi tâm thêm vào bắt đầu nhỏ đi."
  },
  {
    "id": "7.14",
    "label": "BT 7.14",
    "topic": "hoi-tu",
    "prompt": "Với hai vòng tròn đồng tâm, K-means thường thế nào?",
    "options": [
      {
        "text": "Phân tách hoàn hảo",
        "why": "Muốn tách hoàn hảo theo vòng cần đường biên khép kín giữa hai bán kính. Một đường thẳng không thể bao vòng trong."
      },
      {
        "text": "Gặp khó khăn và thường chia sai cấu trúc thật",
        "why": "Hai vòng có cùng tâm hình học. Nếu đặt hai tâm K-means tách nhau, thuật toán thường cắt cả hai vòng thành các phần ở hai phía, trộn điểm trong với điểm ngoài."
      },
      {
        "text": "Chỉ cần tăng K là được đúng hai vòng",
        "why": "Tăng K có thể chia vòng thành nhiều cung nhỏ. Những cung đó chưa tự ghép lại thành đúng hai vòng."
      },
      {
        "text": "Không chạy được",
        "why": "Khoảng cách và trung bình vẫn tính được trên các tọa độ của vòng tròn. Vấn đề là kết quả không phản ánh cấu trúc mong muốn."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31,
    "guide": "Với hai tâm phân biệt, ranh giới giữa hai vùng là đường trung trực của đoạn nối hai tâm. Hãy thử dùng một đường thẳng để bao riêng vòng trong."
  },
  {
    "id": "7.15",
    "label": "BT 7.15",
    "topic": "kmeans",
    "prompt": "Inertia của K-means trong scikit-learn là gì?",
    "options": [
      {
        "text": "Tổng khoảng cách đến tâm",
        "why": "Cộng khoảng cách thường cho 2 + 2 = 4. Còn thiếu bước bình phương riêng từng khoảng cách trước khi cộng."
      },
      {
        "text": "Tổng bình phương khoảng cách đến tâm cụm",
        "why": "Mỗi điểm góp bình phương khoảng cách tới tâm được gán. Nhóm trong ví dụ đóng góp 2² + 2² = 8 đơn vị bình phương vào inertia."
      },
      {
        "text": "Số lần lặp",
        "why": "Số lần lặp cho biết đã cập nhật bao nhiêu vòng. Trong scikit-learn, thông tin này ở n_iter_, tách khỏi inertia_."
      },
      {
        "text": "Số điểm gán sai",
        "why": "Muốn đếm điểm gán sai cần một cách gán chuẩn để so. Inertia tính được mà không có nhãn thật."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31,
    "guide": "Inertia trong K-means là WCSS, tổng bình phương khoảng cách trong các cụm. Ví dụ minh họa, nhóm {0, 4} có tâm 2. Mỗi điểm cách tâm 2 đơn vị."
  },
  {
    "id": "7.16",
    "label": "BT 7.16",
    "topic": "hoi-tu",
    "prompt": "Khi một cụm rỗng, điều gì có thể xảy ra?",
    "options": [
      {
        "text": "Phải dừng ngay",
        "why": "Có thể đặt lại tâm ở nơi đang có điểm cách xa tâm của nó rồi chạy tiếp. Dừng hẳn chỉ là một lựa chọn."
      },
      {
        "text": "Tâm luôn giữ nguyên",
        "why": "Giữ tâm cũ là một quy ước có thể dùng, nhưng cụm vẫn có thể rỗng ở lượt sau. Không có quy tắc bắt buộc giữ nguyên."
      },
      {
        "text": "Có thể khởi tạo lại hoặc bỏ cụm theo quy ước",
        "why": "Nếu cần giữ K, có thể chọn lại tâm rồi gán lại. Bỏ cụm cũng là một cách nếu bài toán cho phép giảm số nhóm, và cần nói rõ thay đổi đó."
      },
      {
        "text": "Gán mọi điểm vào cụm đó",
        "why": "Dồn mọi điểm vào một cụm bỏ qua nguyên tắc chọn tâm gần nhất và có thể làm các cụm khác rỗng."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 31,
    "guide": "Cụm rỗng có số điểm bằng 0. Công thức lấy tổng tọa độ chia cho số điểm trong cụm lúc này không xác định."
  },
  {
    "id": "7.17",
    "label": "BT 7.17",
    "topic": "kmeans",
    "prompt": "K-means khác k-medoids ở đâu?",
    "options": [
      {
        "text": "Dùng quan sát thật làm đại diện",
        "why": "Dùng chính một quan sát làm đại diện là đặc trưng của k-medoids. Điểm đó được chọn để tổng độ xa tới các điểm trong nhóm nhỏ."
      },
      {
        "text": "Dùng trung bình có thể không trùng quan sát nào",
        "why": "K-means lấy trung bình từng tọa độ. Nhóm {0, 2} có tâm 1 dù không hề quan sát thấy 1. Đây là cách phân biệt trực tiếp hai phương pháp."
      },
      {
        "text": "Bắt buộc dùng Mahalanobis",
        "why": "Khoảng cách Mahalanobis tính cả cấu trúc hiệp phương sai. K-means chuẩn dùng bình phương Euclid và k-medoids cũng không bắt buộc dùng Mahalanobis."
      },
      {
        "text": "Không cần K",
        "why": "Cả hai cách đều cần số nhóm K. Điểm khác nhau nằm ở quy tắc chọn đại diện trong nhóm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31,
    "guide": "Kiểm tra xem đại diện có bắt buộc là một hàng dữ liệu thật hay không."
  },
  {
    "id": "7.18",
    "label": "BT 7.18",
    "topic": "hoi-tu",
    "prompt": "Sau khi hội tụ tại điểm cố định, chạy thêm một vòng sẽ thế nào?",
    "options": [
      {
        "text": "Tâm tiếp tục đổi",
        "why": "Tâm đã là trung bình các mẫu của nhóm. Tính lại trên cùng các mẫu sẽ cho cùng tọa độ."
      },
      {
        "text": "Nhãn đổi do tâm thay đổi",
        "why": "Với tâm cũ và cách xử lý khoảng cách bằng nhau nhất quán, mỗi điểm vẫn chọn cùng nhóm."
      },
      {
        "text": "Các tâm và nhãn giữ nguyên",
        "why": "Gán lại không đổi thành viên nên lấy trung bình không đổi tâm. Hai điều này giải thích vì sao vòng sau giữ nguyên cả nhãn lẫn tâm."
      },
      {
        "text": "Mục tiêu tiếp tục giảm",
        "why": "Mỗi điểm vẫn ở cùng khoảng cách tới cùng tâm nên tổng lỗi giữ nguyên. Muốn thử nghiệm tốt hơn có thể khởi tạo lại."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 31,
    "guide": "Điểm cố định là trạng thái mà thực hiện lại đủ bước gán và bước lấy trung bình sẽ thu được chính trạng thái cũ."
  },
  {
    "id": "7.19",
    "label": "BT 7.19",
    "topic": "hoi-tu",
    "prompt": "K-means liên hệ sát nhất với thuật toán nào?",
    "options": [
      {
        "text": "Gradient boosting",
        "why": "Gradient boosting thêm mô hình để sửa phần lỗi còn lại của bộ dự đoán trước. Nó không tính lại tâm từ các thành viên."
      },
      {
        "text": "EM cho hỗn hợp Gaussian cầu",
        "why": "EM luân phiên ước lượng xác suất thuộc nhóm và cập nhật tham số nhóm. Nếu mỗi nhóm có phân phối hình chuông đối xứng mọi hướng, cùng phương sai và cùng xác suất ban đầu, tâm gần nhất cho xác suất thuộc nhóm lớn nhất. Chọn hẳn nhóm đó rồi lấy trung bình thay vì chia mức thuộc về nhiều nhóm, ta được hai bước K-means."
      },
      {
        "text": "SVM",
        "why": "SVM dùng nhãn để tìm mặt phân cách có lề rộng. Các điểm đỡ biên giữ vai trò khác với tâm trung bình của cụm."
      },
      {
        "text": "Logistic regression",
        "why": "Logistic ước lượng xác suất nhãn từ mẫu đã gắn nhãn. K-means phải tự tìm các nhóm trước khi có mã cụm."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31,
    "guide": "Tìm phương pháp cũng luân phiên xác định mẫu thuộc nhóm nào rồi ước lượng lại đại diện của từng nhóm."
  },
  {
    "id": "7.20",
    "label": "BT 7.20",
    "topic": "kmeans",
    "prompt": "Tuổi từ 0 đến 100 còn thu nhập từ 0 đến 100 triệu. Nên làm gì trước khi áp dụng K-means?",
    "options": [
      {
        "text": "Không cần làm gì",
        "why": "Giữ nguyên có thể hợp nếu hai cột đã có thang phù hợp và ta chủ ý dùng trọng số đó. Nếu thu nhập ghi bằng đồng, nó dễ lấn át tuổi trong khoảng cách."
      },
      {
        "text": "Chuẩn hóa dữ liệu (standardize / normalize)",
        "why": "Muốn hai biến có cơ hội đóng góp cân đối, có thể trừ trung bình từng cột rồi chia cho độ lệch chuẩn khác 0. Nếu thu nhập đã ghi theo triệu, nên xem cả độ phân tán thực tế trước khi chọn cách chuẩn hóa."
      },
      {
        "text": "Tăng K gấp đôi",
        "why": "Tăng K chỉ thêm tâm. Nếu chênh lệch thu nhập vẫn lấn át tuổi, mọi phép gán mới vẫn chịu ảnh hưởng ấy."
      },
      {
        "text": "Đổi sang độ đo cosine",
        "why": "Cosine đo góc giữa các vector, đổi hẳn ý nghĩa của “gần”. Đổi thang riêng cột thu nhập cũng có thể làm góc thay đổi."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 31,
    "guide": "Kiểm tra đơn vị **thực sự lưu** trong từng cột. Chỉ đổi thu nhập từ triệu đồng sang đồng đã nhân chênh lệch số học lên một triệu lần."
  },
  {
    "id": "7.21",
    "label": "BT 7.21",
    "topic": "dbscan",
    "prompt": "DBSCAN viết tắt của cụm nào?",
    "options": [
      {
        "text": "Density-Based Spatial Clustering of Applications with Noise",
        "why": "Density-Based Spatial Clustering of Applications with Noise nghĩa là phân cụm không gian dựa trên mật độ, có xét nhiễu. Ghép DB, S, C, A và N sẽ được tên viết tắt."
      },
      {
        "text": "Distribution-Based Sampling Clustering and Noise",
        "why": "Distribution nói về phân phối, Sampling là lấy mẫu. DBSCAN đếm điểm trong lân cận thay vì lấy mẫu từ một phân phối giả định."
      },
      {
        "text": "Distance-Based Scanning Clustering Algorithm",
        "why": "Khoảng cách giúp xác định láng giềng, nhưng chữ D là Density, tức mật độ. Chỉ quét khoảng cách còn thiếu điều kiện đủ đông điểm."
      },
      {
        "text": "Data-Based Smart Clustering Network",
        "why": "Chữ N chỉ Noise, tức các điểm không thuộc cụm nào. Thuật toán không cần một mạng nơ-ron để tìm cụm."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 32,
    "guide": "Hãy nối tên DBSCAN với hai đặc điểm của nó, tìm cụm theo mật độ và cho phép có điểm nhiễu."
  },
  {
    "id": "7.22",
    "label": "BT 7.22",
    "topic": "dbscan",
    "prompt": "Đại lượng nào không phải tham số đầu vào của DBSCAN?",
    "options": [
      {
        "text": "ε",
        "why": "ε là bán kính lân cận. Phải có nó mới biết cần đếm những điểm ở gần tới mức nào, nên loại A."
      },
      {
        "text": "minPts",
        "why": "minPts là số điểm tối thiểu để một lân cận đủ đông. Đó là tham số đầu vào nên không chọn B."
      },
      {
        "text": "Số cụm K",
        "why": "Số cụm K là kết quả sau khi nối các vùng đủ mật độ. Khác với K-means, DBSCAN không yêu cầu ấn định K nên chọn C."
      },
      {
        "text": "Hàm khoảng cách",
        "why": "Hàm khoảng cách quyết định hai điểm có cách nhau quá ε hay không. Dù phần mềm cho sẵn mặc định, thuật toán vẫn dùng nó, nên loại D."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 32,
    "guide": "Đề hỏi đại lượng **không cần cho trước**. DBSCAN xác định vùng nào đủ đông rồi nối chúng lại."
  },
  {
    "id": "7.23",
    "label": "BT 7.23",
    "topic": "dbscan",
    "prompt": "Điều kiện của một core point là gì?",
    "options": [
      {
        "text": "Nằm ở trung tâm cụm",
        "why": "Một cụm kéo dài có thể có nhiều lõi dọc theo cụm. Không cần tìm tâm hình học để gọi một điểm là lõi."
      },
      {
        "text": "Có ít nhất minPts điểm trong ε-lân cận",
        "why": "Đạt từ minPts trở lên là đủ. Với ε = 2 và minPts = 2 trong bài thực hành, điểm 2 thấy {1, 2, 3}, có 3 điểm nên là lõi."
      },
      {
        "text": "Cách mọi điểm khác không quá ε",
        "why": "Điểm 2 vẫn là lõi dù cách điểm 50 tới 48 đơn vị. Điều kiện chỉ xét số điểm gần, không đòi tất cả đều ở gần."
      },
      {
        "text": "Không có láng giềng",
        "why": "Nếu chỉ có chính mình thì số đếm là 1. Với minPts = 2 sẽ thiếu một điểm. Trường hợp đặc biệt minPts = 1 cũng không đòi điểm phải cô lập."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32,
    "guide": "Điểm lõi là điểm có lân cận đủ đông. Đếm cả chính nó và mọi điểm cách nó không quá ε theo quy ước bài học."
  },
  {
    "id": "7.24",
    "label": "BT 7.24",
    "topic": "dbscan",
    "prompt": "Điểm biên trong DBSCAN là gì?",
    "options": [
      {
        "text": "Core point ở rìa cụm",
        "why": "Một điểm ở mép hình vẽ vẫn là lõi nếu có đủ láng giềng. Tên “biên” ở đây do số đếm quyết định."
      },
      {
        "text": "Không phải lõi nhưng nằm trong lân cận của một lõi",
        "why": "Điểm biên thiếu số láng giềng để làm lõi nhưng cách một lõi không quá ε. Ví dụ minh họa, với {1, 2, 3}, ε = 1 và minPts = 3, điểm 1 chỉ thấy {1, 2} nhưng cạnh lõi 2."
      },
      {
        "text": "Luôn là nhiễu",
        "why": "Nhiễu cũng không phải lõi, song còn nằm ngoài lân cận mọi lõi. Điểm biên vẫn được nhận vào cụm."
      },
      {
        "text": "Có đúng minPts điểm trong lân cận",
        "why": "Có đúng minPts đã đạt ngưỡng “ít nhất”. Theo quy ước đếm cả chính mình, đó là điểm lõi."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32,
    "guide": "Để nhận biết điểm biên, kiểm tra hai việc. Bản thân điểm có đủ đông để làm lõi không, và có lõi nào ở gần nó không."
  },
  {
    "id": "7.25",
    "label": "BT 7.25",
    "topic": "dbscan",
    "prompt": "Một cụm DBSCAN được đặc trưng bởi gì?",
    "options": [
      {
        "text": "Các điểm gần tâm nhất",
        "why": "Gán theo tâm gần nhất thuộc cách làm của K-means. DBSCAN không cần một tâm đại diện duy nhất."
      },
      {
        "text": "Tập tối đại các điểm nối theo mật độ",
        "why": "“Tối đại” nghĩa là đã lấy hết các điểm có thể nối vào theo quy tắc mật độ. Điểm biên được nhận vào nhưng không làm cầu nối để mở rộng sang vùng khác."
      },
      {
        "text": "Một quả cầu bán kính ε",
        "why": "Quả cầu bán kính ε chỉ mô tả lân cận của một điểm. Nhiều lân cận chồng nhau quanh các lõi có thể tạo thành cụm cong."
      },
      {
        "text": "Cùng nhãn từ K-means",
        "why": "Nhãn K-means phụ thuộc tâm và K. DBSCAN có thể phát hiện hai vòng đồng tâm dù K-means cắt mỗi vòng thành nhiều phần."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32,
    "guide": "Một cụm có thể dài hơn rất nhiều so với ε. Từ một lõi, ta mở rộng qua các lõi lân cận và nhận cả điểm biên gần chúng."
  },
  {
    "id": "7.26",
    "label": "BT 7.26",
    "topic": "dbscan",
    "prompt": "Điểm noise là gì?",
    "options": [
      {
        "text": "Điểm không thuộc cụm nào",
        "why": "Nhiễu là điểm còn nằm ngoài mọi cụm. Với ε = 2 và minPts = 2 trong bài học, 50 chỉ thấy chính nó và cũng không ở gần lõi nào."
      },
      {
        "text": "Điểm trong cụm nhưng xa tâm",
        "why": "Một điểm ở tận đầu mút cụm dài vẫn có thể kề một lõi. DBSCAN xét kết nối cục bộ nên không loại điểm chỉ vì nó ở xa vùng giữa cụm."
      },
      {
        "text": "Core không có điểm biên",
        "why": "Lõi tự nó đã thuộc một vùng đủ đông. Có hay không có điểm biên quanh nó không làm nó thành nhiễu."
      },
      {
        "text": "Điểm mật độ cao nhất",
        "why": "Mật độ cao giúp đạt điều kiện lõi. Điểm nhiễu lại thiếu cả mật độ tại chỗ lẫn liên hệ trực tiếp với lõi."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 32,
    "guide": "Hãy xét kết quả cuối sau khi đã mở rộng hết các cụm. Một điểm tạm bị bỏ qua vẫn có thể được nhận làm điểm biên về sau."
  },
  {
    "id": "7.27",
    "label": "BT 7.27",
    "topic": "dbscan",
    "prompt": "Ưu điểm DBSCAN so với K-means?",
    "options": [
      {
        "text": "Luôn nhanh hơn",
        "why": "Tốc độ còn tùy cách tìm láng giềng và số điểm trong mỗi vùng. Nếu phải so nhiều cặp điểm, DBSCAN có thể tốn thời gian."
      },
      {
        "text": "Không ấn định K, có thể tìm nhiễu và cụm hình bất kỳ",
        "why": "Các chuỗi điểm lõi có thể men theo một vòng tròn. Số cụm tự xuất hiện và điểm tách biệt như 50 trong bài học được để ngoài cụm. Khả năng tìm hình phức tạp vẫn phụ thuộc mật độ."
      },
      {
        "text": "Không cần tham số",
        "why": "Không cần chọn K nhưng vẫn phải quy định bán kính ε, số điểm tối thiểu minPts và cách đo khoảng cách."
      },
      {
        "text": "Luôn tốt với nhiều chiều không tiền xử lý",
        "why": "Nhiều chiều hoặc các cột lệch thang có thể khiến khoảng cách kém hữu ích. Cần xem đặc trưng trước khi chọn bán kính."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 32,
    "guide": "DBSCAN mở rộng theo các vùng đông điểm thay vì chia toàn bộ dữ liệu quanh K tâm."
  },
  {
    "id": "7.28",
    "label": "BT 7.28",
    "topic": "dbscan",
    "prompt": "Hạn chế chính của DBSCAN?",
    "options": [
      {
        "text": "Không chạy được trên 1000 điểm",
        "why": "Số điểm lớn có thể làm tìm láng giềng tốn bộ nhớ và thời gian. Không có giới hạn toán học ở 1.000 mẫu."
      },
      {
        "text": "Nhạy với ε, minPts và chênh lệch mật độ cụm",
        "why": "Bán kính nhỏ có thể giữ riêng các cụm đông nhưng khiến cụm thưa bị coi là nhiễu. Nới bán kính để cứu cụm thưa có thể nối cả hai cụm vốn tách biệt."
      },
      {
        "text": "Chỉ tìm được cụm hình cầu",
        "why": "Lân cận từng điểm có thể hình cầu trong khoảng cách Euclid, còn cụm do nhiều lân cận nối lại có thể cong hoặc dài."
      },
      {
        "text": "Luôn yêu cầu chuẩn hóa",
        "why": "Nếu khoảng cách gốc đã có ý nghĩa, chẳng hạn các tọa độ cùng đo bằng mét, ta có thể chọn ε theo mét mà không cần chuẩn hóa."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 33,
    "guide": "Một cặp ε và minPts thường được áp dụng trên toàn bộ dữ liệu. Hãy thử dùng cùng một bán kính cho vùng rất đông và vùng rất thưa."
  },
  {
    "id": "7.29",
    "label": "BT 7.29",
    "topic": "dbscan",
    "prompt": "Nếu ε quá lớn, điều gì thường xảy ra?",
    "options": [
      {
        "text": "Tạo nhiều cụm nhỏ",
        "why": "Nhiều mảnh nhỏ thường xuất hiện khi bán kính quá hẹp làm đứt chuỗi kết nối giữa các lõi."
      },
      {
        "text": "Hợp thành một hoặc rất ít cụm",
        "why": "Nếu ε lớn tới mức mỗi điểm thấy toàn bộ N mẫu và minPts ≤ N, mọi điểm đều là lõi kề nhau. Lúc ấy chỉ còn một cụm."
      },
      {
        "text": "Mọi điểm thành nhiễu",
        "why": "Mở rộng lân cận giúp đạt ngưỡng số điểm dễ hơn. Nếu một điểm đã là lõi, tăng ε không biến nó thành nhiễu."
      },
      {
        "text": "Không ảnh hưởng",
        "why": "Trong ví dụ của bài học, điểm 50 chỉ thấy mình ở ε = 2. Ví dụ mở rộng từ mục DBSCAN, nếu nâng ε lên 49 thì nó thấy cả điểm 1, xa nhất trong tập."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 33,
    "guide": "Khi tăng ε, mọi láng giềng cũ vẫn được giữ và có thể có thêm láng giềng mới. Các vùng trước đây rời nhau dễ được nối lại."
  },
  {
    "id": "7.30",
    "label": "BT 7.30",
    "topic": "dbscan",
    "prompt": "Giữ ε và dữ liệu cố định, khi tăng minPts thì số điểm lõi thế nào?",
    "options": [
      {
        "text": "Tăng lên",
        "why": "Điểm đã thiếu láng giềng theo ngưỡng cũ càng không thể đủ theo ngưỡng cao hơn. Vì vậy không thể có thêm lõi."
      },
      {
        "text": "Giảm hoặc giữ nguyên",
        "why": "Trong bài thực hành, với ε = 2, sáu điểm ở hai nhóm đều đếm được 3 điểm kể cả mình. Tăng minPts từ 2 lên 3 vẫn có 6 lõi. Tăng lên 4 thì còn 0."
      },
      {
        "text": "Luôn giữ nguyên",
        "why": "Khi ngưỡng mới vượt số điểm trong lân cận của một lõi cũ, lõi ấy mất tư cách. Vì vậy số lõi không luôn cố định."
      },
      {
        "text": "Không phụ thuộc",
        "why": "Điều kiện làm lõi so trực tiếp số điểm lân cận với minPts. Có lần kết quả không đổi vì chưa vượt ngưỡng của điểm nào."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 33,
    "note": "Bảng in chọn B (giảm đi). Số điểm lõi có thể giữ nguyên, nên phát biểu chặt chẽ là không tăng.",
    "guide": "Giữ nguyên bán kính và dữ liệu thì số hàng xóm từng điểm không đổi. Ta chỉ nâng ngưỡng để được công nhận là lõi."
  },
  {
    "id": "pca01",
    "label": "PCA 01",
    "topic": "pca-co-so",
    "prompt": "Vì sao PCA thường trừ vector trung bình trước khi tính ma trận hiệp phương sai?",
    "options": [
      {
        "text": "Để mọi chiều có phương sai bằng 1",
        "why": "Trừ một hằng số không đổi phương sai. Để phương sai bằng 1 còn phải chia mỗi chiều cho độ lệch chuẩn khác 0 của nó."
      },
      {
        "text": "Để phân tích độ lệch quanh tâm dữ liệu",
        "why": "Hai điểm (1, 2) và (3, 4) có tâm (2, 3). Sau khi trừ tâm, ta được (−1, −1) và (1, 1). Ma trận hiệp phương sai lúc này đo cách các độ lệch biến thiên cùng nhau."
      },
      {
        "text": "Để các chiều tự động độc lập",
        "why": "Nếu hai cột đặc trưng giống hệt nhau, trừ trung bình vẫn cho hai cột giống hệt. Định tâm không đảm bảo độc lập."
      },
      {
        "text": "Để xóa mọi điểm ngoại lai",
        "why": "Mọi điểm đều được dịch cùng một lượng nên khoảng cách giữa chúng giữ nguyên. Một điểm xa các điểm còn lại vẫn ở xa."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      29
    ],
    "guide": "Định tâm là dời gốc tọa độ về điểm trung bình để thấy đám điểm trải rộng theo hướng nào, kể từ tâm của chính nó."
  },
  {
    "id": "pca02",
    "label": "PCA 02",
    "topic": "pca-co-so",
    "prompt": "Theo slide, X̂ có d hàng và N cột, mỗi cột là mẫu đã định tâm. Covariance kích thước d×d là gì?",
    "options": [
      {
        "text": "X̂ᵀX̂/N",
        "why": "X̂ᵀX̂ có kích thước N × N, tính tích giữa từng cặp mẫu. Công thức này chỉ đúng cho S khi quy ước mẫu nằm theo hàng."
      },
      {
        "text": "X̂X̂/N",
        "why": "Nhân hai ma trận cùng cỡ d × N đòi N = d. Kể cả tình cờ vuông, phép nhân đó vẫn không lấy tích hai hàng đặc trưng như yêu cầu."
      },
      {
        "text": "X̂X̂ᵀ/N",
        "why": "Nhân (d × N) với (N × d) cho d × d. Chia từng phần tử cho N theo quy ước đề, ta được $S=\\hat X\\hat X^T/N$."
      },
      {
        "text": "X̂ᵀ/N",
        "why": "X̂ᵀ/N mới đổi hàng thành cột và chia tỷ lệ. Còn thiếu phép nhân để cộng các tích độ lệch."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      11,
      30
    ],
    "guide": "Ma trận hiệp phương sai S so từng cặp đặc trưng bằng trung bình tích độ lệch trên N mẫu. Mỗi đặc trưng ở đây nằm trên một hàng."
  },
  {
    "id": "pca03",
    "label": "PCA 03",
    "topic": "pca-co-so",
    "prompt": "Hai biến đã định tâm có covariance bằng 0. Kết luận nào luôn đúng?",
    "options": [
      {
        "text": "Hai biến độc lập",
        "why": "Ví dụ minh họa, cho X nhận đều −1, 0, 1 và Y = X² − 2/3. Hai biến cùng có trung bình 0, tích lần lượt −1/3, 0, 1/3 triệt tiêu, dù biết X là biết hẳn Y."
      },
      {
        "text": "Hai biến có cùng phương sai",
        "why": "Phương sai nằm trên đường chéo ma trận. Giá trị ngoài đường chéo bằng 0 không buộc hai phần tử trên đường chéo bằng nhau."
      },
      {
        "text": "Mọi mẫu nằm trên một đường thẳng",
        "why": "Nếu các điểm nằm trên đường y = x và x có biến động, hiệp phương sai lại bằng phương sai dương của x. Giá trị 0 không buộc đám điểm thẳng hàng."
      },
      {
        "text": "Hai biến không tương quan tuyến tính",
        "why": "Hai biến không tương quan tuyến tính theo nghĩa hiệp phương sai bằng 0. Nếu muốn tính thêm hệ số tương quan Pearson thì cả hai phương sai phải dương."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      11,
      19
    ],
    "guide": "Hiệp phương sai bằng 0 nghĩa là các tích độ lệch có trung bình bằng 0. Quan hệ cong vẫn có thể tồn tại."
  },
  {
    "id": "pca04",
    "label": "PCA 04",
    "topic": "pca-pho",
    "prompt": "Phương sai dọc hướng đơn vị u là đại lượng nào?",
    "options": [
      {
        "text": "uᵀSu",
        "why": "Với độ lệch v của mỗi mẫu, bình phương tọa độ chiếu là (uᵀv)(vᵀu). Trung bình các vvᵀ chính là S nên kết quả là uᵀSu."
      },
      {
        "text": "uᵀu",
        "why": "uᵀu bằng 1 vì u có độ dài đơn vị. Nó không chứa dữ liệu nên không cho biết đám điểm trải rộng bao nhiêu."
      },
      {
        "text": "trace(S) với mọi u",
        "why": "Trace là tổng các phần tử đường chéo, tức tổng phương sai trên mọi trục của một hệ trực chuẩn. Một hướng thường chỉ giữ một phần."
      },
      {
        "text": "det(S)",
        "why": "Định thức là tích các trị riêng. Nếu đám điểm nằm trên một đường trong mặt phẳng thì định thức bằng 0, dù dọc đường đó vẫn có phương sai."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      11,
      25
    ],
    "guide": "Chiếu mẫu đã trừ tâm lên trục đơn vị u bằng tích vô hướng. Muốn đo độ trải dọc trục ấy, lấy trung bình bình phương các tọa độ chiếu."
  },
  {
    "id": "pca05",
    "label": "PCA 05",
    "topic": "pca-pho",
    "prompt": "S có trị riêng 8, 2 và 0. Tỷ lệ phương sai của thành phần chính thứ nhất?",
    "options": [
      {
        "text": "20%",
        "why": "20% = 2/10 là phần của trục thứ hai. Thành phần thứ nhất được xếp theo trị riêng lớn nhất."
      },
      {
        "text": "80%",
        "why": "Tổng phương sai là 8 + 2 + 0 = 10. Trục đầu giữ 8/10 = 0,8, đổi ra phần trăm là 80%."
      },
      {
        "text": "100%",
        "why": "Trục thứ ba không đóng góp nhưng trục thứ hai vẫn mang 2 đơn vị. Phải giữ cả hai trục đầu mới có 100%."
      },
      {
        "text": "8%",
        "why": "8 là lượng phương sai tuyệt đối. Viết 8% đã ngầm dùng tổng 100 trong khi tổng thực chỉ là 10."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      31
    ],
    "guide": "Mỗi trị riêng cho phương sai dọc một trục chính. Muốn tính tỷ lệ phải chia cho tổng các trị riêng."
  },
  {
    "id": "pca06",
    "label": "PCA 06",
    "topic": "pca-pho",
    "prompt": "S có trị riêng 9,4,2,1. K nhỏ nhất để giữ ít nhất 80% phương sai?",
    "options": [
      {
        "text": "1",
        "why": "Một trục giữ 9/16 = 56,25%. Dù 9 là trị riêng lớn nhất, một mình nó chưa đủ."
      },
      {
        "text": "3",
        "why": "Ba trục giữ 15/16 = 93,75%. Đạt tỷ lệ nhưng có thể bỏ trục thứ ba mà vẫn đạt, nên chưa nhỏ nhất."
      },
      {
        "text": "2",
        "why": "Hai trục cho tổng 9 + 4 = 13, đạt 13/16 = 81,25%. Một trục mới đạt 56,25%, vậy K nhỏ nhất bằng 2."
      },
      {
        "text": "4",
        "why": "Giữ cả bốn trục cho 100% phương sai nhưng không giảm được chiều nào. Đề chỉ cần ít nhất 80%."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      11,
      31
    ],
    "guide": "Sắp trị riêng giảm dần rồi cộng từ đầu. Dừng ngay lần đầu tổng tích lũy đạt ít nhất 0,8 × (9 + 4 + 2 + 1) = 12,8."
  },
  {
    "id": "pca07",
    "label": "PCA 07",
    "topic": "pca-chieu",
    "prompt": "x=(4,2)ᵀ, trung bình (2,1)ᵀ và u=(1,0)ᵀ. Tọa độ PCA trên u là bao nhiêu?",
    "options": [
      {
        "text": "2",
        "why": "Tọa độ chiếu là z = uᵀ(x − μ) = 1 × 2 + 0 × 1 = 2. Trục nằm ngang nên chỉ giữ độ lệch ngang."
      },
      {
        "text": "4",
        "why": "4 là tọa độ ngang ban đầu. Chiếu thẳng x mà chưa dịch gốc sẽ cho 4 thay vì khoảng lệch tính từ 2."
      },
      {
        "text": "1",
        "why": "1 là độ lệch dọc. Nó sẽ được giữ nếu u = (0, 1)ᵀ, trong khi đề chọn trục kia."
      },
      {
        "text": "0",
        "why": "Hệ số 0 chỉ loại phần dọc. Muốn cả hình chiếu bằng 0, độ lệch phải vuông góc với u hoặc bằng vector 0."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      11,
      33
    ],
    "guide": "Gốc của hệ PCA đặt ở trung bình μ. Trước khi đo dọc hướng u, tính độ lệch x − μ = (4 − 2, 2 − 1)ᵀ = (2, 1)ᵀ."
  },
  {
    "id": "pca08",
    "label": "PCA 08",
    "topic": "pca-chieu",
    "prompt": "Với μ=(2,1), u=(1,0) và điểm chiếu z=2, tái tạo điểm trong hệ gốc ra sao?",
    "options": [
      {
        "text": "(2,0)",
        "why": "zu = 2 × (1, 0) = (2, 0) mới là độ dịch tính từ tâm. Còn thiếu vị trí tâm trong hệ gốc."
      },
      {
        "text": "(4,1)",
        "why": "Dùng μ + zu = (2, 1) + (2, 0) = (4, 1). Chiều thứ hai giữ mức nền 1 vì hướng u không có thành phần dọc."
      },
      {
        "text": "(4,2)",
        "why": "(4, 2) có thể là một điểm gốc cho cùng tọa độ z. Tuy nhiên từ z không thể suy ra phần lệch dọc đã mất."
      },
      {
        "text": "(0,1)",
        "why": "(0, 1) bằng μ − zu. Đó là đi ngược hướng u khi z dương, tức dùng nhầm dấu của tọa độ."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      27
    ],
    "guide": "Dựng lại điểm bằng cách đi từ tâm μ một đoạn có hướng z dọc theo u. Mỗi chiều bị bỏ nhận lại giá trị trung bình của chiều đó khi trục giữ nằm ngang."
  },
  {
    "id": "pca09",
    "label": "PCA 09",
    "topic": "pca-pho",
    "prompt": "Nếu đổi vector riêng đơn vị u thành −u thì điều gì xảy ra?",
    "options": [
      {
        "text": "Phương sai tăng gấp đôi",
        "why": "Tọa độ đổi từ z thành −z. Bình phương không đổi nên phương sai cũng không đổi, không có hệ số 2."
      },
      {
        "text": "Mất tính trực giao",
        "why": "Nếu u vuông góc với v thì uᵀv = 0. Đổi dấu u vẫn cho −0 = 0 và độ dài u vẫn bằng 1."
      },
      {
        "text": "Điểm tái tạo phản xạ sang phía đối diện",
        "why": "Phản xạ chỉ xảy ra nếu đảo hướng cơ sở mà giữ nguyên con số cũ. Chiếu lại theo hướng mới sẽ đổi cả hai dấu."
      },
      {
        "text": "Điểm số chiếu đổi dấu, phép chiếu hình học giữ nguyên",
        "why": "Với v là mẫu đã trừ tâm, (−u)ᵀv = −z. Khi dựng lại, (−u)(−z) = uz nên điểm chiếu giữ nguyên, kể cả sau khi cộng lại tâm."
      }
    ],
    "key": "D",
    "accept": "D",
    "page": 0,
    "slide": [
      11,
      31
    ],
    "guide": "Đổi u thành −u giống như đảo chiều đánh số trên cùng một trục. Phân biệt con số ghi trên trục và vị trí điểm trong không gian."
  },
  {
    "id": "pca10",
    "label": "PCA 10",
    "topic": "pca-chieu",
    "prompt": "Phổ covariance là (5,3,1), giữ hai trục. Sai số tái tạo bình phương trung bình trên mỗi mẫu bằng bao nhiêu theo 1/N?",
    "options": [
      {
        "text": "8",
        "why": "8 = 5 + 3 là lượng giữ được trên hai trục đầu. Lỗi chỉ nằm ở phần chưa dựng lại được."
      },
      {
        "text": "9",
        "why": "9 = 5 + 3 + 1 là tổng ban đầu. Đây sẽ là lỗi nếu bỏ hết các trục và chỉ trả tâm."
      },
      {
        "text": "1",
        "why": "Giữ hai trục lớn nhất, còn đúng trục có trị riêng 1. Lỗi là 9 − 8 = 1 đơn vị bình phương trên mỗi mẫu, không chia thêm cho N."
      },
      {
        "text": "1/9",
        "why": "1/9 là tỷ lệ phương sai bị mất so với tổng. Đề hỏi lượng lỗi tuyệt đối, chưa chuẩn hóa theo tổng."
      }
    ],
    "key": "C",
    "accept": "C",
    "page": 0,
    "slide": [
      11,
      27
    ],
    "guide": "Theo quy ước chia N, mỗi trị riêng đã là phương sai trung bình trên mẫu. Lỗi tái tạo bình phương trung bình bằng tổng phương sai trên các trục bị bỏ."
  },
  {
    "id": "pca11",
    "label": "PCA 11",
    "topic": "pca-co-so",
    "prompt": "Đặc trưng đo bằng đồng và bằng mét có thang số rất khác nhau. Lựa chọn nào hợp lý trước PCA?",
    "options": [
      {
        "text": "Luôn giữ nguyên vì PCA bất biến theo thang",
        "why": "Đổi từ đồng sang triệu đồng chia tọa độ cho một triệu và phương sai cho một nghìn tỷ. Trục chính vì thế có thể thay đổi."
      },
      {
        "text": "Cân nhắc chuẩn hóa bằng thống kê train nếu muốn hai chiều có trọng lượng tương đương",
        "why": "Nếu muốn hai biến có thang biến động ngang nhau, trừ trung bình rồi chia độ lệch chuẩn khác 0 của từng cột. Tính các số đó trên tập học và dùng lại cho mẫu mới."
      },
      {
        "text": "Fit scaler trên cả tập test",
        "why": "Đưa test vào tính trung bình và độ lệch chuẩn làm thông tin của tập đánh giá ảnh hưởng phép biến đổi, dù chưa hề đọc nhãn."
      },
      {
        "text": "Nhân cả hai chiều với 0",
        "why": "Nhân 0 làm mọi điểm trùng nhau. Tổng phương sai bằng 0 nên không còn hướng biến thiên để khai thác."
      }
    ],
    "key": "B",
    "accept": "B",
    "page": 0,
    "slide": [
      11,
      18
    ],
    "guide": "PCA chọn hướng có phương sai lớn. Một biến có thể trông biến động hơn chỉ vì đang được đo bằng đơn vị nhỏ hơn."
  },
  {
    "id": "pca12",
    "label": "PCA 12",
    "topic": "pca-chieu",
    "prompt": "Trong ví dụ khuôn mặt Yale, ý nghĩa của eigenface là gì?",
    "options": [
      {
        "text": "Một hướng biến thiên chính trong không gian pixel",
        "why": "Eigenface là một vector riêng biểu diễn một hướng biến thiên của độ sáng. Sắp các phần tử lại theo khung ảnh sẽ thấy vùng nào sáng lên hay tối đi khi tăng hệ số của hướng đó."
      },
      {
        "text": "Một nhãn người đã được huấn luyện có giám sát",
        "why": "PCA học từ các vector ảnh mà không cần tên người. Muốn nhận diện danh tính phải có thêm bước đối chiếu hoặc phân loại."
      },
      {
        "text": "Chính ảnh gốc bắt buộc có trong tập",
        "why": "Một hướng biến thiên được tính từ cả tập ảnh đã trừ tâm. Nó có thể có thành phần âm và không cần trùng ảnh chụp nào."
      },
      {
        "text": "Một cụm các ảnh có cùng người",
        "why": "Một cụm là tập các ảnh. Eigenface lại là một trục dùng chung, trên đó mỗi ảnh có một tọa độ riêng."
      }
    ],
    "key": "A",
    "accept": "A",
    "page": 0,
    "slide": [
      11,
      36
    ],
    "guide": "Xếp độ sáng các điểm ảnh thành vector. Sau khi trừ mặt trung bình, PCA tìm những hướng mà các khuôn mặt khác nhau nhiều nhất."
  }
];
