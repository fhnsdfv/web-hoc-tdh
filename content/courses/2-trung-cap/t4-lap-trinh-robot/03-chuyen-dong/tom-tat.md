## Ý chính
- **Ba kiểu chuyển động:**
  - khớp (MoveJ, movej): nhanh, đường cong, các trục tới cùng lúc;
  - thẳng (MoveL, movel): TCP đi thẳng;
  - tròn (MoveC, movec): cung qua điểm trung gian.
- **UR:** tốc độ movej theo khớp dẫn (rad/s); movel, movec theo dụng cụ (m/s).
- **Chọn:** khớp cho không gian trống; thẳng khi vào gắp, đặt, vào khuôn; tròn cho biên dạng cung.
- **Điểm dừng** (fine, r = 0): tới đúng, đứng yên rồi mới chạy lệnh sau. **Điểm bay** (z50, r > 0): đổi hướng trong vùng, không dừng.
- Lệnh I/O đặt sau **điểm dừng**. Vùng bay lớn nhanh hơn nhưng đường lệch xa điểm hơn.

## Công thức cần nhớ
```
Tiếp cận: MoveJ + vùng bay → Vào: MoveL + fine → I/O → Ra: MoveL
ABB: MoveL p, v200, fine, tool \WObj:=wobj;   UR: movel(p, a, v, r)
```

## Tự kiểm tra
1. Vì sao đoạn hạ xuống gắp nên dùng MoveL mà không dùng MoveJ?
2. Lệnh đóng tay gắp sau một điểm `z50` có vấn đề gì?
3. Điểm trung gian tránh thành thùng đang là `fine`. Đổi thế nào để giảm chu kỳ?

<details><summary>Đáp án</summary>
1. MoveJ không đi thẳng, có thể cong vào đồ gá; MoveL đi thẳng nên biết chắc đường.<br>2. Robot không dừng ở điểm bay nên tay gắp có thể đóng khi chưa tới vị trí.<br>3. Đổi sang điểm bay (ví dụ z50) nếu vùng quanh điểm không có vật cản.
</details>
