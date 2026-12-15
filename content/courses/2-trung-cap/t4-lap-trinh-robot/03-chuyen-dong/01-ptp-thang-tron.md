---
title: "Chuyển động khớp, thẳng và tròn"
sources: [abb-rapid-reference, ur-script-manual]
terms: [ptp-motion, linear-motion, circular-motion, tool-center-point, joint-space, cartesian-space]
verified: false
---

## Mục tiêu bài học
- Phân biệt ba kiểu chuyển động cơ bản của robot.
- Chọn kiểu chuyển động phù hợp cho từng đoạn đường.
- Đọc được lệnh chuyển động của ABB RAPID và UR Script.

## Lý thuyết

### Ba kiểu chuyển động
| Kiểu | ABB RAPID | UR Script | Đường đi của TCP |
|---|---|---|---|
| **Khớp** (PTP) | `MoveJ` | `movej` | Không phải đường thẳng; các trục cùng tới đích một lúc |
| **Thẳng** | `MoveL` | `movel` | Đường thẳng tới đích |
| **Tròn** | `MoveC` | `movec` | Cung tròn qua một điểm trung gian tới đích |

Theo manual RAPID:
- **MoveJ** dùng để đưa robot **nhanh** từ điểm này sang điểm khác khi đường đi **không cần thẳng**; robot và trục ngoài đi theo đường không thẳng, **tất cả trục tới đích cùng lúc**.
- **MoveL** đưa TCP theo **đường thẳng**; cũng dùng để xoay hướng dụng cụ khi TCP đứng yên.
- **MoveC** đưa TCP theo **cung tròn**: cung xác định bởi điểm đầu, điểm trên cung và điểm đích; hướng dụng cụ thường giữ không đổi so với cung.

Theo UR Script:
- `movej`: tốc độ, gia tốc tính theo **khớp dẫn** (rad/s, rad/s²).
- `movel`, `movec`: tốc độ, gia tốc tính theo **dụng cụ** (m/s, m/s²); tốc độ dụng cụ không đổi trên đường đi.
- `movec` chỉ dùng khi robot đang đứng yên hoặc đến từ một `movej`/`movel` có trộn.

![Ba kiểu chuyển động: khớp, thẳng, tròn](../images/t4-kieu-chuyen-dong.svg)

### Chọn kiểu nào
| Đoạn đường | Kiểu | Lý do |
|---|---|---|
| Từ điểm chờ tới gần điểm gắp, không gian trống | Khớp | Nhanh, tránh điểm kỳ dị |
| Hạ xuống gắp, nhấc lên, đưa vào khuôn | Thẳng | Biết chắc đường đi, không va đồ gá |
| Bôi keo, hàn theo cung | Tròn | Đúng biên dạng |

Lưu ý: chuyển động khớp không đi đường thẳng, nên trong cell chật phải kiểm (mô phỏng hoặc chạy chậm) để chắc không va.

### Đọc lệnh
```
! ABB RAPID
MoveJ pApproach, v1000, z50, tGripper \WObj:=wobjPallet;
MoveL pPick,     v200,  fine, tGripper \WObj:=wobjPallet;

# UR Script
movej(p_approach, a=1.2, v=1.0, r=0.05)
movel(p_pick, a=0.5, v=0.2, r=0)
```
- RAPID: điểm đích, tốc độ (`v1000` = 1000 mm/s), vùng (`z50` hoặc `fine`, chương 3.2), dụng cụ, hệ tọa độ phôi.
- UR: điểm đích, gia tốc `a`, tốc độ `v`, bán kính trộn `r`.

## Ví dụ trên máy thực tế
**Gắp từ pallet:**
1. `MoveJ` tới điểm tiếp cận trên điểm gắp 100 mm.
2. `MoveL` hạ xuống điểm gắp, tốc độ thấp, dừng chính xác.
3. Đóng tay gắp, chờ xác nhận.
4. `MoveL` nhấc thẳng lên điểm tiếp cận.
5. `MoveJ` sang điểm tiếp cận của vị trí đặt.

## Lưu ý theo hãng
- Tên lệnh khác nhau theo hãng (ABB MoveJ/MoveL/MoveC, UR movej/movel/movec…) nhưng ba kiểu chuyển động là chung.
- Tốc độ chuyển động khớp của UR tính theo khớp dẫn, không phải theo TCP; muốn TCP chạy đúng m/s thì dùng `movel`.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
