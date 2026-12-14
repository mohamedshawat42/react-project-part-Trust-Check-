import { useState } from "react";
import ResultBox from "./ResultBox";

// things the user can notice in the screenshot
const signs = [
  { text: 'It asks me to hurry ("last chance", "today only")', points: 20 },
  { text: "It asks for a password, code or card number", points: 25 },
  { text: "The offer or discount looks too good to be true", points: 20 },
  { text: "Bad spelling or strange grammar", points: 15 },
  { text: "The sender is someone I don't know", points: 15 },
  { text: "The logo or colors look a bit off", points: 15 }
];

function ScreenshotChecker() {
  const [imageUrl, setImageUrl] = useState("");
  const [checked, setChecked] = useState([]); // list of checked indexes
  const [result, setResult] = useState(null);

  function handleFile(e) {
    const file = e.target.files[0];

    if (file) {
      setImageUrl(URL.createObjectURL(file));
    } else {
      setImageUrl("");
    }
  }

  function toggleSign(index) {
    if (checked.includes(index)) {
      setChecked(checked.filter((item) => item !== index));
    } else {
      setChecked([...checked, index]);
    }
  }

  function handleCheck() {
    if (imageUrl === "") {
      alert("Please upload a screenshot first.");
      return;
    }

    let score = 0;
    const reasons = [];

    checked.forEach((index) => {
      score += signs[index].points;
      reasons.push(signs[index].text);
    });

    setResult({ score, reasons });
  }

  return (
    <section>
      <h2>Upload a screenshot</h2>
      <p className="hint">
        Upload an ad or a chat screenshot, then tick what you notice in it.
        (Automatic image reading is planned for a future version.)
      </p>

      <input type="file" accept="image/*" onChange={handleFile} />

      {imageUrl && <img className="shot-preview" src={imageUrl} alt="Screenshot preview" />}

      <div className="check-list">
        {signs.map((sign, index) => (
          <label key={index}>
            <input
              type="checkbox"
              checked={checked.includes(index)}
              onChange={() => toggleSign(index)}
            />{" "}
            {sign.text}
          </label>
        ))}
      </div>

      <button className="main-btn" onClick={handleCheck}>Check screenshot</button>

      {result && <ResultBox score={result.score} reasons={result.reasons} />}
    </section>
  );
}

export default ScreenshotChecker;
