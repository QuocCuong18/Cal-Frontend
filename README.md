# Cal.com | Bản nghiên cứu giao diện trang chủ V2

**[Mở bản demo trên GitHub Pages](https://quoccuong18.github.io/Cal-Frontend/)**

Cao Quốc Cường · Bài thực hành Front-end

Trang chủ sử dụng tài nguyên Cal.com và các gói JavaScript công khai đã biên dịch. Phần lịch tương tác và FAQ mẫu chạy cục bộ. Nút tài khoản chuyển đến trang chính thức.

## Chạy trên Windows

1. Giải nén toàn bộ tệp ZIP. Giữ nguyên các thư mục, kể cả _site.
2. Nếu máy đã cài Python 3, nhấp đúp MO_DEMO.bat. Một máy chủ cục bộ chỉ lắng nghe trên máy hiện tại sẽ mở trang bằng trình duyệt mặc định. Giữ cửa sổ lệnh trong lúc trình bày. Dùng Ctrl+C để dừng.
3. Cách khác là mở thư mục này trong VS Code rồi dùng Live Server cho index.html. Nên dùng Chrome hoặc Edge, thu phóng 100%. Mở trực tiếp bằng file:// có thể làm một số hiệu ứng tải muộn bị lỗi.
4. Đặt hai cửa sổ cùng kích thước để so với https://cal.com/. Các hoạt ảnh đang chạy có thể ở hai thời điểm khác nhau. Không bật chế độ giảm chuyển động nếu muốn xem đầy đủ hiệu ứng.

## Phạm vi và nguồn

Bản nghiên cứu dựa trên HTML, CSS, gói JavaScript đã biên dịch cho trình duyệt, phông chữ, hình ảnh và nội dung công khai của https://cal.com/ tại thời điểm kiểm tra 18/12/2026. Đây là bản sao giao diện có chỉnh sửa, sử dụng trực tiếp tài nguyên của Cal.com, có hỗ trợ từ ChatGPT. Không phải mã nguồn nội bộ React/TypeScript hay hệ thống máy chủ của Cal.com. Quyền đối với nội dung, nhãn hiệu và tài nguyên gốc thuộc các chủ sở hữu tương ứng. Cần ghi nguồn khi trình bày và tuân thủ quy định của môn học về sử dụng mã có sẵn.

- index.html, style.css, _site, landing, media và api/avatar chứa giao diện và tài nguyên trình duyệt. Các tệp đã biên dịch trong _site được giữ ở dạng phân phối và có điều chỉnh đường dẫn, vô hiệu hóa theo dõi.
- app.js là lớp xử lý bổ sung cho bản học tập, gồm điều hướng sang trang chính thức, FAQ theo từ khóa, tìm liên kết trong trang và mở lịch cục bộ. offline.js thay cho bộ phân tích truy cập.
- booking.html, booking.css, booking.js và assets tạo lịch thực hành. Mở bằng cách nhấp vào khung đặt lịch trong cảnh đầu hoặc mở booking.html bằng Live Server. Lịch lưu thời điểm và số phút trong localStorage. Không thu tài khoản, gửi thư mời hoặc đồng bộ giữa các máy.
- run.py và MO_DEMO.bat hỗ trợ chạy bằng Python trên máy cá nhân. Không cần npm.

## Kịch bản trình bày

1. Mở trang chủ. Chờ ảnh, đồng hồ và thẻ cuộc hẹn đổi trạng thái. Mở Products rồi dùng Esc để đóng.
2. Cuộn đến lịch. Khi cảnh đặt lịch xuất hiện, nhấp vào lịch để thử 30 phút. Chuyển định dạng 24h và đổi Europe/London sang Asia/Ho_Chi_Minh. Sau khi đặt, kiểm tra hai mốc cách nhau 15 phút bị khóa. Dùng My bookings để đổi hoặc hủy.
3. Trở lại trang chủ. Chuyển tab Slack, mở câu chuyện khách hàng, nhấn Show more và mở một câu FAQ.
4. Gõ How do I book a meeting? trong FAQ để xem câu trả lời mẫu. Bản này tạo hiệu ứng trả lời từng phần bằng ReadableStream. Nội dung lấy từ bộ câu hỏi cục bộ.
5. Thử giao diện sáng, tối và thu nhỏ cửa sổ để xem thanh điều hướng đổi bố cục.

Các liên kết đăng ký, đăng nhập và trang con bên ngoài mở dịch vụ chính thức qua Internet. Không có xử lý đăng nhập, AI trực tuyến, lịch thật hay nghiệp vụ bán hàng tại máy cục bộ.
