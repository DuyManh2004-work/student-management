# AI_CONTEXT.md — STUDENT MANAGEMENT

## 1. TỔNG QUAN DỰ ÁN

Xây dựng website quản lý sinh viên (Student Management System).

### Mục tiêu
- Quản lý thông tin sinh viên.
- Thực hiện đầy đủ CRUD.
- Tìm kiếm sinh viên tức thì.
- Lưu trữ dữ liệu bằng Supabase.
- Lưu trữ avatar bằng Cloudinary.
- Validate dữ liệu bằng Yup.
- Tuân thủ nguyên tắc SOLID.
- Sử dụng TypeScript Generic để tái sử dụng code.
- Quản lý source code bằng Git và GitHub.

### Phạm vi dự án
Chỉ quản lý thông tin sinh viên cơ bản.

Không triển khai:
- Đăng nhập.
- Phân quyền.
- Quản lý lớp học.
- Quản lý khoa.
- Quản lý ngành học.
- Dashboard thống kê.

AI Agent phải đọc file này trước khi thực hiện bất kỳ thay đổi code nào.

---

## 2. CÔNG NGHỆ SỬ DỤNG

### Frontend
- Next.js (App Router).
- React.js.
- TypeScript.
- HTML5.
- CSS3 (CSS thuần).

### Database và Storage
- Supabase: Lưu trữ dữ liệu sinh viên.
- Cloudinary: Lưu trữ avatar sinh viên.

### Validation
- Yup.
- React Hooks để quản lý Form và State.

### Công cụ
- Git.
- GitHub.
- VS Code.

### Quy định
- Không sử dụng Tailwind CSS.
- Không sử dụng React Hook Form.
- Không sử dụng Redux.
- Không tự ý thêm thư viện khi chưa được cho phép.
- Ưu tiên các công nghệ đã được xác định.

---

## 3. CHỨC NĂNG CHÍNH

### 3.1. Create Student
- Thêm sinh viên mới.
- Nhập thông tin sinh viên.
- Upload avatar lên Cloudinary.
- Lưu thông tin vào Supabase.
- Validate bằng Yup.
- Kiểm tra mã sinh viên và email không bị trùng.
- Ngăn người dùng Submit liên tục.
- Hiển thị thông báo thành công hoặc thất bại.

### 3.2. Read Student
- Hiển thị danh sách sinh viên dạng bảng.
- Lấy dữ liệu từ Supabase.
- Hiển thị avatar và thông tin cơ bản.
- Xem thông tin chi tiết sinh viên.
- Có trạng thái Loading, Empty và Error.

### 3.3. Update Student
- Chỉnh sửa thông tin sinh viên.
- Cho phép thay đổi avatar.
- Validate dữ liệu bằng Yup.
- Kiểm tra mã sinh viên và email không trùng với sinh viên khác.
- Ngăn Submit nhiều lần.

Quy trình thay đổi avatar:
1. Upload avatar mới lên Cloudinary.
2. Nhận URL và public_id.
3. Cập nhật thông tin sinh viên trên Supabase.
4. Chỉ khi cập nhật Supabase thành công mới xóa avatar cũ.
5. Nếu cập nhật thất bại, giữ lại avatar cũ và xử lý ảnh mới đã upload để tránh ảnh rác.

### 3.4. Delete Student
- Xóa sinh viên.
- Hiển thị Modal xác nhận trước khi xóa.
- Xóa dữ liệu sinh viên khỏi Supabase.
- Xóa avatar tương ứng trên Cloudinary.
- Không xóa nhầm avatar của sinh viên khác.

Phải xử lý trường hợp xóa dữ liệu thành công nhưng xóa ảnh thất bại. Có cơ chế ghi nhận và thử xóa lại để tránh ảnh tồn tại không cần thiết.

### 3.5. Search Student
- Tìm kiếm tức thì khi nhập.
- Tìm kiếm theo mã sinh viên.
- Tìm kiếm theo họ tên.
- Không phân biệt chữ hoa và chữ thường.
- Có thể sử dụng debounce để hạn chế truy vấn Supabase liên tục.
- Hiển thị Empty State khi không có kết quả.

---

## 4. THÔNG TIN SINH VIÊN

