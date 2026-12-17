## Ý chính
- **Đồng bộ:** vị trí trục tớ đi theo trục chủ; thay hộp số, trục truyền cơ khí bằng phần mềm; đổi tỉ số ngay khi chạy.
- **Trục chủ:** servo thật, trục encoder (encoder following) hoặc trục servo ảo. Nguồn: vị trí lệnh hoặc vị trí thực.
- **MC_GearIn:** khớp **tốc độ** theo tỉ số; giai đoạn đuổi rồi InGear; quãng đi lúc đuổi không được bù.
- **MC_GearInPos:** khớp cả **vị trí**: tới vị trí đồng bộ thì InSync.
- **Tỉ số âm:** hai trục ngược chiều.
- **Gọi FB trục tớ sau FB trục chủ** trong cùng chu kỳ (CODESYS).
- Gear điện tử (giữa hai trục) khác tỉ số bánh răng điện tử của khóa T2 (quy đổi đơn vị một trục).

## Công thức cần nhớ
```
Tốc độ trục tớ = Tốc độ trục chủ × RatioNumerator / RatioDenominator
Sau InSync: Quãng trục tớ = Quãng trục chủ × RatioNumerator / RatioDenominator
```

## Tự kiểm tra
1. Trục chủ chạy 400 mm/s, tỉ số 3 / 4. Trục tớ chạy bao nhiêu?
2. Dao cắt phải gặp đúng vạch in trên màng. Dùng MC_GearIn hay MC_GearInPos?
3. Máy không có trục cơ khí chung nào làm "nhịp" cho cả máy. Lấy gì làm trục chủ?
4. Muốn trục tớ quay ngược chiều trục chủ. Làm thế nào?

<details><summary>Đáp án</summary>
1. 400 × 3 / 4 = 300 mm/s.<br>2. MC_GearInPos (hoặc cam): cần khớp vị trí, không chỉ tốc độ.<br>3. Một trục servo ảo làm trục chủ chung; các trục thật đồng bộ theo nó.<br>4. Đặt tỉ số âm.
</details>
