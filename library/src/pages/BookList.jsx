import React, { useMemo } from "react";
import BookCard from "../components/BookCard.jsx";

const STATUS_TABS = [
  { id: "all", label: "All" },
  { id: "owned", label: "Owned" },
  { id: "to-read", label: "To read" },
  { id: "read", label: "Read (future)" }
];

function BookList({
  books,
  readingList,
  onToggleReading,
  statusFilter,
  onChangeStatusFilter,
  searchTerm,
  onChangeSearch,
  sortBy,
  onChangeSort
}) {
  const filteredAndSorted = useMemo(() => {
    let result = [...books];

    // filter by status tab
    if (statusFilter !== "all") {
      result = result.filter((b) => b.status === statusFilter);
    }

    // search in title or author
    const query = searchTerm.trim().toLowerCase();
    if (query) {
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(query) ||
          b.author.toLowerCase().includes(query)
      );
    }

    // sort
    if (sortBy === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "status") {
      const order = { "to-read": 0, owned: 1, read: 2 };
      result.sort((a, b) => order[a.status] - order[b.status]);
    }

    return result;
  }, [books, statusFilter, searchTerm, sortBy]);

  return (
    <section>
      <h2 className="section-title">Books in my library</h2>

      {/* Controls: tabs + search + sort */}
      <div className="controls">
        <div className="tabs">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab.id}
              className={
                "tab-button" +
                (statusFilter === tab.id ? " tab-button-active" : "")
              }
              onClick={() => onChangeStatusFilter(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="controls-right">
          <input
            className="search-input"
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => onChangeSearch(e.target.value)}
          />

          <select
            className="select"
            value={sortBy}
            onChange={(e) => onChangeSort(e.target.value)}
          >
            <option value="title">Sort by title</option>
            <option value="status">Sort by status</option>
          </select>
        </div>
      </div>

      <div className="book-list">
        {filteredAndSorted.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            isInReadingList={readingList.includes(book.isbn)}
            onToggleReading={onToggleReading}
          />
        ))}
      </div>
    </section>
  );
}

export default BookList;
