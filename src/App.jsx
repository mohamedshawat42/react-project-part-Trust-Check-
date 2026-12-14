import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Check from "./pages/Check";
import Report from "./pages/Report";

// the pages that exist in this small project
const links = [
  { to: "/check", text: "Check" },
  { to: "/report", text: "Report" }
];

function App() {
  return (
    <div className="app">
      <Navbar links={links} />

      <main className="main">
        <Routes>
          <Route path="/check" element={<Check />} />
          <Route path="/report" element={<Report />} />
          <Route path="*" element={<Check />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
