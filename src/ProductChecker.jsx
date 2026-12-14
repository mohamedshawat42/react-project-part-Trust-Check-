import { useState } from "react";
import { productQuestions } from "../utils/productQuestions";
import { checkLink } from "../utils/linkRules";
import ResultBox from "./ResultBox";

function ProductChecker({ onChecked }) {
  const [link, setLink] = useState("");
  // answers keeps the chosen option index for each question (0 = safest)
  const [answers, setAnswers] = useState({
    price: 0,
    seller: 0,
    reviews: 0,
    returns: 0,
    contact: 0,
    payment: 0
  });
  const [result, setResult] = useState(null);

  function changeAnswer(questionId, value) {
    setAnswers({ ...answers, [questionId]: Number(value) });
  }

  function handleCheck() {
    let score = 0;
    const reasons = [];

    productQuestions.forEach((question) => {
      const chosen = question.options[answers[question.id]];
      score += chosen.points;

      if (chosen.points > 0) {
        reasons.push(question.warning);
      }
    });

    // if the user wrote a link, check it too
    if (link.trim() !== "") {
      const linkResult = checkLink(link);

      if (linkResult.valid) {
        // only half of the link score, so it does not take over
        const part = Math.round(linkResult.score / 2);
        score += part;

        if (part > 0) {
          reasons.push("The product link has problems too (link score " + linkResult.score + "%).");
        }
      } else {
        reasons.push("The product link is not a valid link.");
      }
    }

    setResult({ score, reasons });

    if (onChecked) {
      onChecked({ type: "Product", text: link || "Product questions", score: score });
    }
  }

  return (
    <section>
      <h2>Product or seller page</h2>
      <p className="hint">Answer a few questions about the product you want to buy.</p>

      <label>Product link (optional)</label>
      <input
        type="text"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        placeholder="https://..."
      />

      {productQuestions.map((question) => (
        <div key={question.id}>
          <label>{question.label}</label>
          <select
            value={answers[question.id]}
            onChange={(e) => changeAnswer(question.id, e.target.value)}
          >
            {question.options.map((option, index) => (
              <option key={index} value={index}>{option.text}</option>
            ))}
          </select>
        </div>
      ))}

      <button className="main-btn" onClick={handleCheck}>Check seller</button>

      {result && <ResultBox score={result.score} reasons={result.reasons} />}
    </section>
  );
}

export default ProductChecker;
