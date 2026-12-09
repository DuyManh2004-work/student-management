import Link from "next/link";

export default function StudentNotFound() {
  return (
    <main className="page">
      <section className="intro">
        <p className="eyebrow">404</p>
        <h1>Không tìm thấy sinh viên</h1>
        <p className="description">
          Sinh viên bạn đang tìm không tồn tại hoặc đã bị xóa.
        </p>
        <Link className="button" href="/students">
          Quay lại danh sách
        </Link>
      </section>
    </main>
  );
}
