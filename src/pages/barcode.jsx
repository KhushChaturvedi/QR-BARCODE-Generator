import { useState } from "react";
import Barcode from "react-barcode";

function BarcodePage() {

  const [text, setText] = useState("");

  return (
    <div>
      <h2>Barcode Generator</h2>

      <input
        type="text"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      {text && <Barcode value={text} />}
    </div>
  );
}

export default BarcodePage;