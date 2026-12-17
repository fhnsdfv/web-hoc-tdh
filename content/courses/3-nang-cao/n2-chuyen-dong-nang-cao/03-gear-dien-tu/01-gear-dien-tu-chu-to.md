---
title: "Gear điện tử: trục chủ, trục tớ và tỉ số"
sources: [omron-w507-nj-nx-motion, omron-w508-nj-nx-motion-instructions, codesys-sm3-gearin, ad-motion-handbook, inovance-h5u-app-guidance]
terms: [master-axis, slave-axis, electronic-gearing, virtual-axis]
verified: false
---

## Mục tiêu bài học
- Hiểu đồng bộ trục chủ – trục tớ thay cho hộp số, trục truyền cơ khí.
- Dùng MC_GearIn, MC_GearInPos, MC_GearOut đúng lúc.
- Chọn nguồn vị trí của trục chủ: vị trí lệnh hay vị trí thực.

## Lý thuyết

### Đồng bộ trục
**Đồng bộ** là cho vị trí một **trục tớ** (slave) đi theo vị trí một **trục chủ** (master) (W507). Thay vì nối cơ khí bằng bánh răng, xích, trục truyền chung, mỗi cơ cấu có servo riêng và chương trình "nối" chúng bằng phần mềm.

AutomationDirect: **gear điện tử** (electronic gearing) cho nhiều trục phụ chạy theo **tỉ số tốc độ** với trục chính; tỉ số, thậm chí quan hệ pha, đổi được **ngay khi đang chạy**, không cần hộp số cơ khí.

Lưu ý tên gọi: "tỉ số bánh răng điện tử" ở khóa T2 là việc **quy đổi đơn vị** (xung ↔ mm) trong một trục. Gear điện tử ở bài này là **quan hệ giữa hai trục**.

### Trục chủ là gì
- Trục chủ có thể là một servo thật, một **encoder** ngoài (ví dụ encoder băng tải), hoặc một **trục servo ảo**.
- Omron: trục servo ảo chỉ tồn tại trong bộ điều khiển chuyển động, không nối servo thật; ví dụ dùng làm **trục chủ** cho đồng bộ (W507).
- Trục tớ phải là trục servo (Omron không cho dùng trục encoder hay trục ảo encoder làm trục tớ).
- Nguồn vị trí trục chủ (Omron chọn qua ReferenceType): **vị trí lệnh**, **vị trí thực**, hoặc vị trí lệnh mới nhất.

### MC_GearIn
- Đặt **RatioNumerator / RatioDenominator** (tử số / mẫu số).
- Khi chạy, trục tớ lấy **tốc độ trục chủ × tỉ số** làm tốc độ đích và tăng/giảm tốc tới đó (giai đoạn **đuổi**, catching). Đạt tốc độ thì vào giai đoạn **InGear**.
- Tỉ số **dương**: hai trục cùng chiều; **âm**: ngược chiều.
- CODESYS ghi rõ: quãng trục tớ đi trong lúc đuổi **không được bù**, nên MC_GearIn khớp **tốc độ**, không khớp một vị trí định trước.
- Đổi tỉ số khi đang chạy: gọi MC_GearIn mới, không cần MC_GearOut trước (CODESYS).

### MC_GearInPos
Giống GearIn nhưng đặt thêm **vị trí đồng bộ** của trục chủ và trục tớ: trục tớ đuổi sao cho tới đúng vị trí đồng bộ thì vào trạng thái **InSync**. Từ đó:
```
Quãng trục tớ = Quãng trục chủ × RatioNumerator / RatioDenominator
```
Dùng khi vị trí tương đối giữa hai trục quan trọng (dao cắt phải gặp đúng vạch in).

### Kết thúc đồng bộ
- **MC_GearOut** (Omron): dừng chuyển động gear của trục tớ theo **giảm tốc đặt**; không ảnh hưởng chuyển động của trục chủ (W508).
- **MC_Stop**: dừng trục tớ.

