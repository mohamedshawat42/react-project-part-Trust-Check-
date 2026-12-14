// Shows the verdict: a stamp, a meter, the reasons and a small advice.
// All the tools use this component.
function ResultBox({ score, reasons, title }) {
  // keep the score between 0 and 100
  let safeScore = score;
  if (safeScore > 100) {
    safeScore = 100;
  }
  if (safeScore < 0) {
    safeScore = 0;
  }

  let level = "high";
  let stampText = "Scam alert";
  let advice = "Do not click, pay or share your data. This looks like a scam.";

  if (safeScore < 30) {
    level = "low";
    stampText = "Looks fine";
    advice = "Nothing big found, but still be careful with your money and passwords.";
  } else if (safeScore < 60) {
    level = "medium";
    stampText = "Suspicious";
    advice = "Some things look strange. Check with another source before you continue.";
  }

  // the meter has 10 blocks
  const filledBlocks = Math.round(safeScore / 10);
  const blocks = [];
  for (let i = 0; i < 10; i++) {
    blocks.push(<span key={i} className={i < filledBlocks ? "block filled" : "block"}></span>);
  }

  return (
    <div className={"verdict " + level}>
      <div className="verdict-top">
        <div>
          <p className="verdict-label">{title || "Risk level"}</p>
          <p className="verdict-number">{safeScore}%</p>
        </div>
        <div className="stamp">{stampText}</div>
      </div>

      <div className="meter">{blocks}</div>

      <h4>Why should you be careful?</h4>
      <ul>
        {reasons.length === 0 ? (
          <li>We did not find any warning signs.</li>
        ) : (
          reasons.map((reason, index) => <li key={index}>{reason}</li>)
        )}
      </ul>

      <p className="advice">{advice}</p>
    </div>
  );
}

export default ResultBox;
