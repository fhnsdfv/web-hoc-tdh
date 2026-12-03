---
title: "Nguồn sai số, độ chính xác tuyệt đối và độ lặp lại"
sources: [iso-9283, wiki-robot-calibration, kuric-pose-repeatability, kim-armada-2025, bonev-repeatability, robodk-robot-calibration]
terms: [repeatability, absolute-accuracy, barycenter, backlash, stiffness, robot-calibration]
verified: false
---

## Mục tiêu bài học
- Phân biệt độ lặp lại và độ chính xác tuyệt đối của robot.
- Biết cách đo và tính độ lặp lại, độ chính xác tư thế theo ISO 9283.
- Nêu được các nguồn sai số, và giải thích vì sao robot lặp lại tốt nhưng chính xác tuyệt đối kém.

## Lý thuyết

### Độ lặp lại và độ chính xác
Cho robot đi nhiều lần đến cùng một tư thế ra lệnh (command pose), lần nào cũng tiếp cận từ cùng một hướng, rồi đo vị trí thật robot đạt được mỗi lần. Các vị trí đo tạo thành một đám điểm. Tâm của đám điểm (barycenter) G là điểm có tọa độ bằng trung bình tọa độ các lần đo.

- **Độ lặp lại tư thế (RP):** cho biết đám điểm chụm đến mức nào. ISO 9283 định nghĩa đây là mức độ gần nhau giữa các vị trí đạt được sau n lần đến cùng một tư thế ra lệnh theo cùng một hướng. Có thể hình dung RP là bán kính một quả cầu tâm G, bao lấy các điểm đo.
- **Độ chính xác tư thế (AP):** cho biết tâm G lệch bao xa so với tư thế ra lệnh.

Hai đại lượng này độc lập với nhau. Robot công nghiệp thường lặp lại rất tốt nhưng chính xác tuyệt đối kém: lần nào robot cũng về đúng một chỗ, nhưng chỗ đó lệch khỏi tọa độ tính toán.

![Bốn trường hợp kết hợp độ lặp lại và độ chính xác](../images/n3-chinh-xac-lap-lai.svg)

### Đo theo ISO 9283
Bản gốc ISO 9283 phải mua. Phần dưới đây tóm tắt theo các tài liệu đo kiểm công khai có trích dẫn tiêu chuẩn này.
- **Khối lập phương ISO:** một khối lập phương tưởng tượng, đặt ở vùng robot làm việc nhiều nhất, lấy thể tích lớn nhất có thể.
- **5 điểm đo P1–P5:** nằm trên một mặt phẳng chéo của khối. P1 ở tâm, P2–P5 ở gần bốn góc.
- **Ít nhất 30 chu kỳ:** robot đi lần lượt qua 5 điểm, lặp lại ít nhất 30 lần.
- **Tiếp cận một chiều:** mỗi điểm luôn được tiếp cận từ cùng một hướng, để giảm ảnh hưởng của độ rơ ở các khớp. Nếu tiếp cận từ hai hay nhiều hướng, độ lặp lại đo được có thể lớn hơn vài lần.

Với n lần đến một điểm đo, các đại lượng được tính như sau:

```
Tâm:           G = (x̄, ȳ, z̄)        trung bình tọa độ các lần đo
Khoảng cách:   l_j = |P_j − G|       từ lần đo thứ j đến tâm
Độ lặp lại:    RP = l̄ + 3·S_l       l̄: trung bình các l_j, S_l: độ lệch chuẩn của các l_j
Độ chính xác:  AP = |G − C|          C: vị trí ra lệnh
```

### Hãng công bố những gì
- **Chỉ có độ lặp lại:** đây là chỉ số vị trí duy nhất các hãng robot ghi trong catalogue, thường từ 0,010 mm đến 0,100 mm.
- **Đo thử thực tế:** nhóm của Ilian Bonev đo hai robot và được kết quả sau. Phép đo này không theo đúng quy trình ISO 9283.

  | Robot | Hãng công bố | Trung bình đo được | Xấu nhất ở một số hướng dụng cụ |
  |---|---|---|---|
  | FANUC LR Mate 200iC | 0,020 mm | 0,020 mm | 0,040 mm |
  | ABB IRB 120 | 0,010 mm | 0,013 mm | 0,018 mm |

- **Độ chính xác tuyệt đối:** con số này thay đổi theo hãng, đời robot và tuổi robot. RoboDK nêu rằng hiệu chuẩn có thể cải thiện độ chính xác từ 2 đến 10 lần (bài 3).

