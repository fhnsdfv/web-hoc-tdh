## Ý chính
- **SCADA:** máy tính, mạng và giao diện đồ họa để giám sát cấp cao; giám sát được thiết bị của nhiều hãng.
- **Các mức:**
  - 0: cảm biến, van;
  - 1: PLC, RTU, I/O;
  - 2: máy giám sát, màn hình;
  - 3: quản lý sản xuất.
- **Thành phần:** máy giám sát, RTU (điều khiển nhúng, IEC 61131-3), PLC, cơ sở dữ liệu tag, lưu trữ lịch sử.
- **Khác HMI của máy:** phạm vi cả dây chuyền, nhiều PLC, lịch sử lâu dài, báo cáo.

## Công thức cần nhớ
```
Mức 0 thiết bị → Mức 1 PLC/RTU → Mức 2 SCADA → Mức 3 quản lý sản xuất
```

## Tự kiểm tra
1. Historian dùng để làm gì?
2. Máy tính hiển thị sản lượng ca và mục tiêu tháng thuộc mức nào?
3. Vì sao cần kiểm driver giao tiếp khi chọn phần mềm SCADA?

<details><summary>Đáp án</summary>
1. Lưu giá trị theo thời gian để xem xu hướng, làm báo cáo.<br>2. Mức 3 (điều khiển sản xuất): theo dõi sản lượng, mục tiêu, không điều khiển trực tiếp.<br>3. SCADA phải đọc được PLC của các hãng trong xưởng; không có driver thì không lấy được dữ liệu.
</details>