Sử dụng TypeScript Interface để định nghĩa dữ liệu thống nhất.

Các trường dữ liệu:

| Trường | Kiểu dữ liệu |
|---|---|
| id | string |
| studentCode | string |
| fullName | string |
| email | string |
| phone | string |
| dateOfBirth | string |
| gender | string |
| address | string |
| avatarUrl | string hoặc null |
| avatarPublicId | string hoặc null |
| createdAt | string |
| updatedAt | string |

Quy định:
- ID được tạo tự động.
- Mã sinh viên không được trùng.
- Email không được trùng.
- Avatar có thể để trống.
- Ngày tạo và ngày cập nhật được quản lý tự động.

---

## 5. SUPABASE DATABASE

Sử dụng Supabase PostgreSQL để lưu thông tin sinh viên.

Bảng chính: `students`

Yêu cầu:
- Tạo bảng và cấu hình các trường dữ liệu.
- ID sử dụng UUID.
- studentCode có UNIQUE constraint.
- Email có UNIQUE constraint.
- Có created_at và updated_at.
- Dữ liệu phải được kiểm tra ở cả Frontend và Database.

Không chỉ dựa vào Frontend để kiểm tra dữ liệu trùng lặp.

### Bảo mật
- Chỉ sử dụng Supabase Anon/Publishable Key ở Client khi phù hợp.
- Không để lộ Service Role Key.
- Không đưa thông tin bí mật vào GitHub.
- Các thao tác ghi dữ liệu phải có chính sách Supabase RLS phù hợp.
- Vì dự án không có đăng nhập, nếu cho phép truy cập công khai thì phải hiểu rằng người dùng Internet có thể thực hiện các thao tác được chính sách RLS cho phép.
- Không cấu hình quyền truy cập rộng hơn yêu cầu thực tế.

---

## 6. CLOUDINARY

Sử dụng Cloudinary để lưu trữ avatar.

### Thông tin cần lưu trong Supabase
- avatarUrl.
- avatarPublicId.

### Quy tắc xử lý ảnh
- Upload ảnh mới lên Cloudinary.
- Lưu URL và public_id vào Supabase.
- Khi thay đổi avatar phải xóa ảnh cũ sau khi cập nhật Database thành công.
- Khi xóa sinh viên phải xóa avatar tương ứng.
- Không xóa ảnh của sinh viên khác.
- Xử lý lỗi khi upload, cập nhật hoặc xóa ảnh.

### Bảo mật
- Không để lộ Cloudinary API Secret ở Client.
- Thực hiện thao tác xóa ảnh ở Server.
- Sử dụng Next.js Route Handler hoặc Server-side Service để xử lý các thao tác cần thông tin bí mật.
- Không cho phép Client tự truyền public_id tùy ý để xóa ảnh.

---

## 7. VALIDATION VỚI YUP

Tạo Schema riêng cho Student.

### Các trường cần validate
- studentCode: Bắt buộc, không trùng.
- fullName: Bắt buộc.
- email: Đúng định dạng, không trùng.
- phone: Đúng định dạng.
- dateOfBirth: Ngày hợp lệ.
- gender: Chỉ nhận giá trị cho phép.
- address: Theo quy tắc đã thống nhất.
- avatar: Kiểm tra định dạng và dung lượng file.

### Quy tắc Form
- Sử dụng React Hooks để quản lý Form.
- Sử dụng Yup để validate.
- Chỉ validate toàn bộ Form khi người dùng Submit.
- Hiển thị lỗi tại từng trường.
- Không gửi dữ liệu nếu Validation thất bại.
- Có trạng thái submitting để ngăn Submit nhiều lần.
- Không sử dụng React Hook Form.

---

## 8. KIẾN TRÚC VÀ CẤU TRÚC THƯ MỤC

Sử dụng Next.js App Router.

Cấu trúc đề xuất:

