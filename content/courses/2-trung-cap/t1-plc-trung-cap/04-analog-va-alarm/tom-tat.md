## Ý chính
- **Analog:** đại lượng thật → mA → số nguyên → đại lượng thật, đều theo y = mx + b. 4–20 mA: I = 16·x + 4 (x là tỉ lệ 0…1).
- **Mô-đun analog** có dải số riêng.
  - Ví dụ CP1W-AD041: 4–20 mA → 0–6000, độ phân giải 1/6000; dưới 3,2 mA báo đứt dây.
  - 4 mA là "zero sống" nên phân biệt được 0 % và đứt dây.
- **Quy đổi:** `Eu = (Raw − RawMin)·(EuMax − EuMin)/(RawMax − RawMin) + EuMin`. Viết thành function dùng chung.
- **Omron SCL(194):** đổi theo hai điểm; giá trị quy đổi và kết quả là BCD.
- **Chuỗi báo động** (ISA-18.1 qua Virtual Labs): phát hiện (nhấp nháy, còi) → xác nhận (sáng liên tục, tắt còi) → xử lý → reset.
- **Alarm chốt, cảnh báo không chốt.** Chốt hai tầng: bit tức thời đặt bit chốt; chỉ xóa khi có Reset và lỗi đã hết.
- **Lỗi tổng** chặn trình tự và chặn chạy tự động; alarm đóng gói vào word cho HMI.
- **Tránh alarm flood:** chỉ báo khi người vận hành phải làm gì; ghi rõ nguyên nhân, vị trí.
- **Omron NJ/NX:** SetAlarm ghi nhật ký sự kiện, 8 mức lỗi người dùng.

## Công thức cần nhớ
```
I (mA) = 16 · x + 4
Eu = (Raw − RawMin) · (EuMax − EuMin) / (RawMax − RawMin) + EuMin
Alm_Latched: SET bởi Err_Now; RESET khi Reset AND NOT Err_Now
```

## Tự kiểm tra
1. Cảm biến nhiệt 0–200 °C, 4–20 mA. Dòng đo được 12 mA ứng với bao nhiêu °C?
2. Cùng cảm biến, vào CP1W-AD041. Raw = 4500 ứng với bao nhiêu °C?
3. Vì sao giữ nút Reset khi xi lanh vẫn kẹt không được xóa alarm?
4. "Sắp hết nhãn" nên là alarm hay cảnh báo?

<details><summary>Đáp án</summary>
1. x = (12 − 4)/16 = 0,5 → 100 °C.<br>2. 4500 · 200 / 6000 = 150 °C.<br>3. Bit chốt chỉ xóa khi Reset và bit tức thời đã về 0; lỗi còn thì bit tức thời vẫn 1.<br>4. Cảnh báo: máy vẫn chạy được, tự hết khi thay cuộn nhãn mới.
</details>
