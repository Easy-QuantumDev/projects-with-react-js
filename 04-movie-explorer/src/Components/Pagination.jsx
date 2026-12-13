
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import '../App.css'
function Pagination({ currentPage, totalPage, onPageChange }) {
  function getPages() {
    const pages = [];

    for (let i = 1; i <= totalPage; i++) {
      if (
        i === 1 ||
        i === totalPage ||
        Math.abs(i - currentPage) <= 1
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }

    return pages;
  }

  return (
    <nav className="pagination">
      <button
        className="page-arrow"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft size={18} />
        <span>Previous</span>
      </button>

      <div className="page-numbers">
        {getPages().map((page, index) =>
          page === "..." ? (
            <span className="page-dots" key={`dots-${index}`}>
              <MoreHorizontal size={20} />
            </span>
          ) : (
            <button
              key={page}
              className={`page-number ${
                currentPage === page ? "active" : ""
              }`}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          )
        )}
      </div>

      <button
        className="page-arrow"
        disabled={currentPage === totalPage}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <span>Next</span>
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}

export default Pagination;
