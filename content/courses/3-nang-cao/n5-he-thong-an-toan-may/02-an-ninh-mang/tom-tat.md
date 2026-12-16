## Ý chính
- **IEC 62443** cho hệ thống điều khiển và tự động hóa công nghiệp; yêu cầu theo vai trò: chủ sở hữu, người tích hợp/dịch vụ, nhà cung cấp sản phẩm (62443-4-1 quy trình, 62443-4-2 thiết bị, 62443-3-3 hệ thống).
- **Vùng:** nhóm tài sản có cùng yêu cầu an ninh; mức yêu cầu từ phân tích rủi ro; chia nhỏ để phòng thủ nhiều lớp.
- **Kênh:** phần tử cho phép liên lạc giữa hai vùng, có chức năng an ninh.
- **SL 1–4:** từ dùng sai vô ý tới tấn công cố ý tinh vi, tài nguyên lớn, động cơ cao; đánh giá theo từng yêu cầu kỹ thuật.
- **Ở mức máy:** máy là một vùng; nối ra qua kênh có kiểm soát; chỉ mở dịch vụ cần; dùng bảo mật của giao thức; quản lý tài khoản, sao lưu.

## Công thức cần nhớ
```
Vùng = tài sản cùng yêu cầu an ninh;  Kênh = đường liên lạc giữa vùng
SL1 vô ý → SL4 tấn công tinh vi, tài nguyên lớn
```

## Tự kiểm tra
1. Phân biệt vùng và kênh.
2. Kỹ sư hãng cần truy cập từ xa vào PLC để hỗ trợ. Sắp xếp thế nào?
3. Vì sao không nối thẳng mạng máy với mạng văn phòng?

<details><summary>Đáp án</summary>
1. Vùng là nhóm tài sản cùng yêu cầu an ninh; kênh là đường liên lạc giữa hai vùng, có chức năng an ninh.<br>2. Qua một kênh riêng có kiểm soát, chỉ bật khi cần, ghi nhật ký truy cập.<br>3. Hai vùng có yêu cầu an ninh khác nhau; nối thẳng thì mọi mối đe dọa từ văn phòng tới được máy.
</details>
