import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function QRPage() {
    const [text , setText] = useState("");

    return(
        <div>
            <h2>QR Code Generator</h2>

            <input type="text"
            placeholder="Enter text or URL"
            value = {text}
            onChange={(e) => setText(e.target.value)} />

            <br /><br />

            {text && <QRCodeCanvas value={text} size={200}/>}
        </div>
    )
}

export default QRPage;