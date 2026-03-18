import React from "react";
import { NavLink } from "react-router-dom";

function Header({ readingCount, buyCount }) {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <span className="logo">Home Library</span>
        </div>

        <nav className="nav">
          <NavLink to="/" end className="nav-link">
            Book list
          </NavLink>
          <NavLink to="/next-to-read" className="nav-link">
            Next to read ({readingCount})
          </NavLink>
          <NavLink to="/next-to-buy" className="nav-link">
            Next to buy ({buyCount})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
