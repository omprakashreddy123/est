import React, { useState } from "react";

function App() {

  // Step 1: Create static array of 20 objects
  const data = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`
  }));

  // Step 2: State for current page
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // Step 3: Calculate total pages
  const totalPages = Math.ceil(data.length / itemsPerPage);

  // Step 4: Get items for current page
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = data.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Paginated List</h2>

      {/* Display items */}
      <ul style={{ listStyle: "none" }}>
        {currentItems.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>

      {/* Pagination Controls */}
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>
        Page {currentPage} of {totalPages}
      </span>

      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>

    </div>
  );
}

export default App;