src/
├── app/
│   ├── students/
│   │   ├── page.tsx
│   │   ├── create/
│   │   │   └── page.tsx
│   │   └── [id]/
│   │       ├── page.tsx
│   │       └── edit/
│   │           └── page.tsx
│   ├── api/
│   │   └── ...
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── students/
│   │   ├── StudentTable.tsx
│   │   ├── StudentForm.tsx
│   │   ├── StudentSearch.tsx
│   │   ├── StudentDetail.tsx
│   │   └── DeleteStudentModal.tsx
│   └── common/
│
├── hooks/
│   └── useStudents.ts
│
├── services/
│   ├── interfaces/
│   ├── repositories/
│   ├── supabase/
│   ├── cloudinary/
│   └── student.service.ts
│
├── schemas/
│   └── student.schema.ts
│
├── types/
│   └── student.ts
│
├── constants/
│   └── student.constants.ts
│
├── utils/
│
└── styles/

Có thể bổ sung hoặc điều chỉnh cấu trúc nếu cần nhưng phải đảm bảo phân chia trách nhiệm rõ ràng.

---

## 9. NGUYÊN TẮC SOLID VÀ GENERIC

### SOLID

**S - Single Responsibility Principle**
- Mỗi Component có trách nhiệm riêng.
- Service xử lý Business Logic.
- Repository xử lý Data Access.
- Validation Schema xử lý kiểm tra dữ liệu.

**O - Open/Closed Principle**
- Có thể mở rộng chức năng mà hạn chế sửa code đang hoạt động.

**L - Liskov Substitution Principle**
- Các implementation có thể thay thế abstraction tương ứng mà không phá vỡ hành vi.

**I - Interface Segregation Principle**
- Chia nhỏ Interface theo trách nhiệm.
- Không tạo Interface chứa quá nhiều phương thức không cần thiết.

**D - Dependency Inversion Principle**
- Các tầng phụ thuộc vào abstraction thay vì implementation cụ thể.

### Generic

Sử dụng TypeScript Generic để tái sử dụng code:

- Generic Repository.
- CRUD dùng chung.
- Kiểu dữ liệu trả về.
- Các hàm xử lý dữ liệu.
- Các thành phần có thể tái sử dụng.

Không lạm dụng Generic khiến code phức tạp hoặc khó đọc.

---

## 10. REACT HOOKS VÀ NEXT.JS

### React Hooks
Sử dụng hợp lý:
- useState: Quản lý State.
- useEffect: Xử lý Side Effects.
- useRef: Lưu giá trị hoặc tham chiếu.
- useMemo: Tối ưu tính toán khi cần.
- useCallback: Tối ưu tham chiếu hàm khi cần.
- Custom Hooks: Tái sử dụng logic.

### Next.js
- Sử dụng App Router.
- Phân biệt Server Component và Client Component.
- Chỉ sử dụng "use client" khi cần thiết.
- Ưu tiên Server Component cho các phần không cần tương tác.
- Sử dụng Route Handler cho các API cần xử lý ở Server.
- Không đặt toàn bộ Business Logic trong Component.

---

## 11. GIAO DIỆN VÀ UX/UI

### Phong cách
- Giao diện hiện đại.
- Tối giản.
- Nền sáng.
- Màu sắc hài hòa.
- Mức độ thiết kế trung bình.
- Ưu tiên trải nghiệm người dùng.

### Các thành phần giao diện
- Student Table.
- Student Search.
- Create Student Form.
- Update Student Form.
- Student Detail.
- Delete Confirmation Modal.
- Toast Notification.
- Loading Indicator.
- Empty State.

### Yêu cầu UX
- Tìm kiếm tức thì.
- Form dễ sử dụng.
- Thông báo lỗi rõ ràng.
- Nút bấm có Hover và Disabled State.
- Có xác nhận trước khi xóa.
- Không cho Submit liên tục.
- Có trạng thái Loading khi tải dữ liệu.
- Responsive trên Desktop, Tablet và Mobile.

Không cần Dashboard thống kê, Header hoặc Footer phức tạp.

---

## 12. QUẢN LÝ GIT VÀ GITHUB

### 12.1. Cấu trúc Branch

main
└── develop
    └── student-management
        ├── feature/student-create
        ├── feature/student-read
        ├── feature/student-update
        ├── feature/student-delete
        └── feature/student-ui

### Vai trò các nhánh

