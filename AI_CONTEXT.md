# AI_CONTEXT.md – STUDENT MANAGEMENT SYSTEM

## 1. TỔNG QUAN DỰ ÁN

**Tên dự án:** Student Management System

**Mục tiêu:** Xây dựng ứng dụng quản lý sinh viên bằng Next.js, React.js và TypeScript nhằm thực hành CRUD, React Hooks, OOP, Generic, SOLID và Git Flow.

### Phạm vi dự án

Chỉ xây dựng chức năng quản lý sinh viên, bao gồm:

- Hiển thị danh sách sinh viên.
- Xem thông tin chi tiết sinh viên.
- Thêm sinh viên.
- Sửa thông tin sinh viên.
- Xóa sinh viên.
- Upload và lưu trữ ảnh sinh viên bằng Cloudinary.

Không xây dựng:
- Header, Footer.
- Dashboard, Sidebar.
- Đăng nhập, đăng ký.
- Quản lý giáo viên, lớp học.
- Các chức năng ngoài phạm vi Student Management.

---

## 2. CÔNG NGHỆ SỬ DỤNG

- Next.js (App Router).
- React.js.
- TypeScript (Strict Mode).
- React Hooks.
- CSS thuần (Pure CSS).
- Cloudinary (lưu trữ ảnh).
- Git và GitHub.

Chưa sử dụng Database. Dữ liệu sinh viên ban đầu sử dụng Mock Data.

---

## 3. THÔNG TIN SINH VIÊN

Student gồm các thuộc tính:

| Thuộc tính | Kiểu dữ liệu |
|---|---|
| id | string |
| studentCode | string |
| fullName | string |
| email | string |
| phone | string |
| dateOfBirth | string |
| gender | Male / Female / Other |
| address | string |
| avatarUrl | string / null |
| createdAt | Date |
| updatedAt | Date |

Sử dụng TypeScript Interface hoặc Type để định nghĩa dữ liệu.

---

## 4. CÁC TRANG CHỨC NĂNG

### Trang danh sách sinh viên

Route: `/students`

- Hiển thị danh sách sinh viên bằng bảng.
- Hiển thị ảnh và thông tin cơ bản.
- Có các nút Xem, Sửa, Xóa.
- Có nút Thêm sinh viên.

### Trang chi tiết sinh viên

Route: `/students/[id]`

- Hiển thị đầy đủ thông tin sinh viên.
- Hiển thị ảnh đại diện.
- Có chức năng Sửa và Xóa.
- Có nút quay lại danh sách.

### Trang thêm sinh viên

Route: `/students/new`

- Form nhập thông tin sinh viên.
- Cho phép upload ảnh.
- Validate dữ liệu sau khi nhấn Submit.
- Chống submit nhiều lần.

### Trang sửa sinh viên

Route: `/students/[id]/edit`

- Hiển thị dữ liệu hiện tại.
- Cho phép chỉnh sửa thông tin.
- Cho phép thay đổi ảnh.
- Validate sau khi nhấn Submit.
- Chống submit nhiều lần.

---

## 5. YÊU CẦU CRUD

Triển khai theo thứ tự:

1. **READ:** Hiển thị danh sách và chi tiết sinh viên.
2. **CREATE:** Thêm sinh viên mới.
3. **UPDATE:** Chỉnh sửa thông tin sinh viên.
4. **DELETE:** Xóa sinh viên sau khi xác nhận.

Mỗi chức năng phải hoạt động độc lập và có xử lý trạng thái Loading, Error, Empty.

---

## 6. VALIDATION VÀ CHỐNG SUBMIT NHIỀU LẦN

### Validation

Chỉ validate toàn bộ form khi người dùng nhấn Submit.

Quy tắc:

- Student Code: Bắt buộc, không trùng.
- Full Name: Bắt buộc.
- Email: Bắt buộc, đúng định dạng, không trùng.
- Phone: Bắt buộc, đúng định dạng.
- Date of Birth: Bắt buộc, hợp lệ.
- Gender: Bắt buộc.
- Address: Bắt buộc.
- Avatar: Không bắt buộc, phải đúng định dạng ảnh nếu có.

Hiển thị lỗi tương ứng bên dưới từng trường.

Tách logic Validation thành các hàm riêng để tái sử dụng.

### Chống Submit nhiều lần

- Sử dụng `useState` quản lý trạng thái submitting.
- Sử dụng `useRef` để ngăn submit liên tiếp.
- Disable nút Submit khi đang xử lý.
- Chỉ cho phép một yêu cầu xử lý tại một thời điểm.
- Luôn khôi phục trạng thái sau khi xử lý xong.

Áp dụng cho cả Create và Update.

---

## 7. CLOUDINARY

Sử dụng Cloudinary để lưu trữ ảnh sinh viên.

Yêu cầu:

- Chọn ảnh từ thiết bị.
- Hiển thị ảnh Preview.
- Kiểm tra định dạng và dung lượng ảnh.
- Upload ảnh lên Cloudinary.
- Lưu `secure_url` vào `avatarUrl`.
- Hiển thị ảnh tại danh sách và trang chi tiết.
- Cho phép thay đổi ảnh khi Update.

Sử dụng Signed Upload thông qua Next.js Route Handler.

Lưu thông tin Cloudinary trong `.env.local`.

Không để lộ `CLOUDINARY_API_SECRET` ở Frontend.

---

## 8. KIẾN TRÚC VÀ NGUYÊN TẮC LẬP TRÌNH

### React Hooks

Sử dụng hợp lý:

- `useState`: Quản lý State.
- `useEffect`: Xử lý Side Effects.
- `useRef`: Chống Submit nhiều lần.
- `useMemo`: Tối ưu tính toán khi cần.
- `useCallback`: Tối ưu tham chiếu hàm khi cần.
- Custom Hooks: Tái sử dụng logic.

