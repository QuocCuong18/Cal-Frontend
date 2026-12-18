# Biên bản tự kiểm tra giao diện V2

Thang điểm mô phỏng cho mục tiêu tái hiện trang chủ. Cả hai lượt do cùng trợ lý thực hiện. Điểm không đo tính nguyên gốc của bài lập trình và không thay thế quy định của giảng viên.

## Lượt 1 – đối chiếu thị giác như giảng viên

So sánh vị trí mép trên các tiêu đề ở đầu trang, nền sáng, màn hình tham chiếu khoảng 1.348 × 926 pixel. Mốc đo trong khung desktop của trình duyệt, đơn vị px làm tròn. Khác biệt thanh cuộn, mức thu phóng và trạng thái động có thể ảnh hưởng kết quả.

| Mốc | Cal.com | V2 | Sai lệch tuyệt đối |
|---|---:|---:|---:|
| Tiêu đề chính | 300 | 300 | 0 |
| Hướng dẫn đặt lịch | 2019 | 2018 | 1 |
| Trợ lý | 2979 | 2977 | 2 |
| Biểu đồ cuộc hẹn | 3382 | 3380 | 2 |
| Tính năng | 4152 | 4150 | 2 |
| Ứng dụng | 5774 | 5772 | 2 |
| AI Agents | 7317 | 7315 | 2 |
| Câu chuyện khách hàng | 8191 | 8189 | 2 |
| Đánh giá | 9952 | 9949 | 3 |
| Events | 11580 | 11577 | 3 |
| Discover | 12815 | 12812 | 3 |
| Enterprise | 14292 | 14289 | 3 |
| FAQ | 15142 | 15140 | 2 |
| Lời mời đăng ký cuối trang | 15964 | 15962 | 2 |

| Tiêu chí | Điểm tự chấm | Nhận xét |
|---|---:|---|
| Bố cục và chữ | 3,9/4 | Cùng cấu trúc hiển thị, sai lệch dọc tối đa 3 px tại các mốc trên. |
| Nội dung, hình ảnh | 1,9/2 | Khôi phục các phần đã rút gọn. Dữ liệu phản hồi khách hàng lưu tại chỗ. |
| Chuyển động và trạng thái | 1,7/2 | Đã quan sát thẻ giờ đổi trạng thái, đồng hồ, ảnh động, menu, tab và FAQ. Chưa đo đủ mọi khung hình, thời lượng và đường cong chuyển động. |
| Tương tác | 0,9/1 | Lịch và hỏi đáp hoạt động cục bộ, dịch vụ đầy đủ dùng trang ngoài. |
| Giao diện thích ứng | 0,8/1 | Đã xem khung desktop và menu hẹp. Chưa thử trực tiếp Safari, iOS hoặc Android. |
| Tổng | 9,2/10 | Chỉ cho mức tái hiện trang chủ. |

## Lượt 2 – rà soát kỹ thuật

- Sửa đường dẫn gói tải muộn và ảnh, đồng bộ liên hệ ở footer để khắc phục lỗi React khi khởi tạo. Ở lần kiểm tra sau sửa, trang chạy hiệu ứng và không còn ghi nhận lỗi khởi tạo đó.
- Kiểm tra thẻ giờ từ 9 giờ đến 9 giờ 30 ở hai thời điểm. Quan sát ảnh trên canvas, vị trí tiêu đề và thanh Safari. Bổ sung biểu tượng dạng mask và ảnh menu. Bốn vùng biểu tượng rộng 20 px. Lần chụp lại cuối cùng bị quá thời gian nên chưa xác nhận từng pixel sau sửa.
- Menu Products nhận Enter và mở rộng. Tab Slack được chọn, FAQ chuyển trạng thái mở, Dark được bật, danh sách nhận xét trên desktop tăng số liên kết. Kiểm tra ảnh đã tải trong vùng nội dung không thấy ảnh bị hỏng tại thời điểm đo.
- Thử câu hỏi đặt lịch, nhận đúng lời đáp mẫu có nhãn Student demo. Nhấn Enter trên khung lịch chuyển sang booking.html. Chọn khung 9 giờ và kiểm tra bước xác nhận. Logic đặt, đổi, hủy và chống giao nhau được kế thừa từ V1 đã thử nghiệm.
- Để nâng độ tin cậy cần kiểm tra đồng bộ thời gian từng cảnh, các mức thu phóng, thiết bị cảm ứng thật và nhiều trình duyệt. Không xác nhận giống 100% bằng số điểm này.
