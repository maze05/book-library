
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import BookCatalog from "./pages/BookCatalog";
import BookDetail from "./pages/BookDetail";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/books" element={<Books />}>
        <Route index element={<BookCatalog />} />
        <Route path=":id" element={<BookDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
