## Ý chính
- **Quản lý phiên bản** ghi lại "ai đã thay đổi cái gì, khi nào". Nhờ đó có thể quay về bản cũ, so sánh và gộp thay đổi của nhiều người. Git là hệ quản lý phiên bản phân tán: mỗi người có đủ lịch sử trên máy mình và đồng bộ qua kho từ xa.
- **Dự án PLC khác phần mềm thường:**
  - file thường là XML hoặc nhị phân;
  - có cấu hình phần cứng khó gộp;
  - có file sinh ra khi biên dịch.
  
  Vì vậy phải làm theo hướng dẫn của từng hãng.
- **TwinCAT 3:**
  - Dùng `.gitignore` mẫu của Beckhoff.
  - Bật Independent Project File, lưu LineIDs ra file riêng.
  - Gộp bằng TwinCAT Project Compare Tool, không gộp bằng tay.
  - Chú ý GUID của đối tượng; đóng dự án trước khi lấy bản mới.
- **Sysmac Studio:**
  - Dùng Git qua TortoiseGit, cần Team Development Option; bộ điều khiển từ unit version 1.16.
  - Kho từ xa có thể là thư mục chia sẻ, máy chủ Git nội bộ hoặc dịch vụ Internet.
  - Chỉ gộp được dữ liệu Programming (bộ điều khiển) và Page (HMI). Configurations and Setup luôn bị ghi đè khi gộp, nên chỉ để một người sửa.
- **Làm việc nhóm:**
  - Nhánh chính luôn chạy được; mỗi việc một nhánh, gộp thường xuyên.
  - Chia việc theo module để ít xung đột.
- **Phát hành:**
  - Gộp vào nhánh chính, gắn nhãn đúng commit đã nạp xuống máy.
  - Ghi chú thay đổi và phiên bản thư viện đã dùng.
  - Bản sửa trực tiếp ở công trình phải đưa về kho ngay.

## Công thức cần nhớ
```
Nhánh việc → thử (máy ảo) → gộp vào main → gắn tag → nạp xuống máy → ghi chú phát hành
Vào kho: file nguồn (POU, DUT, GVL, dự án)     Không vào kho: file biên dịch, sao lưu, tùy chọn người dùng
```

## Tự kiểm tra
1. Vì sao không nên đưa `*.compiled-library` hay `LineIDs.dbg` vào kho?
2. Hai người cùng sửa Configurations and Setup trên hai nhánh của Sysmac Studio. Khi gộp chuyện gì xảy ra?
3. Trong TwinCAT, xóa một POU rồi tạo lại POU cùng tên, cùng nội dung. Git có coi là thay đổi không?
4. Kỹ sư sửa chương trình ngay trên máy ở công trình. Cần làm gì sau đó?

<details><summary>Đáp án</summary>
1. Đó là file sinh ra khi biên dịch hoặc thông tin gỡ lỗi; chúng thay đổi liên tục và tạo thay đổi "giả" khi so sánh. File <code>.gitignore</code> mẫu của Beckhoff loại bỏ chúng.<br>2. Phần này không gộp được: nó bị ghi đè bằng nội dung của một trong hai bên, nên thay đổi của một người bị mất.<br>3. Có: mỗi đối tượng có GUID riêng, nên POU mới là một đối tượng khác.<br>4. Đưa thay đổi về kho bằng một commit riêng có mô tả, gộp vào nhánh chính, để lần nạp sau không làm mất bản sửa.
</details>