- main: Phiên bản ổn định.
- develop: Nhánh tích hợp và kiểm tra các chức năng.
- student-management: Nhánh phát triển tổng thể Student Management.
- feature/student-create: Chức năng Create.
- feature/student-read: Chức năng Read.
- feature/student-update: Chức năng Update.
- feature/student-delete: Chức năng Delete.
- feature/student-ui: Thiết kế và xây dựng giao diện.

Tất cả 5 nhánh feature phải được tạo từ student-management.

### 12.2. Quy trình làm việc

1. Tạo nhánh develop từ main.
2. Tạo nhánh student-management từ develop.
3. Tạo 5 nhánh feature từ student-management.
4. Phát triển từng chức năng trên nhánh tương ứng.
5. Chia nhỏ công việc và commit nhiều lần.
6. Push các nhánh lên GitHub.
7. Tạo Pull Request từ feature về student-management.
8. Review và kiểm tra code.
9. Xử lý Conflict nếu có.
10. Merge các chức năng vào student-management.
11. Kiểm tra tổng thể.
12. Tạo Pull Request từ student-management về develop.
13. Kiểm tra và merge develop vào main khi dự án ổn định.

Không commit trực tiếp lên main.

### 12.3. QUY TẮC CHIA NHỎ COMMIT

Đây là yêu cầu bắt buộc.

Không được gộp toàn bộ một chức năng CRUD vào một commit duy nhất.

Mỗi chức năng phải được chia thành nhiều công việc nhỏ, mỗi công việc hoàn thành một nhiệm vụ cụ thể và có commit riêng.

Ví dụ:

**Feature Create Student**

1. feat(student): define student types
2. feat(student): create student validation schema
3. feat(student): create student form component
4. feat(student): implement student repository
5. feat(student): implement create student service
6. feat(student): integrate cloudinary upload
7. feat(student): implement create student handler
8. fix(student): handle duplicate student code
9. fix(student): prevent multiple form submissions
10. style(student): improve create student form UI

**Feature Read Student**

1. feat(student): implement get students repository
2. feat(student): implement get student service
3. feat(student): create student table component
4. feat(student): create student detail component
5. feat(student): implement student list page
6. feat(student): implement student detail page
7. style(student): improve student table UI

**Feature Update Student**

1. feat(student): implement update student schema
2. feat(student): create update student form
3. feat(student): implement update student repository
4. feat(student): implement update student service
5. feat(student): implement avatar replacement
6. fix(student): handle update student errors
7. fix(student): handle old avatar cleanup

**Feature Delete Student**

1. feat(student): create delete confirmation modal
2. feat(student): implement delete student repository
3. feat(student): implement delete student service
4. feat(student): implement cloudinary image deletion
5. feat(student): implement delete student action
6. fix(student): handle delete operation errors
7. fix(student): handle failed avatar cleanup

**Feature UI**

1. style(ui): create global styles
2. style(ui): create student management layout
3. style(ui): implement student table design
4. style(ui): implement student form design
5. style(ui): implement search interface
6. style(ui): implement responsive layout
7. style(ui): improve loading and empty states

Lưu ý:
- Đây là danh sách commit tham khảo.
- Có thể chia nhỏ hơn nếu công việc phức tạp.
- Không tạo commit chỉ để tăng số lượng.
- Mỗi commit phải có nội dung thay đổi rõ ràng.
- Không đưa các thay đổi không liên quan vào cùng một commit.
- Kiểm tra code trước khi commit.

### 12.4. Conventional Commits

Sử dụng quy ước:

- feat: Thêm chức năng.
- fix: Sửa lỗi.
- refactor: Tái cấu trúc code.
- style: Chỉnh sửa giao diện hoặc định dạng.
- docs: Cập nhật tài liệu.
- chore: Cấu hình và công việc khác.
- test: Bổ sung kiểm thử.

Ví dụ:

feat(student): implement create student
fix(student): prevent duplicate email
refactor(student): separate repository logic
style(ui): improve student table
docs: update project documentation

---

## 13. QUY TẮC DÀNH CHO AI AGENT

AI Agent phải tuân thủ:

