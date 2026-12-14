import { useState } from "react";
import { checkMessage } from "../utils/messageRules";
import ResultBox from "./ResultBox";

function MessageChecker({ onChecked }) {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);

  function handleCheck() {
    if (message.trim() === "") {
      alert("Please paste a message first.");
      return;
    }

    const answer = checkMessage(message);
    setResult(answer);

    if (onChecked) {
      onChecked({ type: "Message", text: message.slice(0, 40) + "...", score: answer.score });
    }
  }

  return (
    <section>
      <h2>Paste a message</h2>
      <p className="hint">Paste the text of an SMS, WhatsApp message or email.</p>

      <textarea
        rows="6"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Your bank account will be suspended. Click here now to verify..."
      ></textarea>

      <button className="main-btn" onClick={handleCheck}>Analyze message</button>

      {result && <ResultBox score={result.score} reasons={result.reasons} />}
    </section>
  );
}

export default MessageChecker;
