---
title: "Đường đi và quỹ đạo; không gian khớp và không gian Đề-các"
sources: [lynch-park-modern-robotics, uhh-intro-robotics, ur-script-manual]
terms: [path, trajectory-planning, joint-space, cartesian-space, singularity]
verified: false
---

## Mục tiêu bài học
- Phân biệt đường đi (hình học) và quỹ đạo (có thời gian).
- So sánh quy hoạch trong không gian khớp và trong không gian Đề-các.
- Chọn đúng kiểu chuyển động cho từng đoạn của chương trình robot.

## Lý thuyết

### Đường đi và quỹ đạo
Lynch & Park tách bài toán chuyển động thành hai phần:
- **Đường đi θ(s):** hình dạng hình học của chuyển động. Tham số s chạy từ 0 (đầu) tới 1 (cuối), **không có thời gian**.
- **Quy luật thời gian s(t):** tại thời điểm t thì robot đang ở đâu trên đường đi. Phần này quyết định vận tốc và gia tốc.

Ghép hai phần lại được **quỹ đạo θ(s(t))**: robot ở đâu tại mỗi thời điểm. Tách như vậy rất tiện: cùng một đường đi có thể chạy nhanh hay chậm, êm hay gắt, chỉ bằng cách đổi quy luật thời gian (bài 5.2).

### Hai không gian để quy hoạch
![Nội suy khớp và nội suy Đề-các giữa hai điểm A và B](../images/n3-khop-va-de-cac.svg)

**Không gian khớp:** nội suy thẳng từng góc khớp, θ(s) = θ_đầu + s·(θ_cuối − θ_đầu).
- **Ưu điểm:**
  - Đơn giản.
  - Không phải giải động học nghịch dọc đường, nên không bị ảnh hưởng bởi điểm kỳ dị.
  - Nếu hai đầu nằm trong giới hạn khớp thì cả đoạn cũng nằm trong giới hạn.
- **Nhược điểm:** TCP đi theo một đường cong khó đoán trước.

**Không gian Đề-các:** nội suy tư thế TCP, ví dụ đi thẳng từ A tới B.
- **Ưu điểm:** TCP đi đúng đường mong muốn. Bắt buộc dùng cho hàn, dán keo, cắt, đi vào khe hẹp.
- **Nhược điểm:** ba khó khăn mà cả Lynch & Park và bài giảng của ĐH Hamburg đều nêu:
  1. Hai đầu tới được nhưng **điểm giữa có thể không tới được**: ra ngoài vùng làm việc hoặc va chạm.
  2. **Đi gần điểm kỳ dị** thì vận tốc khớp quá lớn.
  3. **Điểm đầu và điểm cuối tới được nhưng thuộc hai cấu hình khác nhau** (bài 3.1). Robot không thể đổi cấu hình giữa chừng một đường thẳng.

### Quy tắc chọn
| Đoạn chương trình | Kiểu chuyển động |
|---|---|
| Chạy không tải giữa các vị trí, về vị trí chờ | Chuyển động khớp: nhanh, an toàn với điểm kỳ dị |
| Tiếp cận và rời điểm gắp, đặt (vài chục mm cuối) | Đường thẳng: đi đúng phương, không quẹt vào chi tiết |
| Hàn, dán keo, cắt, đo | Đường thẳng hoặc cung tròn |

## Ví dụ trên máy thực tế
Chu trình gắp–đặt điển hình có 6 bước:
1. Từ vị trí chờ, **chạy khớp** tới điểm phía trên chi tiết, cao hơn 50 mm.
2. **Đi thẳng** xuống điểm gắp.
3. Đóng kẹp.
4. **Đi thẳng** lên 50 mm.
5. **Chạy khớp** sang phía trên điểm đặt.
6. **Đi thẳng** xuống, mở kẹp, đi thẳng lên.

Nếu viết toàn bộ bằng đường thẳng, chương trình chậm hơn và dễ gặp lỗi điểm kỳ dị khi đi ngang trước robot. Nếu viết toàn bộ bằng chuyển động khớp, TCP có thể quẹt ngang chi tiết lúc hạ xuống.

## Lưu ý theo hãng
- **Universal Robots:**
  - `movej` là chuyển động "thẳng trong không gian khớp".
  - `movel` là chuyển động thẳng trong không gian dụng cụ.
  - `movej` nhận đích là bộ góc khớp hoặc một tư thế. Nếu là tư thế, robot tính động học nghịch một lần ở điểm đích, không tính dọc đường.
- **ABB:**
  - `MoveJ`: chuyển động khớp.
  - `MoveL`: thẳng.
  - `MoveC`: cung tròn.
  - `MoveAbsJ`: chuyển động tới bộ góc khớp tuyệt đối.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
