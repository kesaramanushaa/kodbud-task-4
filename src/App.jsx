import { useState } from "react";
import "./App.css";

const questions = [
  { q:"What does JSX stand for?",                    opts:["Java Syntax Extension","JavaScript XML","Java Script Extra","None"],                      ans:1 },
  { q:"Which hook manages state in React?",           opts:["useEffect","useRef","useState","useContext"],                                              ans:2 },
  { q:"What is the virtual DOM?",                    opts:["A real browser DOM","A lightweight copy of DOM","A CSS tool","A database"],                ans:1 },
  { q:"Which company created React?",                opts:["Google","Microsoft","Facebook","Twitter"],                                                 ans:2 },
  { q:"What does useEffect do?",                     opts:["Handles form input","Runs side effects","Manages routing","Styles components"],            ans:1 },
  { q:"How do you pass data to child components?",   opts:["State","Context","Props","Redux"],                                                         ans:2 },
  { q:"What extension do React files commonly use?", opts:[".html",".jsx",".js only",".tsx only"],                                                    ans:1 },
  { q:"Which is NOT a valid React hook?",            opts:["useState","useEffect","useHistory","useLoop"],                                             ans:3 },
];

export default function App() {
  const [current,  setCurrent]  = useState(0);
  const [score,    setScore]    = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [finished, setFinished] = useState(false);

  const q = questions[current];

  const handleAnswer = i => {
    if (answered) return;
    setSelected(i); setAnswered(true);
    if (i === q.ans) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1); setSelected(null); setAnswered(false);
    } else { setFinished(true); }
  };

  const restart = () => {
    setCurrent(0); setScore(0); setSelected(null); setAnswered(false); setFinished(false);
  };

  if (finished) {
    const pct   = Math.round((score / questions.length) * 100);
    const emoji = pct===100?"🏆":pct>=75?"🎉":pct>=50?"👍":"📚";
    const msg   = pct===100?"Perfect! You're a React expert!":pct>=75?"Great job!":pct>=50?"Good effort! Keep practicing!":"Keep learning!";
    return (
      <div className="app">
        <div className="quiz-box result">
          <div className="result-emoji">{emoji}</div>
          <h2>Quiz Completed!</h2>
          <div className="final-score">{score} / {questions.length}</div>
          <div className="score-bar"><div className="score-fill" style={{ width: pct+"%" }}></div></div>
          <p className="score-pct">{pct}% Correct</p>
          <p className="result-msg">{msg}</p>
          <button className="next-btn" onClick={restart}>🔄 Play Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="quiz-box">
        <div className="quiz-header">
          <span className="q-counter">Question {current+1} / {questions.length}</span>
          <span className="score-badge">Score: {score}</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width:`${(current/questions.length)*100}%` }}></div>
        </div>
        <h2 className="question">{q.q}</h2>
        <div className="options">
          {q.opts.map((opt, i) => {
            let cls = "option";
            if (answered) {
              if (i === q.ans) cls += " correct";
              else if (i === selected) cls += " wrong";
            }
            return (
              <button key={i} className={cls} onClick={() => handleAnswer(i)}>
                <span className="opt-letter">{String.fromCharCode(65+i)}</span>{opt}
              </button>
            );
          })}
        </div>
        {answered && (
          <div className={`feedback ${selected===q.ans?"correct-fb":"wrong-fb"}`}>
            {selected===q.ans ? "✅ Correct! Well done!" : `❌ Wrong! Answer: ${q.opts[q.ans]}`}
          </div>
        )}
        {answered && (
          <button className="next-btn" onClick={handleNext}>
            {current+1===questions.length ? "See Results 🎯" : "Next →"}
          </button>
        )}
      </div>
    </div>
  );
}