### Nguồn sai số
Wikipedia chia sai số thành ba mức, ứng với ba mức hiệu chuẩn:
1. **Lệch điểm không của khớp:** góc khớp thật khác góc khớp bộ điều khiển báo. Sửa bằng hiệu chuẩn điểm không, hay mastering (bài 4).
2. **Sai số hình học:** chiều dài khâu và góc giữa các trục khớp khác với thiết kế. Sửa bằng hiệu chuẩn động học (bài 3).
3. **Sai số phi hình học:** gồm độ cứng vững hữu hạn (khâu và khớp bị võng theo tải), độ mềm của khớp, ma sát. Độ rơ hộp số cũng gây sai lệch, nhất là khi tiếp cận từ nhiều hướng.

Thường chỉ cần hiệu chuẩn mức 1 và mức 2 là đủ cho đa số nhu cầu thực tế.

### Vì sao lặp lại tốt mà chính xác kém
Sai số hình học gần như cố định: ở cùng một tư thế, lần nào robot cũng mắc đúng một sai số như nhau. Vì vậy các lần đo vẫn chụm lại (lặp lại tốt), chỉ có tâm của chúng bị lệch (chính xác kém).

Sai số này rất nhạy theo góc. Ví dụ, khớp 2 lệch điểm không chỉ 0,01°, với tầm với 1 m thì đầu dụng cụ đã lệch:

```
1000 mm × 0,01° × π/180 ≈ 0,17 mm
```

Con số này đã lớn gấp nhiều lần độ lặp lại hãng công bố.

Hệ quả cho việc lập trình:
- **Dạy điểm trực tiếp dựa vào độ lặp lại.** Điểm được lưu đúng ở chỗ robot đã thật sự đến, nên sai số hình học tự triệt tiêu.
- **Lập trình offline cần cả độ chính xác tuyệt đối.** Điểm được tính từ mô hình, nên mọi sai số hình học đều hiện ra (chương 6). Hiệu chuẩn robot giúp cải thiện rõ độ chính xác của chương trình lập offline.

## Ví dụ trên máy thực tế
Robot được lệnh đi 5 lần đến C = (500, 0, 300) mm, lần nào cũng tiếp cận từ cùng một hướng. Đây là ví dụ rút gọn; ISO 9283 yêu cầu ít nhất 30 chu kỳ. Kết quả đo (mm):

| Lần | x | y | z | l_j (đến G) |
|---|---|---|---|---|
| 1 | 500,112 | 0,083 | 299,951 | 0,005 |
| 2 | 500,128 | 0,071 | 299,962 | 0,019 |
| 3 | 500,105 | 0,094 | 299,948 | 0,017 |
| 4 | 500,121 | 0,078 | 299,957 | 0,008 |
| 5 | 500,119 | 0,089 | 299,942 | 0,012 |

Tính toán:

```
G   = (500,117; 0,083; 299,952)
l̄   ≈ 0,012 mm    S_l ≈ 0,006 mm
RP  = 0,012 + 3 × 0,006 ≈ 0,030 mm
G − C = (0,117; 0,083; −0,048)
AP  = √(0,117² + 0,083² + 0,048²) ≈ 0,151 mm
```

Độ lặp lại khoảng 0,03 mm, nhưng tâm lệch khoảng 0,15 mm, tức kém hơn 5 lần.
- **Nếu dạy điểm trực tiếp:** chỉ phải chịu sai số khoảng 0,03 mm.
- **Nếu tính điểm từ mô hình** (lập trình offline, chưa hiệu chuẩn): robot sẽ lệch khoảng 0,15 mm ở vùng này.

## Lưu ý theo hãng
- **Đọc catalogue:**
  - Con số ghi trong catalogue thường là độ lặp lại tư thế, không phải độ chính xác tuyệt đối.
  - Nên xem hãng có ghi là đo theo ISO 9283 hay không.
  - Độ lặp lại thay đổi theo vùng làm việc và hướng dụng cụ, như kết quả đo ở trên cho thấy.
- **Thiết bị đo:** độ lặp lại cỡ 0,01 mm cần thiết bị đo rất chính xác, như đồng hồ so ba trục hay giao thoa kế laser. Theo Bonev, laser tracker không đủ chính xác để đo biến động vị trí cỡ 0,010 mm.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
