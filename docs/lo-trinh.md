# Lộ trình làm từng phần

Web được làm **từng phần một**. Mỗi phần có một nhánh và một PR riêng; anh duyệt và merge xong mới sang phần sau.

**Thứ tự:** làm xong khung toàn bộ web trước. Nội dung (đề cương, bài học) chỉ làm khi anh chỉ định khóa hoặc bài nào.

| Phần | Nội dung | Bàn giao | Trạng thái |
|---|---|---|---|
| 0 | Khởi tạo repo: README, `docs/`, `templates/`, `CLAUDE.md`, CI, script kiểm tra nội dung | Repo đúng bố cục, CI chạy được | Chờ merge |
| 1 | Khung toàn bộ web: trang Lộ trình, Khóa học, Bài học, Tìm kiếm, lưu tiến độ; khung 16 khóa (giới thiệu, mục tiêu, kết quả; chưa có chương và bài) | Web chạy được với đủ 16 khóa, có test | Chờ merge |
| 2 trở đi | Nội dung theo thứ tự anh chỉ định. Mỗi khóa đi qua: đề cương (chương, tên bài, `coverage.md`) → viết từng bài | Mỗi phần một PR | Đang làm (Phần 2: N3, Phần 3: N1, Phần 5: C1, Phần 6: C2, Phần 7: C3, Phần 8: C4, Phần 9: C5, Phần 10: T1, Phần 11: T2, Phần 12: T3, Phần 13: T4, Phần 14: T5, Phần 15: T6, Phần 16: N5, Phần 17: N4, Phần 18: N2, Phần 19: bổ sung Inovance, Phần 20: rà soát) |
| 4 | Web một file `web-hoc-tdh.html`: tải repo về, nhấp đúp là mở; khóa, bài chưa có nội dung không bấm vào được | Mở được bằng `file://`, có test | Đã duyệt |
| Cuối | Bật PWA và deploy | Web app cài được lên điện thoại | Chưa làm |

## Nhật ký các phần nội dung
Ghi lại theo thứ tự anh chỉ định, ví dụ: `Phần 2 – Đề cương C3`.

