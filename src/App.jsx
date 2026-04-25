import { useEffect, useState } from "react";
import img from "../data/img";

function App() {
  const cache = img;
  const [arr, setArr] = useState([]);
  const [set, setSet] = useState(new Set());
  const [score, setScore] = useState(0);
  const stored = localStorage.getItem("maxScore");
  const [maxScore, setMaxScore] = useState(
    stored !== null ? Number(stored) : 0,
  );
  useEffect(() => {
    const startRound = () => {
      const shuffled = [...cache].sort(() => Math.random() - 0.5);
      setArr(shuffled.slice(0, 12));
    };
    startRound();
  }, [set]);

  const checkValid = (clicked) => {
    if (set.has(clicked)) {
      if (score > maxScore) {
        setMaxScore(score);
        localStorage.setItem("maxScore", score);
      }
      setScore(0);
      setSet(new Set());
      return;
    }
    setSet((prev) => new Set(prev).add(clicked));
    setScore((prev) => prev + 1);
  };
  return (
    <>
      <div className="scores">
        <h1>Score: {score}</h1>
        <h1>Max Score: {maxScore}</h1>
      </div>
      <div className="grid">
        {arr.map((driver) => (
          <button key={driver.name} onClick={() => checkValid(driver.name)}>
            <img src={driver.img} alt={driver.name} />
          </button>
        ))}
      </div>
    </>
  );
}

export default App;
