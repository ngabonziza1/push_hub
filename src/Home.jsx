import React from "react";
import { Link } from "react-router-dom";
import LibrarySearch from './components/LibrarySearch';

function Home() {
    return (
        <div>
          <div className="cards-container">
            <Link to="/about" className="card-link">
              <div className="card">
                <h2>About</h2>
                <p>Learn more about us</p>
              </div>
            </Link>
            <Link to="/library" className="card-link">
              <div className="card">
                <h2>Library</h2>
                <p>Search books</p>
              </div>
            </Link>
          </div>
          <LibrarySearch />
        </div>
    );
}

export default Home;
