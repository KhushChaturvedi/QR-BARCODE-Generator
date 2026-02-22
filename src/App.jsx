import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import QRPage from "./pages/qrcode";
import BarcodePage from "./pages/barcode";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>QR + Barcode Generator</h1>

        <nav>
          <Link to="/qr">QR Generator</Link>
          {" | "}
          <Link to="/barcode">Barcode Generator</Link>
        </nav>

        <br /><br />

        <Routes>
          <Route path="/qr" element={<QRPage />} />
          <Route path="/barcode" element={<BarcodePage />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;