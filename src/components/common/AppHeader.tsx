import Link from "next/link";

import styles from "./AppHeader.module.css";

export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="Quản lý sinh viên - Trang chủ">
          <span className={styles.brandMark}>SV</span>
          <span className={styles.brandText}>
            <strong>Student Hub</strong>
            <small>QUẢN LÝ SINH VIÊN</small>
          </span>
        </Link>
        <nav className={styles.navigation} aria-label="Điều hướng chính">
          <Link className={styles.navLink} href="/students">
            Sinh viên
          </Link>
          <Link className={styles.navAction} href="/students/create">
            Thêm sinh viên <span aria-hidden="true">+</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
