import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page">
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">Student Management System</p>
        <h1 id="page-title">Hệ thống quản lý sinh viên</h1>
        <p className="description">
          Xem danh sách sinh viên và thông tin cơ bản.
        </p>
        <Link className="button" href="/students">
          Xem danh sách sinh viên
        </Link>
      </section>
    </main>
  );
}
