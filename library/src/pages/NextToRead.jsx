import React from "react";
import BookCard from "../components/BookCard.jsx";

function NextToRead({ books, readingList }) {
  
  const nextBooks = books.filter(
    (b) => b.status === "to-read" || readingList.includes(b.isbn)
  );

  return (
    <section>
      <h2 className="section-title">Next to read</h2>
      {nextBooks.length === 0 ? (
        <p>No books in your next to read list yet.</p>
      ) : (
        <div className="book-list">
          {nextBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              isInReadingList={book.status === "to-read" || readingList.includes(book.isbn)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default NextToRead;
