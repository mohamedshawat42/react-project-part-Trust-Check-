import { useState, useEffect } from "react";
import { checkLink } from "../utils/linkRules";
import ResultBox from "./ResultBox";

function LinkChecker({ onChecked, startLink }) {
  const [link, setLink] = useState(startLink || "");
  const [result, setResult] = useState(null);

  function handleCheck() {
    if (link.trim() === "") {
      alert("Please paste a link first.");
      return;
    }

    const answer = checkLink(link);

    if (!answer.valid) {
      setResult({
        score: 60,
        title: "Invalid link",
        reasons: ["This does not look like a normal link. Check the spelling."]
      });
      return;
    }

    setResult({ score: answer.score, reasons: answer.reasons });

    if (onChecked) {
      onChecked({ type: "Link", text: link, score: answer.score });
    }
  }

  // if the user came from the home page with a link, check it directly
  useEffect(() => {
    if (startLink) {
      handleCheck();
    }
  }, []);

  // enter key also checks the link
  function handleKey(e) {
    if (e.key === "Enter") {
      handleCheck();
    }
  }

  return (
    <section>
      <h2>Paste a link</h2>
      <p className="hint">We look at the address itself (HTTPS, domain, strange patterns). Nothing is sent anywhere.</p>

      <div className="row">
        <input
          type="text"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          onKeyDown={handleKey}
          placeholder="example: http://paypal-secure-login.xyz/verify"
        />
        <button className="main-btn" onClick={handleCheck}>Check link</button>
      </div>

      {result && <ResultBox score={result.score} reasons={result.reasons} title={result.title} />}
    </section>
  );
}

export default LinkChecker;
