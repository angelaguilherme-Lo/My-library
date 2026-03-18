import React from "react";
import { Link } from "react-router-dom";

function BookCard({ book, isInReadingList, onToggleReading }) {
  const statusLabel =
    book.status === "to-read"
      ? "In next to read"
      : book.status === "read"
      ? "Read"
      : "Owned";

  return (
    <article className="book-card">
      <div className="book-cover-wrapper">
        <img
          src={book.cover}
          alt={book.title}
          className="book-cover"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/160x240?text=No+Image";
          }}
        />
      </div>

      <div className="book-info">
        <div className="book-title-row">
          <h3 className="book-title">{book.title}</h3>
          {isInReadingList && <span className="reading-emoji">📖</span>}
        </div>

        <p className="book-author">{book.author}</p>
        <p className="status-pill">{statusLabel}</p>

        <div className="card-actions">
          <button
            className="button button-small"
            onClick={() => onToggleReading(book.isbn)}
          >
            {isInReadingList ? "Remove from to read" : "Add to to read"}
          </button>

          <Link to={`/book/${book.isbn}`} className="details-link">
            View more
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
