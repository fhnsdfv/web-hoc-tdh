## Ý chính
- **Ladder là mạch ảo:**
  - tiếp điểm thường mở đóng khi bit ON; tiếp điểm thường đóng đóng khi bit OFF;
  - cuộn dây ghi kết quả của nhánh vào một bit;
  - một bit dùng làm tiếp điểm bao nhiêu lần cũng được.
- **Lệnh Omron:** LD, AND, OR (và bản NOT), AND LD, OR LD, NOT, OUT. Nối tiếp là VÀ, song song là HOẶC.
- **Nút Stop thật đấu thường đóng.** Khi không nhấn, bit đầu vào ON, nên trong chương trình viết Stop bằng **tiếp điểm thường mở**.
- **Không ghi một bit bằng OUT ở hai nhánh.** Nhánh sau sẽ đè nhánh trước; nên gộp các điều kiện vào một nhánh.
- **SET/RSET:** giữ trạng thái cho tới khi có lệnh ngược lại; điều kiện OFF thì không làm gì. Nên đặt SET và RSET của cùng một bit gần nhau.
- **KEEP:** có đầu vào set và reset; cùng ON thì reset được ưu tiên.
- **Bắt sườn:**
  - DIFU, DIFD bật bit ON đúng một chu kỳ ở sườn lên, sườn xuống;
  - UP, DOWN làm tương tự với điều kiện thực hiện;
  - tiền tố `@` (sườn lên) và `%` (sườn xuống) đặt trước lệnh.
- **Thứ tự nhánh quan trọng** khi các nhánh đọc và ghi cùng một bit trong một chu kỳ.

## Công thức cần nhớ
```
OUT:  điều kiện ON → bit ON;  điều kiện OFF → bit OFF
SET:  điều kiện ON → bit ON;  điều kiện OFF → giữ nguyên
KEEP: S → ON, R → OFF, S và R cùng ON → OFF (reset ưu tiên)
DIFU: bit ON đúng 1 chu kỳ ở sườn lên
```

## Tự kiểm tra
1. Viết mã lệnh cho nhánh: (0.00 HOẶC 0.01) VÀ KHÔNG 0.02, ra 100.00.
2. Nút Stop đấu thường mở (sai cách). Trong chương trình phải viết tiếp điểm gì? Vì sao cách đấu này không an toàn?
3. Bit được SET ở nhánh 3, RSET ở nhánh 10, cả hai điều kiện cùng ON trong một chu kỳ. Cuối chu kỳ bit ở trạng thái nào?
4. Vì sao cộng bộ đếm sản phẩm phải dùng bắt sườn?

<details><summary>Đáp án</summary>
1. <code>LD 0.00 / OR 0.01 / AND NOT 0.02 / OUT 100.00</code>.<br>2. Tiếp điểm thường đóng (nhấn thì bit ON, tiếp điểm mở). Không an toàn vì đứt dây nút Stop thì PLC không bao giờ thấy lệnh dừng.<br>3. OFF: RSET ở nhánh sau thực hiện sau cùng.<br>4. Nếu không bắt sườn, mỗi chu kỳ tín hiệu còn ON sẽ cộng thêm 1, một sản phẩm bị đếm nhiều lần.
</details>
