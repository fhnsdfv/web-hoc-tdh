## Ý chính
- **Trình tự máy** = các bước nối tiếp; tại mỗi thời điểm máy ở đúng một bước. Mỗi bước có hành động và điều kiện chuyển (thường là cảm biến).
- **Lập bảng trước khi viết:** bước, hành động, điều kiện chuyển, thời gian chờ tối đa.
- **Mỗi bước chờ cảm biến có timer quá thời gian**, hết giờ thì báo lỗi ghi rõ bước bị treo.
- **Máy trạng thái bằng ST:** biến `Step` + `CASE`; đánh số cách 10; đầu ra tính một lần sau CASE từ `Step`.
- **Thanh ghi dịch:** mỗi bit là một bước, chỉ một bit bằng 1.
  - Omron SFT(010) dịch trái một bit trên sườn lên của shift input; data input vào bit thấp nhất.
  - Gom điều kiện chuyển vào một rung xung dịch; lỗi, Stop chặn xung dịch.
  - Xóa thanh ghi khi hết chu trình và khi khởi tạo.
- **SFC:** bước, chuyển tiếp, action; qualifier N (khi bước active), S/R (đặt/xóa, giữ qua nhiều bước), L, D, P; nhánh lựa chọn (nét đơn) và song song (nét đôi).
- **PLCopen:** đầu ra vật lý ghi một lần mỗi chu kỳ (CP12); mỗi instance FB gọi một lần mỗi chu kỳ (CP20).

## Công thức cần nhớ
```
Bước active + điều kiện chuyển đúng → bước sau active, bước trước tắt
Timer quá thời gian: chạy khi Step không đổi, reset khi Step đổi
SFT: sườn lên shift input → dịch trái 1 bit, data input → bit thấp nhất
Giữ xi lanh qua nhiều bước: S ở bước đầu, R ở bước cuối
```

## Tự kiểm tra
1. Vì sao đánh số bước 0, 10, 20… thay vì 0, 1, 2?
2. Với thanh ghi dịch, nếu quên xóa thanh ghi khi hết chu trình, nguy cơ gì có thể xảy ra?
3. Hai cụm cấp phôi và kẹp phôi chạy đồng thời, xong cả hai mới ép. Vẽ bằng loại nhánh SFC nào?
4. Xi lanh ép kẹt giữa hành trình, máy đứng yên không báo lỗi. Chương trình thiếu gì?

<details><summary>Đáp án</summary>
1. Để chèn bước mới (ví dụ 15) mà không phải đánh số lại các bước sau.<br>2. Bit 1 có thể còn sót lại trong khi chu trình mới nạp thêm bit 1 → hai bước cùng active.<br>3. Nhánh song song: hai nhánh chạy cùng lúc, chỉ đi tiếp khi cả hai xong.<br>4. Thiếu timer quá thời gian cho bước chờ cảm biến ép.
</details>
