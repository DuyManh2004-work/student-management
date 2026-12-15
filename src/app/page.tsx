import Link from "next/link";

import styles from "./home.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>STUDENT MANAGEMENT SYSTEM</p>
          <h1>
            Mọi hồ sơ sinh viên,
            <br />
            <span>trong tầm kiểm soát.</span>
          </h1>
          <p className={styles.description}>
            Quản lý thông tin sinh viên tập trung, tìm kiếm nhanh và cập nhật hồ
            sơ thuận tiện trên mọi thiết bị.
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/students">
              Mở danh sách sinh viên <span aria-hidden="true">→</span>
            </Link>
            <Link className={styles.secondaryAction} href="/students/create">
              Thêm hồ sơ mới
            </Link>
          </div>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <div className={styles.visualGlow} />
          <div className={styles.profileCard}>
            <span className={styles.profileAvatar}>SV</span>
            <span className={styles.profileLines}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.profileBadge}>HỒ SƠ SINH VIÊN</span>
          </div>
          <span className={`${styles.decor} ${styles.decorOne}`} />
          <span className={`${styles.decor} ${styles.decorTwo}`} />
        </div>
      </section>

      <section className={styles.features} aria-label="Các chức năng chính">
        <article className={styles.feature}>
          <span className={styles.featureNumber}>01</span>
          <div>
            <h2>Quản lý tập trung</h2>
            <p>Thông tin cơ bản được tổ chức trong một danh sách rõ ràng.</p>
          </div>
        </article>
        <article className={styles.feature}>
          <span className={styles.featureNumber}>02</span>
          <div>
            <h2>Tìm kiếm tức thì</h2>
            <p>Tìm sinh viên nhanh bằng mã sinh viên hoặc họ tên.</p>
          </div>
        </article>
        <article className={styles.feature}>
          <span className={styles.featureNumber}>03</span>
          <div>
            <h2>Cập nhật dễ dàng</h2>
            <p>Xem, chỉnh sửa và quản lý ảnh đại diện trong cùng hệ thống.</p>
          </div>
        </article>
      </section>
    </main>
  );
}