### OOP

Áp dụng:

- Encapsulation.
- Abstraction.
- Inheritance khi phù hợp.
- Polymorphism khi phù hợp.

Có thể sử dụng các lớp:

- Student.
- StudentService.
- StudentRepository.
- CloudinaryService.

Không lạm dụng OOP trong React Components.

### Generic

Sử dụng TypeScript Generic để xây dựng:

- Generic Repository.
- Các hàm CRUD dùng chung.
- API Response.
- Utility Functions.

### SOLID

Áp dụng 5 nguyên tắc:

- SRP: Mỗi thành phần có một trách nhiệm.
- OCP: Dễ mở rộng, hạn chế sửa code cũ.
- LSP: Đảm bảo khả năng thay thế.
- ISP: Interface nhỏ, đúng mục đích.
- DIP: Phụ thuộc vào abstraction.

### Tái sử dụng code

Tạo các Components và Hooks dùng chung.

Không viết lặp lại logic giữa Create và Update.

Tách riêng UI, Business Logic, Services, Repository và Types.

---

## 9. CẤU TRÚC THƯ MỤC

```text
src/
├── app/
│   ├── students/
│   │   ├── page.tsx
│   │   ├── new/
│   │   │   └── page.tsx
│   │   └── [id]/
│   │       ├── page.tsx
│   │       └── edit/
│   │           └── page.tsx
│   ├── api/
│   │   └── cloudinary/
│   │       └── signature/
│   │           └── route.ts
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── students/
│   └── common/
│
├── hooks/
├── services/
├── repositories/
├── types/
├── utils/
│   └── validation/
└── data/
```

Có thể điều chỉnh cấu trúc khi cần nhưng phải đảm bảo phân chia trách nhiệm rõ ràng.

---

## 10. QUẢN LÝ SOURCE CODE BẰNG GITHUB

Sử dụng Git Flow với cấu trúc nhánh:

```text
main
└── develop
    └── student-management
        ├── feature/student-read
        ├── feature/student-create
        ├── feature/student-update
        └── feature/student-delete
```

### Quy định các nhánh

- `main`: Nhánh chính thức, chứa code hoàn thiện.
- `develop`: Nhánh tích hợp và kiểm thử.
- `student-management`: Nhánh tích hợp chức năng quản lý sinh viên.
- `feature/student-read`: Chức năng Read.
- `feature/student-create`: Chức năng Create.
- `feature/student-update`: Chức năng Update.
- `feature/student-delete`: Chức năng Delete.

### Quy trình làm việc

1. Tạo `student-management` từ `develop`.
2. Tạo 4 nhánh CRUD từ `student-management`.
3. Mỗi nhánh chỉ thực hiện một chức năng.
4. Mỗi chức năng có một commit riêng.
5. Tạo PR từ từng feature branch vào `student-management`.
6. Hoàn thành CRUD, tạo PR `student-management` vào `develop`.
7. Kiểm thử toàn bộ dự án.
8. Tạo PR `develop` vào `main`.

### Quy tắc Commit

Sử dụng Conventional Commits:

```bash
feat(student): implement student read
feat(student): implement student create
feat(student): implement student update
feat(student): implement student delete
```

Không tự ý merge hoặc push code khi chưa có sự đồng ý của người dùng.

---

## 11. QUY TẮC LÀM VIỆC CỦA AI AGENT

1. Đọc AI_CONTEXT.md trước khi thực hiện bất kỳ công việc nào.
2. Kiểm tra cấu trúc dự án và Git branch hiện tại.
3. Hướng dẫn từng bước, không triển khai toàn bộ dự án cùng lúc.
4. Giải thích code bằng tiếng Việt.
5. Giải thích mục đích, cách hoạt động của từng file.
6. Viết code dễ hiểu, phù hợp với người mới học.
7. Ưu tiên tái sử dụng code.
8. Không sử dụng `any` nếu không thực sự cần thiết.
9. Không tự ý thay đổi công nghệ hoặc kiến trúc.
10. Không xóa hoặc ghi đè code đang hoạt động khi chưa kiểm tra.
11. Sau mỗi bước phải kiểm tra lỗi TypeScript và chức năng.
12. Chỉ chuyển sang chức năng tiếp theo khi chức năng hiện tại đã hoàn thành.
13. Không tự ý tạo PR, merge hoặc push khi chưa được cho phép.

### Cách giải thích code

Khi triển khai một chức năng, cần giải thích:

- Mục đích của chức năng.
- Các file cần tạo hoặc chỉnh sửa.
- Vai trò của từng file.
- Giải thích các đoạn code quan trọng.
- Hooks, OOP, Generic và SOLID được áp dụng như thế nào.
- Cách chạy và kiểm tra chức năng.

Nếu yêu cầu chưa rõ, hãy hỏi lại trước khi triển khai.

---

## 12. THỨ TỰ TRIỂN KHAI

| Giai đoạn | Công việc |
|---|---|
| 1 | Khởi tạo Next.js và cấu hình TypeScript |
| 2 | Cấu hình Git Flow |
| 3 | Xây dựng Student READ |
| 4 | Xây dựng Student CREATE |
| 5 | Xây dựng Student UPDATE |
| 6 | Xây dựng Student DELETE |
| 7 | Tích hợp và kiểm thử CRUD |
| 8 | Hoàn thiện Cloudinary |
| 9 | Kiểm tra code và merge theo Git Flow |

**Mục tiêu cuối cùng:** Xây dựng Student Management System đơn giản, có cấu trúc code rõ ràng, đầy đủ CRUD, sử dụng Cloudinary và áp dụng React Hooks, TypeScript, OOP, Generic, SOLID và Git Flow.