"use client";

import { useSyncExternalStore } from "react";

const daysLeft = () => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let day = new Date(now.getFullYear(), 1, 14);
  if (day < today) day = new Date(now.getFullYear() + 1, 1, 14);
  const n = Math.round((day.getTime() - today.getTime()) / 864e5);
  return n ? `${n} ${n === 1 ? "day" : "days"} until Valentine’s Day` : "Happy Valentine’s Day";
};
const never = () => () => {};

export default function AnnouncementBar() {
  // Counted in the visitor's browser, so a cached page never shows an old number
  const days = useSyncExternalStore(never, daysLeft, () => "");
  return (
    <p className="bar">
      <span>Free shipping on every US order</span> <b>{days}</b>
    </p>
  );
}
