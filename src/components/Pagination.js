import React from "react";

export default function Pagination({ page, total_pages, onChange }) {
  const prev = () => onChange(Math.max(1, page - 1));
  const next = () => onChange(Math.min(total_pages, page + 1));

  return (
    <div className="pagination">
      <button onClick={() => onChange(1)} disabled={page === 1}>First</button>
      <button onClick={prev} disabled={page === 1}>Prev</button>
      <span>Page {page} / {total_pages}</span>
      <button onClick={next} disabled={page === total_pages}>Next</button>
      <button onClick={() => onChange(total_pages)} disabled={page === total_pages}>Last</button>
    </div>
  );
}
