# Student Management System

Ứng dụng quản lý sinh viên được xây dựng bằng Next.js 16, React và TypeScript.
Giao diện hiện dùng CSS thuần và App Router.

## Chạy dự án

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

Các lệnh kiểm tra:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Chức năng hiện có

- `/students`: danh sách sinh viên và nút mở form thêm mới.
- `/students/new`: form tạo sinh viên, kiểm tra dữ liệu ở server và ngăn gửi lặp.
- `/students/[id]`: trang chi tiết sinh viên, có thể sửa hoặc xóa sau khi xác nhận.
- `/students/[id]/edit`: form chỉnh sửa và cập nhật sinh viên.

## Cấu trúc chính

- `src/app/`: các route và bố cục App Router.
- `src/components/students/`: giao diện có thể tái sử dụng như bảng, avatar và form.
- `src/data/`: dữ liệu mẫu ban đầu.
- `src/repositories/`: abstraction và thao tác với dữ liệu.
- `src/services/`: nghiệp vụ quản lý sinh viên.
- `src/validators/`: các hàm kiểm tra dữ liệu đầu vào.
- `src/types/`: kiểu TypeScript dùng chung.

## Lưu trữ dữ liệu

Dữ liệu hiện được giữ trong bộ nhớ của server và khởi tạo lại từ dữ liệu mẫu khi
server khởi động. Sinh viên mới sẽ mất khi server khởi động lại; cách lưu này
chỉ phù hợp cho giai đoạn học tập, không thay thế cơ sở dữ liệu bền vững hoặc
phù hợp cho triển khai production/serverless.

## Cloudinary

Thêm các biến `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` và
`CLOUDINARY_API_SECRET` vào `.env.local`. File này đã được Git bỏ qua; không đặt
API secret vào biến có tiền tố `NEXT_PUBLIC_` hoặc gửi nó về trình duyệt.

Route `POST /api/cloudinary/signature` tạo chữ ký upload cho ảnh đại diện với
định dạng JPG, JPEG, PNG hoặc WebP. Form kiểm tra dung lượng tối đa 10 MB,
upload ảnh trực tiếp bằng chữ ký và chỉ lưu ảnh sau khi server xác minh metadata
từ Cloudinary. API secret chỉ được dùng phía server.

Khi thay ảnh đại diện, ảnh cũ được xóa sau khi thông tin sinh viên đã cập nhật.
Khi xóa sinh viên, ảnh Cloudinary được xóa trước; nếu việc xóa ảnh thất bại,
sinh viên sẽ được giữ lại để có thể thử lại.

Ứng dụng hiện chưa có đăng nhập, vì vậy endpoint ký ảnh chưa gắn với một người
dùng cụ thể. Trước khi triển khai công khai, cần bổ sung xác thực và giới hạn
tần suất gọi endpoint.