### Lưu ý khi dùng
- **Thứ tự gọi:** CODESYS khuyên gọi FB của trục tớ **sau** FB điều khiển trục chủ trong cùng chu kỳ, nếu không trục tớ trễ hơn trục chủ.
- **Tốc độ tối đa:** nếu tốc độ lệnh trục tớ vượt tốc độ tối đa trong tham số trục, Omron chạy ở tốc độ tối đa và rải phần quãng thiếu sang các chu kỳ sau.
- **NX701 nhiều task chuyển động:** trục chủ và trục tớ phải cùng task, nếu không báo lỗi Illegal Master Axis Specification.

![Gear điện tử: tốc độ trục chủ và trục tớ, giai đoạn đuổi và InGear](../images/n2-gear.svg)

## Ví dụ trên máy thực tế
**Băng tải cấp và băng tải nhận phải chạy cùng tốc độ dài, puly khác đường kính:**
- Băng cấp là trục chủ; đơn vị cả hai trục đã quy đổi ra mm (khóa T2).
- Muốn tốc độ dài như nhau: tỉ số 1 : 1 theo mm. Muốn băng nhận nhanh hơn 5 % để kéo giãn khoảng cách sản phẩm: RatioNumerator = 105, RatioDenominator = 100.
- Băng nhận không cần khớp vị trí → MC_GearIn đủ. Nếu sau này cần đặt sản phẩm đúng vào khay đã chia sẵn → chuyển sang MC_GearInPos hoặc cam (chương 4).
- Trục chủ là servo thì chọn được vị trí lệnh hoặc vị trí thực. Nếu băng cấp do biến tần chạy, có gắn encoder, thì khai báo trục encoder và lấy **vị trí thực** của nó làm trục chủ (AutomationDirect gọi là *encoder following*).

**Code ST mẫu (Omron NJ/NX, tên biến theo W508):**
```
(* Băng nhận chạy theo băng cấp, nhanh hơn 5 % *)
GearIn_Nhan(Master := Axis_BangCap, Slave := Axis_BangNhan,
            Execute := bChayDongBo,
            RatioNumerator := 105, RatioDenominator := 100,
            ReferenceType := _mcCommand,      (* vị trí lệnh của trục chủ *)
            Acceleration := 2000.0, Deceleration := 2000.0, Jerk := 0.0,
            BufferMode := _mcAborting);

GearOut_Nhan(Slave := Axis_BangNhan, Execute := bDungDongBo,
             Deceleration := 2000.0);

IF GearIn_Nhan.Error OR GearOut_Nhan.Error THEN
    bLoiDongBo := TRUE;       (* xử lý lỗi, báo HMI *)
END_IF;
(* Chỉ cho băng cấp xả sản phẩm khi GearIn_Nhan.InGear = TRUE *)
```
- Đổi tỉ số khi đang chạy: đổi RatioNumerator rồi tạo sườn lên mới cho Execute.
- Theo CODESYS, gọi FB của trục chủ trước GearIn_Nhan trong cùng chu kỳ.

## Lưu ý theo hãng
- Omron: MC_GearIn, MC_GearInPos, MC_GearOut; tên biến (ReferenceType, RatioNumerator, RatioDenominator) theo W507, W508. 
- CODESYS: MC_GearIn chỉ nhận BufferMode Aborting, Buffered, BlendingPrevious; đầu ra InGear báo đã khớp tỉ số.
- **Inovance H5U, MC_GearIn** (H5U Application Guidance):
  - Trục chủ: trục EtherCAT, trục xung, trục encoder bus hoặc encoder nội. Trục tớ: trục EtherCAT hoặc trục xung.
  - `ReferenceType`: 0 = vị trí đặt chu kỳ trước, 1 = vị trí đặt chu kỳ này, 2 = vị trí phản hồi chu kỳ này.
  - Chạy lại MC_GearIn để đổi tỉ số.
  - Có **bộ lọc tốc độ trục chủ**: tốc độ lọc = trung bình có trọng số của 3 chu kỳ gần nhất với hệ số `<Trục>.fFilter[0..2]`, tổng ba hệ số phải bằng 1. Dùng khi tốc độ trục tớ không ổn định (ví dụ trục chủ là encoder).
  - **MC_GearOut:** Deceleration, `OutMode` 0 = giảm tốc dừng.

<!-- Bảng từ vựng và danh sách nguồn do app tự sinh từ `terms` và `sources`, không viết tay. -->
