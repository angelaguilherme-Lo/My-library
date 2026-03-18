import React, { useEffect, useState, useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import booksData from "./data.json";
import Header from "./components/Header.jsx";
import BookList from "./pages/BookList.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import NextToRead from "./pages/NextToRead.jsx";
import NextToBuy from "./pages/NextToBuy.jsx";
import "./App.css";

const READ_KEY = "homeLibrary_readingList";
const BUY_KEY = "homeLibrary_buyList";

// Books I do not own, but want in To read / Read (future)
const extraToReadBooks = [
  {
    id: 101,
    title: "The Book of Jasher",
    author: "Unknown",
    isbn: "9781617200823",
    year: 1840,
    language: "Hebrew",
    score: 7,
    subjects: ["Religion", "Ancient Text"],
    cover: "/cover/jasher.jpg"
  },
  {
    id: 102,
    title: "Antiquities of the Jews",
    author: "Flavius Josephus",
    isbn: "9781609772949",
    year: 94,
    language: "Greek",
    score: 8,
    subjects: ["History", "Religion"],
    cover: "/cover/josephus.jpg"
  },
  {
    id: 103,
    title: "The Maias",
    author: "Eça de Queirós",
    isbn: "9781847498601",
    year: 1888,
    language: "Portuguese",
    score: 8,
    subjects: ["Classic", "Drama"],
    cover: "/cover/maias.jpg"
  },
  {
    id: 104,
    title: "The Arabian Nights",
    author: "Anonymous",
    isbn: "9781408827765",
    year: 2013,
    language: "Arabic",
    score: 9,
    subjects: ["Folklore", "Mythology"],
    cover: "/cover/nights.jpg"
  },
  {
    id: 105,
    title: "Behold a Pale Horse",
    author: "Milton William Cooper",
    isbn: "9780929385228",
    year: 1991,
    language: "English",
    score: 6,
    subjects: ["Politics", "Conspiracy"],
    cover: "/cover/pale-horse.jpg"
  }
];

function App() {
  const [readingList, setReadingList] = useState([]);
  const [buyList, setBuyList] = useState([]);

  const [statusFilter, setStatusFilter] = useState("all"); // all | owned | to-read | read
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("title"); // title | status

  useEffect(() => {
    const storedRead = JSON.parse(localStorage.getItem(READ_KEY) || "[]");
    const storedBuy = JSON.parse(localStorage.getItem(BUY_KEY) || "[]");
    setReadingList(storedRead);
    setBuyList(storedBuy);
  }, []);

  useEffect(() => {
    localStorage.setItem(READ_KEY, JSON.stringify(readingList));
  }, [readingList]);

  useEffect(() => {
    localStorage.setItem(BUY_KEY, JSON.stringify(buyList));
  }, [buyList]);

  const toggleReadingList = (isbn) => {
    setReadingList((current) =>
      current.includes(isbn)
        ? current.filter((id) => id !== isbn)
        : [...current, isbn]
    );
  };

  const addToBuyList = (title) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setBuyList((current) =>
      current.includes(trimmed) ? current : [...current, trimmed]
    );
  };

  const removeFromBuyList = (title) => {
    setBuyList((current) => current.filter((t) => t !== title));
  };

  // Owned books with status
  const ownedWithStatus = useMemo(
    () =>
      booksData.map((b) => ({
        ...b,
        status: readingList.includes(b.isbn) ? "to-read" : "owned"
      })),
    [booksData, readingList]
  );

  // Extra books I do not own, always considered "to-read"
  const virtualToRead = useMemo(
    () =>
      extraToReadBooks.map((b) => ({
        ...b,
        status: "to-read",
        isVirtual: true // mark as not owned
      })),
    []
  );

  // For the main Book list
  
  const allBooksForList = useMemo(() => {
    if (statusFilter === "all" || statusFilter === "owned") {
      return ownedWithStatus;
    }
    return [...ownedWithStatus, ...virtualToRead];
  }, [ownedWithStatus, virtualToRead, statusFilter]);

  // For details and Next to read 
  const fullCatalog = useMemo(
    () => [...ownedWithStatus, ...virtualToRead],
    [ownedWithStatus, virtualToRead]
  );

  return (
    <div className="app">
      <Header readingCount={readingList.length} buyCount={buyList.length} />

      <main className="main">
        <div className="page-container">
          <Routes>
            <Route
              path="/"
              element={
                <BookList
                  books={allBooksForList}
                  readingList={readingList}
                  onToggleReading={toggleReadingList}
                  statusFilter={statusFilter}
                  onChangeStatusFilter={setStatusFilter}
                  searchTerm={searchTerm}
                  onChangeSearch={setSearchTerm}
                  sortBy={sortBy}
                  onChangeSort={setSortBy}
                />
              }
            />
            <Route
              path="/book/:isbn"
              element={
                <BookDetails
                  books={fullCatalog}
                  readingList={readingList}
                  onToggleReading={toggleReadingList}
                />
              }
            />
            <Route
              path="/next-to-read"
              element={
                <NextToRead
                  books={fullCatalog}
                  readingList={readingList}
                />
              }
            />
            <Route
              path="/next-to-buy"
              element={
                <NextToBuy
                  buyList={buyList}
                  onAdd={addToBuyList}
                  onRemove={removeFromBuyList}
                />
              }
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
