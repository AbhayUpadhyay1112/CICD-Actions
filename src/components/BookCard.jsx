export default function BookCard({ book }) {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150?text=No+Cover";

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
      <img src={coverUrl} alt={book.title} className="w-full h-60 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold text-indigo-700">{book.title}</h2>
        <p className="text-gray-600">
          Author: {book.author_name ? book.author_name.join(", ") : "Unknown"}
        </p>
        <p className="text-gray-500 text-sm">
          First Published: {book.first_publish_year || "N/A"}
        </p>
      </div>
    </div>
  );
}
