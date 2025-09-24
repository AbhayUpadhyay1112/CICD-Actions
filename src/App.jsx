import { useState } from "react";
import BookCard from "./components/BookCard";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch books from Open Library API
  const fetchBooks = async () => {
    if (!query.trim()) {
      setError("Please enter a book title");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      if (!response.ok) throw new Error("Failed to fetch books");
      const data = await response.json();
      if (data.docs.length === 0) {
        setError("No books found. Try another title.");
        setBooks([]);
      } else {
        setBooks(data.docs.slice(0, 12)); // show only first 12 results
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
        📚 Book Finder
      </h1>

      {/* Search Box */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Enter book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-2/3 md:w-1/2 p-3 border rounded-l-2xl focus:outline-none"
        />
        <button
          onClick={fetchBooks}
          className="bg-indigo-600 text-white px-5 rounded-r-2xl hover:bg-indigo-700"
        >
          Search
        </button>
      </div>

      {/* Error message */}
      {error && (
        <p className="text-center text-red-500 font-semibold mb-4">{error}</p>
      )}

      {/* Loader */}
      {loading && <p className="text-center text-gray-500">Loading...</p>}

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book, idx) => (
          <BookCard key={idx} book={book} />
        ))}
      </div>
    </div>
  );
}
