## Ý chính
- **Khởi động trực tiếp:** đơn giản, mômen khởi động 1,9 đến 2,1 lần, dòng khởi động 5,5 đến 7 lần định mức (ABB). Kuphaldt nêu dòng khởi động có thể tới khoảng 10 lần.
- **Mạch tự giữ:**
  - tiếp điểm thường mở của contactor mắc song song với nút Start;
  - Stop (thường đóng) và rơ-le nhiệt 95-96 mắc nối tiếp phía trước, nên Stop luôn thắng Start;
  - mất điện rồi có điện lại thì không tự chạy.
- **Rơ-le nhiệt** chọn theo động cơ; CB và cầu chì chọn theo dây. Động cơ ba pha mất một pha thì không tự khởi động được; đang chạy tải nặng thì có thể bị ghì đứng.
- **Đảo chiều:**
  - đổi hai pha bất kỳ, dùng hai contactor;
  - mỗi chiều có Start và tự giữ riêng;
  - khóa chéo bằng tiếp điểm thường đóng của contactor kia, vì hai contactor cùng đóng là ngắn mạch pha – pha;
  - bộ lắp sẵn có thêm khóa chéo cơ khí; Siemens yêu cầu thời gian chuyển 50 ms từ 500 V, khuyên 30 ms từ 400 V (cuộn AC).
- **Hãm ngược, nhấp chạy** thuộc loại AC-4, phải chọn contactor theo định mức AC-4.
- **Sao – tam giác:**
  - dòng và mômen khởi động đều còn một phần ba, nên chỉ hợp với máy khởi động không tải, quán tính nhỏ;
  - chuyển khi đạt ít nhất 80 % tốc độ;
  - động cơ phải có 6 đầu dây và điện áp định mức đấu tam giác bằng điện áp lưới.
- **Trình tự sao – tam giác:** K2 sao + K1 nguồn → 6 đến 10 s → K2 mở → khoảng 50 ms → K3 tam giác đóng. K2 và K3 khóa chéo nhau.
- **Chọn thiết bị (Siemens):** sao 0,33·Ie; nguồn và tam giác 0,58·Ie; rơ-le nhiệt chỉnh 0,58·Ie. Đấu ưu tiên L1→U1, V2; L2→V1, W2; L3→W1, U2 để xung dòng lúc chuyển nhỏ.

## Công thức cần nhớ
```
Tự giữ:   [F2 95-96] — [Stop NC] — ( [Start NO] ∥ [K 13-14] ) — (K)
Đảo chiều: K1 nhánh có [K2 NC] nối tiếp; K2 nhánh có [K1 NC] nối tiếp
Sao–tam giác: I_kđ, M_kđ = 1/3 trực tiếp;  K2 = 0,33·Ie;  K1, K3, F2 = 0,58·Ie
```

## Tự kiểm tra
1. Vì sao mạch tự giữ không làm máy tự chạy lại khi có điện trở lại?
2. Thợ đấu tiếp điểm tự giữ song song với cả cụm Stop và Start. Hậu quả?
3. Hai contactor đảo chiều cùng đóng thì chuyện gì xảy ra? Kể hai lớp bảo vệ chống chuyện này.
4. Động cơ 400 V ghi "230 V/400 V" có dùng khởi động sao – tam giác trên lưới 400 V được không?
5. Động cơ 30 kW, nhãn ghi 60 A, khởi động sao – tam giác. Chỉnh rơ-le nhiệt bao nhiêu nếu nó đặt ở nhánh contactor nguồn?

<details><summary>Đáp án</summary>
1. Mất điện thì contactor nhả, tiếp điểm tự giữ mở ra; có điện lại thì nhánh vẫn hở cho tới khi nhấn Start.<br>2. Nhấn Stop không dừng được động cơ, vì dòng đi vòng qua tiếp điểm tự giữ.<br>3. Ngắn mạch pha – pha (ví dụ L1 với L3). Hai lớp: khóa chéo điện bằng tiếp điểm thường đóng của contactor kia; khóa chéo cơ khí giữa hai contactor (kèm thời gian chuyển).<br>4. Không: đấu tam giác của động cơ này là 230 V, không bằng điện áp lưới 400 V. Cần động cơ "400 V/690 V".<br>5. Khoảng 0,58 × 60 ≈ 35 A.
</details>
