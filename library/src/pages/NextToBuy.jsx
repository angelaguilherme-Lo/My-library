import React, { useState } from "react";

function NextToBuy({ buyList, onAdd, onRemove }) {
  const [newTitle, setNewTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newTitle);
    setNewTitle("");
  };

  return (
    <section>
      <h2 className="section-title">Next to buy</h2>

      <form onSubmit={handleSubmit} className="buy-form">
        <input
          type="text"
          placeholder="Add a book title..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button className="button" type="submit">
          Add
        </button>
      </form>

      {buyList.length === 0 ? (
        <p>No books in your next to buy list yet.</p>
      ) : (
        <ul className="buy-list">
          {buyList.map((title) => (
            <li key={title} className="buy-item">
              <span>{title}</span>
              <button
                className="button button-small"
                onClick={() => onRemove(title)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default NextToBuy;