1. Đọc AI_CONTEXT.md trước khi code.
2. Hướng dẫn từng bước bằng tiếng Việt.
3. Giải thích mục đích trước khi tạo file mới.
4. Không tự ý thay đổi công nghệ.
5. Không tự ý thay đổi kiến trúc.
6. Không tự ý xóa code đang hoạt động.
7. Không viết toàn bộ logic trong một Component.
8. Phải tách UI, Business Logic và Data Access.
9. Sử dụng SOLID hợp lý.
10. Sử dụng Generic khi có khả năng tái sử dụng.
11. Hạn chế sử dụng any.
12. Xử lý Loading, Error và Empty State.
13. Kiểm tra TypeScript và Build sau mỗi chức năng.
14. Không tự ý commit, push hoặc merge khi chưa được yêu cầu.
15. Không gộp nhiều công việc không liên quan vào một commit.
16. Khi hoàn thành từng chức năng phải kiểm tra trước khi chuyển tiếp.
17. Không tự ý cài đặt thư viện mới.
18. Không tiết lộ API Secret và thông tin môi trường.
19. Không tự ý triển khai chức năng ngoài phạm vi dự án.

### Quy trình AI Agent khi thực hiện một chức năng

1. Phân tích yêu cầu.
2. Xác định các file cần tạo hoặc chỉnh sửa.
3. Giải thích kiến trúc và cách triển khai.
4. Chia chức năng thành các nhiệm vụ nhỏ.
5. Thực hiện từng nhiệm vụ.
6. Kiểm tra kết quả từng nhiệm vụ.
7. Đề xuất commit tương ứng.
8. Chờ xác nhận trước khi chuyển sang nhiệm vụ tiếp theo nếu cần.
9. Kiểm tra toàn bộ chức năng.
10. Chỉ chuyển sang chức năng tiếp theo khi chức năng hiện tại đã hoàn thành.

---

## 14. THỨ TỰ TRIỂN KHAI DỰ ÁN

### Giai đoạn 1: Khởi tạo
- Tạo Next.js Project.
- Cấu hình TypeScript.
- Cấu hình CSS.
- Cài đặt Yup.
- Kết nối Supabase.
- Cấu hình Cloudinary.
- Thiết lập Git và GitHub.

### Giai đoạn 2: Xây dựng nền tảng
- Định nghĩa Student Type.
- Tạo Supabase Table.
- Xây dựng Repository Interface.
- Xây dựng Generic Repository.
- Xây dựng Student Service.
- Tạo Yup Schema.

### Giai đoạn 3: Xây dựng giao diện
- Student Management Layout.
- Student Table.
- Student Search.
- Student Form.
- Student Detail.
- Delete Modal.

### Giai đoạn 4: Phát triển CRUD
- Create Student.
- Read Student.
- Update Student.
- Delete Student.
- Tích hợp Cloudinary và Supabase.

### Giai đoạn 5: Tìm kiếm và hoàn thiện UX
- Tìm kiếm tức thì.
- Debounce.
- Loading State.
- Empty State.
- Error State.
- Responsive UI.

### Giai đoạn 6: Kiểm tra và hoàn thiện
- Kiểm tra CRUD.
- Kiểm tra Validation.
- Kiểm tra dữ liệu trùng.
- Kiểm tra upload avatar.
- Kiểm tra thay đổi avatar.
- Kiểm tra xóa avatar.
- Kiểm tra xử lý lỗi.
- Kiểm tra Responsive.
- Kiểm tra TypeScript.
- Kiểm tra Build.
- Kiểm tra Git Workflow.

---

## 15. NGUYÊN TẮC QUAN TRỌNG

Ưu tiên theo thứ tự:

1. Chức năng hoạt động chính xác.
2. Dữ liệu an toàn và nhất quán.
3. Không mất hoặc xóa nhầm ảnh.
4. Code dễ đọc và dễ bảo trì.
5. Tuân thủ SOLID.
6. Tái sử dụng code bằng Generic.
7. Giao diện thân thiện.
8. Quản lý Git rõ ràng.

**Quy tắc cuối cùng:**

Không triển khai tất cả chức năng cùng một lúc.

Phải làm từng bước, chia nhỏ nhiệm vụ, chia nhỏ commit, kiểm tra kết quả và chỉ tiếp tục khi phần hiện tại đã hoàn thành.