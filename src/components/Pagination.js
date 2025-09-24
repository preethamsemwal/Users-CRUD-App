import React from 'react'
import './Pagination.css'

function Pagination({
  currentPage,
  totalPages,
  setCurrentPage,
  pageSize,
  setPageSize,
}) {
  return (
    <div className="pagination">
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => setCurrentPage(p => p - 1)}
      >
        Prev
      </button>
      <span>
        Page {currentPage} of {totalPages}
      </span>
      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => setCurrentPage(p => p + 1)}
      >
        Next
      </button>
      <select
        value={pageSize}
        onChange={e => setPageSize(Number(e.target.value))}
      >
        {[10, 25, 50, 100].map(n => (
          <option key={n} value={n}>
            {n}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Pagination
