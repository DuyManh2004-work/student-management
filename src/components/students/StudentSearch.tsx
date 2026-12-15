"use client";

import { ChangeEvent, useEffect, useState } from "react";

import styles from "./StudentSearch.module.css";

interface StudentSearchProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function StudentSearch({
  value,
  onChange,
  disabled = false,
}: StudentSearchProps) {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onChange(inputValue);
    }, 300);

    return () => window.clearTimeout(timeoutId);
  }, [inputValue, onChange]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <label className={styles.search}>
      <span>Tìm sinh viên</span>
      <input
        type="search"
        value={inputValue}
        onChange={handleChange}
        placeholder="Tìm theo mã hoặc họ tên"
        disabled={disabled}
      />
    </label>
  );
}
