## Ý chính
- **HMI** là cửa sổ vào bộ nhớ PLC: chỉ cho xem, sửa biến chọn lọc; dựa trên **tag**; có phân quyền.
- **Phân cấp màn hình (ISA-101, theo bài của ISA):**
  - mức 1 tổng quan; mức 2 cụm thiết bị; mức 3 chi tiết để chẩn đoán;
  - nhấn vào thiết bị mở faceplate, không che phần chính.
- **Màu:**
  - nền xám, màu dịu; màu sáng chỉ cho bất thường;
  - màu alarm không dùng việc khác; tránh "đỏ = tắt";
  - không dùng màu làm cách phân biệt duy nhất.
- **Giá trị trong ngữ cảnh:** thanh analog có vùng bình thường, vạch alarm, vạch khóa liên động.
- **Alarm trên HMI:** danh sách, lịch sử; đánh dấu bằng phần tử mã hóa dư (hình + màu + chữ).
- **Recipe:**
  - tập phần tử, mỗi phần tử gắn một tag PLC; bộ dữ liệu = một bộ giá trị cho một sản phẩm;
  - lưu trong bộ nhớ không mất dữ liệu của HMI; tải xuống PLC, tải lên lại; xuất/nhập CSV.

## Công thức cần nhớ
```
Mức 1 Tổng quan → Mức 2 Cụm → Mức 3 Chi tiết → faceplate
Màu sáng = bất thường; xám = bình thường
Recipe = phần tử (cột, gắn tag) × bộ dữ liệu (hàng, một sản phẩm)
```

## Tự kiểm tra
1. Động cơ dừng tô đỏ, chạy tô xanh. Theo ISA-101 sai ở đâu?
2. Màn hình mức 2 của trạm dán nhãn nên có gì?
3. Phân biệt recipe và bộ dữ liệu.
4. Vì sao PLC nên kiểm giới hạn giá trị recipe nhận từ HMI?

<details><summary>Đáp án</summary>
1. Đỏ là màu alarm, không dùng cho trạng thái bình thường như "dừng"; chỉ đổi màu cũng không đủ, cần thêm hình dạng hoặc chữ.<br>2. Các thiết bị của trạm, trạng thái, giá trị chính so với vùng bình thường, đường mở faceplate.<br>3. Recipe: danh sách phần tử (tham số) gắn tag PLC. Bộ dữ liệu: một bộ giá trị cụ thể cho một sản phẩm.<br>4. Giá trị có thể bị sửa nhầm trên HMI hoặc file CSV; giá trị ngoài giới hạn có thể làm máy chạy sai, va chạm.
</details>
