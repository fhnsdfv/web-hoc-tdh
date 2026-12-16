## Ý chính
- **ISA-95:** mức 4 ERP, mức 3 MES, mức 0–2 điều khiển quá trình (thiết bị, PLC, SCADA/HMI).
- **MES:** theo dõi, ghi lại quá trình sản xuất: lệnh sản xuất, lịch, phân tích dừng máy và OEE, chất lượng, truy xuất, hồ sơ "as-built".
- **Máy cung cấp cho MES:** trạng thái (nên theo PackML), sản lượng, alarm, dữ liệu sản phẩm; nhận lệnh sản xuất, recipe.
- **OPC UA (IEC 62541, OPC Foundation):**
  - dữ liệu kèm ý nghĩa (mô hình thông tin), đặc tả đồng hành cho hơn 60 loại thiết bị (ví dụ OPC 30050 cho PackML);
  - client/server và PubSub; bảo mật: xác thực, phân quyền, mã hóa.
- **IIoT:** thiết bị nối mạng với ứng dụng công nghiệp; điện toán biên và đám mây; kiến trúc lai: thời gian thực ở biên.
- **Luồng dữ liệu:** lập danh sách dữ liệu → gom ở phần Communication của PLC → chọn giao thức → sự kiện hay chu kỳ → xử lý mất kết nối → an ninh. PLC không phụ thuộc MES để chạy an toàn.

## Công thức cần nhớ
```
Mức 0 thiết bị → 1 PLC → 2 SCADA → 3 MES → 4 ERP
Modbus: số;  OPC UA: số + tên + kiểu + đơn vị + quan hệ
```

## Tự kiểm tra
1. Tính OEE thuộc mức nào của ISA-95?
2. Vì sao OPC UA theo đặc tả đồng hành giúp MES đọc nhiều máy dễ hơn?
3. MES mất kết nối 30 phút. Máy nên xử lý thế nào?

<details><summary>Đáp án</summary>
1. Mức 3 (MES).<br>2. Máy cùng loại công bố dữ liệu với cùng cấu trúc, tên, ý nghĩa; MES không cần bảng tra riêng cho từng máy.<br>3. Máy vẫn chạy an toàn theo PLC; dữ liệu trong lúc mất kết nối được giữ lại hoặc xử lý theo thỏa thuận với đội MES (đã chốt khi thiết kế luồng dữ liệu).
</details>
