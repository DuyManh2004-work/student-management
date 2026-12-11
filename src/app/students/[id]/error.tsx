"use client";

import { useEffect } from "react";

export default function StudentDetailError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="page">
      <section className="intro" role="alert">
        <h1>Không thể tải thông tin sinh viên</h1>
        <p className="description">
          Đã xảy ra lỗi ngoài dự kiến. Vui lòng thử lại.
        </p>
        <button className="button" onClick={retry} type="button">
          Thử lại
        </button>
      </section>
    </main>
  );
}
