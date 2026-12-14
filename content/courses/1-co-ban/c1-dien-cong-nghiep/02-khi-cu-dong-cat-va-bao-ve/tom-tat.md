## Ý chính
- **Khí cụ điện** dùng để đóng, cắt, điều khiển và bảo vệ mạch điện. Khí cụ hạ thế dùng dưới 1000 V.
- **Quá tải và ngắn mạch:**
  - quá tải là dòng lớn hơn định mức một chút, cần cắt sau một thời gian;
  - ngắn mạch là dòng rất lớn, cần cắt gần như tức thời.
- **Cầu chì:** mắc nối tiếp, chảy đứt khi quá dòng, phải thay mới. Loại cháy chậm chịu được dòng khởi động động cơ.
- **MCB:**
  - có phần nhiệt (quá tải) và phần điện từ (ngắn mạch);
  - đường cong B (3–5 In), C (5–10 In), D (10–20 In), K (10–14 In), Z (2–3 In);
  - khả năng cắt ghi bằng Icn (IEC 60898) hoặc Icu/Ics (IEC 60947-2).
- **Contactor:**
  - cuộn hút A1-A2, tiếp điểm chính L→T, tiếp điểm phụ hai chữ số (đơn vị 1-2 thường đóng, 3-4 thường mở);
  - chọn theo loại sử dụng: động cơ dùng AC-3, hay nhấp chạy, hãm ngược thì xét AC-4;
  - tiếp điểm gương là tiếp điểm phụ thường đóng không thể đóng cùng tiếp điểm chính.
- **Rơ-le nhiệt:**
  - chỉnh đúng dòng trên nhãn động cơ; không cắt ở 1,05 lần, cắt ở 1,2 lần;
  - 95-96 cắt cuộn hút, 97-98 báo lỗi;
  - không bảo vệ ngắn mạch, nên phía trước phải có cầu chì hoặc CB.
- **CB bảo vệ động cơ** gộp bảo vệ quá tải (chỉnh được) và ngắn mạch (ví dụ Siemens 3RV2 cắt tức thời ở 13 lần dòng định mức).
- **Rơ-le thời gian:** on-delay (NOTC, NCTO) chuyển trạng thái sau thời gian đặt khi có điện; off-delay (NOTO, NCTC) chuyển trạng thái sau thời gian đặt khi mất điện.
- **Màu theo IEC 60204-1:**
  - nút: đỏ để dừng khẩn cấp; xanh lá hoặc trắng để khởi động; đen hoặc trắng để dừng; xanh dương để reset; vàng khi bất thường;
  - đèn báo: đỏ là nguy hiểm, vàng là bất thường, xanh lá là bình thường.

## Công thức cần nhớ
```
Bộ khởi động = bảo vệ ngắn mạch (cầu chì/CB) + contactor (AC-3) + rơ-le nhiệt (chỉnh = I nhãn động cơ)
Rơ-le nhiệt: không cắt ở 1,05 × I chỉnh; cắt ở 1,2 × I chỉnh
Tiếp điểm phụ: XY → X = số thứ tự, Y = 1-2 (thường đóng) / 3-4 (thường mở); 95-96, 97-98 cho rơ-le nhiệt
```

## Tự kiểm tra
1. Biến áp điều khiển làm CB đường cong B cắt mỗi lần đóng điện. Nên đổi sang đường cong nào?
2. Contactor ghi "AC-1: 40 A, AC-3: 16 A". Dùng nó cho động cơ 20 A có được không?
3. Tiếp điểm phụ ghi 31-32 là loại gì, thứ mấy?
4. Rơ-le nhiệt của động cơ 11 A nên chỉnh ở bao nhiêu? Nó có tự bảo vệ được ngắn mạch không?
5. Quạt làm mát chạy cùng máy và phải chạy thêm 30 s sau khi máy dừng. Dùng loại tiếp điểm thời gian nào?

<details><summary>Đáp án</summary>
1. K hoặc D: ngưỡng cắt tức thời cao hơn, chịu được dòng xung lúc đóng điện.<br>2. Không: động cơ phải xét theo AC-3, mà 16 A nhỏ hơn 20 A.<br>3. Tiếp điểm thường đóng (đơn vị 1-2), thứ tự 3.<br>4. Chỉnh 11 A theo nhãn động cơ. Không: phía trước phải có cầu chì hoặc CB bảo vệ ngắn mạch.<br>5. Off-delay, tiếp điểm thường mở mở chậm (NOTO): đóng ngay khi có điện, mở sau thời gian đặt khi mất điện.
</details>
