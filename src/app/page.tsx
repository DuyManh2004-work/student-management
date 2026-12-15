import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Quản lý sinh viên</h1>
      <p>Quản lý danh sách, tạo mới, xem, cập nhật và xóa sinh viên.</p>
      <p>
        <Link href="/students">Đi đến danh sách sinh viên</Link>
      </p>
    </main>
  );
}
