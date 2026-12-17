---
title: "Mạch nối tiếp, song song và định luật Kirchhoff"
sources: [kuphaldt-liec, kuphaldt-lia]
terms: [series-circuit, parallel-circuit, kirchhoffs-laws, resistance, voltage, electric-current, short-circuit]
verified: false
---

## Mục tiêu bài học
- Nhận ra phần tử nào mắc nối tiếp, phần tử nào mắc song song trên sơ đồ.
- Dùng hai định luật Kirchhoff để kiểm tra dòng và áp trong mạch.
- Dự đoán mạch sẽ ra sao khi một phần tử bị hở mạch hoặc ngắn mạch.

## Lý thuyết

### Nối tiếp và song song
| | Nối tiếp | Song song |
|---|---|---|
| Cách nối | Các phần tử nối thành một đường duy nhất | Các phần tử cùng nối vào hai điểm chung |
| Dòng điện | **Như nhau** qua mọi phần tử | Chia ra các nhánh, tổng bằng dòng chung |
| Điện áp | Chia cho các phần tử, tổng bằng điện áp nguồn | **Như nhau** trên mọi nhánh |
| Điện trở tương đương | R = R₁ + R₂ + … | 1/R = 1/R₁ + 1/R₂ + … |

Trong tủ điện, các tải thường được mắc **song song** vào nguồn: mỗi cuộn rơ-le, mỗi đèn báo đều nhận đủ 24 V và bật tắt độc lập với nhau.

![Mạch nối tiếp và mạch song song: cách chia dòng và áp](../images/c1-noi-tiep-song-song.svg)

### Định luật Kirchhoff
- **Định luật dòng (KCL):** tổng dòng đi vào một nút bằng tổng dòng đi ra. Không có điện tích nào "mất" ở chỗ nối dây.
- **Định luật áp (KVL):** đi hết một vòng kín, tổng các điện áp tăng bằng tổng các điện áp giảm. Nói cách khác, tổng đại số điện áp trong một vòng bằng không.

Hai định luật này đúng cho mọi mạch, kể cả khi không dùng được công thức nối tiếp, song song đơn giản.

### Tiếp điểm nối tiếp và song song
Trong mạch điều khiển, tiếp điểm cũng nối tiếp hoặc song song:
- Hai tiếp điểm **nối tiếp**: cuộn dây chỉ có điện khi **cả hai** cùng đóng (phép VÀ).
- Hai tiếp điểm **song song**: cuộn dây có điện khi **một trong hai** đóng (phép HOẶC).

Đây chính là nền của sơ đồ thang (ladder) ở chương 4 và ở khóa PLC cơ bản.

### Hở mạch và ngắn mạch
Theo phần phân tích hỏng mạch trong sách của Kuphaldt:
- **Hở mạch** trong mạch nối tiếp: dòng bằng 0 ở **mọi** phần tử, toàn bộ điện áp nguồn dồn lên chỗ hở.
- **Hở một nhánh** trong mạch song song: chỉ nhánh đó mất dòng, các nhánh khác vẫn chạy.
- **Ngắn mạch** một nhánh song song: điện trở tương đương gần bằng 0, dòng từ nguồn tăng rất lớn. Đó là lý do mỗi mạch phải có CB hoặc cầu chì (chương 2).

## Ví dụ trên máy thực tế
**1. Đo tìm chỗ hở.** Cuộn contactor không hút. Mạch gồm nút Stop (thường đóng), nút Start, cuộn dây, tất cả nối tiếp trên nguồn 24 VDC:
- Đo áp qua từng phần tử khi đang nhấn Start.
- Nếu chỉ có một chỗ hở, phần tử nào có đủ 24 V giữa hai đầu thì đó là chỗ hở (theo KVL, toàn bộ điện áp dồn vào chỗ hở).
- Phần tử còn tốt, có dòng bằng 0, thì áp hai đầu bằng 0.

**2. Kiểm tra dòng tổng.** Ba cuộn rơ-le mắc song song lấy 25 mA, 25 mA và 40 mA. Theo KCL, dây chung về nguồn mang 25 + 25 + 40 = 90 mA.

## Lưu ý theo hãng
- Định luật Kirchhoff, mạch nối tiếp và song song là kiến thức chung, không khác nhau theo hãng thiết bị.
- Dòng tiêu thụ của cuộn rơ-le, cuộn contactor, van điện từ lấy theo datasheet của hãng khi cộng dòng tổng cho nguồn 24 V.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