| Phần | Khóa / bài | Trạng thái |
|---|---|---|
| 2 | N3 Robot nâng cao: đề cương (7 chương, 25 bài, `coverage.md`), viết đủ 25 bài, tóm tắt 7 chương, tổng kết khóa | Đã duyệt |
| 3 | N1 PLC nâng cao: đề cương (5 chương, 17 bài, `coverage.md`), viết đủ 17 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 5 | C1 Điện công nghiệp cơ bản: đề cương (5 chương, 15 bài, `coverage.md`), viết đủ 15 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 6 | C2 Cảm biến và cơ cấu chấp hành: đề cương (5 chương, 15 bài, `coverage.md`), viết đủ 15 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 7 | C3 PLC cơ bản: đề cương (5 chương, 10 bài, `coverage.md`), viết đủ 10 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 8 | C4 Nhập môn robot công nghiệp: đề cương (4 chương, 9 bài, `coverage.md`), viết đủ 9 bài, tóm tắt 4 chương, tổng kết khóa | Đã duyệt |
| 9 | C5 Nhập môn xử lý ảnh: đề cương (4 chương, 8 bài, `coverage.md`), viết đủ 8 bài, tóm tắt 4 chương, tổng kết khóa | Đã duyệt |
| 10 | T1 Lập trình PLC trung cấp: đề cương (5 chương, 11 bài, `coverage.md`), viết đủ 11 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 11 | T2 Điều khiển chuyển động: đề cương (5 chương, 11 bài, `coverage.md`), viết đủ 11 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 12 | T3 Truyền thông công nghiệp và HMI/SCADA: đề cương (5 chương, 9 bài, `coverage.md`), viết đủ 9 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 13 | T4 Lập trình robot công nghiệp: đề cương (5 chương, 10 bài, `coverage.md`), viết đủ 10 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 14 | T5 Xử lý ảnh ứng dụng: đề cương (4 chương, 9 bài, `coverage.md`), viết đủ 9 bài, tóm tắt 4 chương, tổng kết khóa | Đã duyệt |
| 15 | T6 Điều khiển quá trình và PID: đề cương (4 chương, 9 bài, `coverage.md`), viết đủ 9 bài, tóm tắt 4 chương, tổng kết khóa | Đã duyệt |
| 16 | N5 Hệ thống và an toàn máy: đề cương (5 chương, 10 bài, `coverage.md`), viết đủ 10 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 17 | N4 Xử lý ảnh nâng cao: đề cương (5 chương, 9 bài, `coverage.md`), viết đủ 9 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 18 | N2 Chuyển động nâng cao: đề cương (5 chương, 10 bài, `coverage.md`), viết đủ 10 bài, tóm tắt 5 chương, tổng kết khóa | Đã duyệt |
| 19 | Bổ sung lưu ý Inovance H5U cho T2, T6, N2 (trục, nội suy, gear, cam, PID), code ST mẫu gear và cam ở N2 | Đã duyệt |
| 20 | Rà soát toàn bộ nội dung: kiểm tự động cấu trúc, markdown, phép tính, tên lệnh hãng; bổ sung mục "Lưu ý theo hãng" cho 11 bài, chú thích cuối cho N3, khai báo nguồn còn thiếu | Đã duyệt |
| 21 | Giao diện mới theo demo đã duyệt: thanh bên ẩn/hiện bằng nút (cây khóa học ở trang chủ, danh sách bài ở trang bài), trang chủ có hình động và hàng khóa lướt ngang, trang khóa có banner theo cấp, trang bài có khung mục tiêu/lưu ý hãng, mục lục "Trong bài này", thanh chuyển bài dính đáy trên điện thoại | Đã duyệt |
| 22 | Trang chủ thêm "Con đường học gợi ý" (5 chuỗi khóa theo khóa học trước), "Sơ đồ lộ trình" (16 khóa, mũi tên học trước), bỏ thanh trượt ngang, kéo chuột để lướt | Đã duyệt |
| 23 | Sửa lỗi khung code ở bài C1 "Điện áp, dòng điện, điện trở và định luật Ohm" làm mất mục "Ví dụ trên máy thực tế" và "Lưu ý theo hãng" | Đã duyệt |
| 24 | Anh duyệt toàn bộ: 187 bài `verified: true`, 16 khóa `da-duyet`; bỏ nhãn "Chưa kiểm" và "Chờ duyệt" trên web | Đã duyệt |
| 25 | Sửa giao diện sau khi xem bản chạy thật: bảng không gãy chữ giữa từ; chế độ tối dịu màu banner, hình động, biểu tượng; máy tính hiện đủ thẻ mỗi cấp trên một hàng; "Đang học" và nút "Bắt đầu học" lên đầu trang; chữ phụ to, rõ hơn; sơ đồ hiện tiến độ từng khóa | Đã duyệt |
| 26 | Đầu trang chủ mới: khối tối kiểu tủ điện, tiêu đề "Lộ trình Tự động hóa" (dòng 2 màu nhấn) phông Be Vietnam Pro (nhúng sẵn), hình động cell sản xuất (PLC, HMI, tháp đèn, robot, băng tải, camera vision); logo ký hiệu ladder kèm dòng "PLC · Robot · Vision" | Đã duyệt |

## Quy trình mỗi phần
1. Tạo nhánh `phan-<số>/<mô-tả>` từ `main` mới nhất.
2. Commit nhỏ, mỗi commit một việc (xem [quy-uoc.md](quy-uoc.md)).
3. Mở một PR theo mẫu; CI phải xanh.
4. Anh duyệt và merge.
5. Cập nhật bảng trạng thái ở file này và bảng tiến độ trong README, rồi gắn tag `v0.<số phần>-<mô-tả>` (ví dụ `v0.3-c3`).
