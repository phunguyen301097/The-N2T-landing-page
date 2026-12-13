"use client";

import { useState } from "react";
import type { Collection } from "@/content/site";

// Phase 1 chưa có nơi lưu đơn. Khi gắn Payload CMS, form gửi vào collection "orders"
// qua một Server Action và đội bán hàng xem trong trang quản trị.
export function OrderForm({ collections }: { collections: Collection[] }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label>
        Họ và tên
        <input type="text" name="name" autoComplete="name" required />
      </label>
      <label>
        Số điện thoại
        <input type="tel" name="phone" autoComplete="tel" required />
      </label>
      <label>
        Bộ quà
        <select name="set">
          {collections.map((c) => (
            <option key={c.slug}>{c.name}</option>
          ))}
        </select>
      </label>
      <label>
        Số lượng
        <input type="number" name="qty" min={1} defaultValue={1} />
      </label>
      <label className="full">
        Lời chúc hoặc ghi chú
        <textarea name="note" rows={3} />
      </label>
      <button type="submit" className="full">
        Gửi yêu cầu đặt quà
      </button>
      <p className="form-note full" role="status">
        {sent ? "Bản xem thử: yêu cầu chưa được gửi đi. Form sẽ nối với hệ thống quản trị ở bước sau." : ""}
      </p>
    </form>
  );
}
