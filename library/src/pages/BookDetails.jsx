import React from "react";
import { useParams, Link } from "react-router-dom";

function BookDetails({ books, readingList, onToggleReading }) {
  const { isbn } = useParams();
  const book = books.find((b) => b.isbn === isbn);

  if (!book) {
    return (
      <section>
        <p>Book not found.</p>
        <Link to="/" className="button">
          Back to list
        </Link>
      </section>
    );
  }

  const isInReading = readingList.includes(book.isbn);

  return (
    <section className="details">
      <div className="details-cover">
        <img
          src={book.cover}
          alt={book.title}
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/180x260?text=No+Image";
          }}
        />
      </div>

      <div className="details-info">
        <h2>{book.title}</h2>
        <p className="details-author">{book.author}</p>

        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>Year:</strong> {book.year}</p>
        <p><strong>Language:</strong> {book.language}</p>
        <p><strong>Score:</strong> {book.score}/10</p>
        <p>
          <strong>Subjects:</strong> {book.subjects.join(", ")}
        </p>

        <button
          className="button"
          onClick={() => onToggleReading(book.isbn)}
        >
          {isInReading ? "Remove from next to read" : "Add to next to read"}
        </button>

        <Link to="/" className="link-back">
          ← Back to book list
        </Link>
      </div>
    </section>
  );
}

export default BookDetails;
