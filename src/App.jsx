import { useEffect, useState } from "react";
import img from "../data/img";

function App() {
const cache = img;
const [arr, setArr] = useState([]);
const [roundLoading, setRoundLoading] = useState(false); // between rounds
const [set,setSet] = useState(new Set())
const [score,setScore] = useState(0);
useEffect( ()=> {
const startRound = () => {
  setRoundLoading(true);
  const shuffled = [...cache].sort(() => Math.random() - 0.5);
  setArr(shuffled.slice(0, 12));
  setRoundLoading(false); // instant since no fetch
};
startRound();
}
,[set])

const checkValid = (clicked) =>{
  if(set.has(clicked)){
    console.log("wrong ans")
    setScore(0);
    setSet(new Set());
    return
  }
  setSet(prev => new Set(prev).add(clicked))
  setScore(prev => prev + 1);
  
}
return (
  <>
    {roundLoading ? (
      <div>Loading game...</div>   // shown once at start
    ) : (
      <div>
        {arr.map(driver => (
          <button key={driver.name} onClick={() => checkValid(driver.name)}>
            <img src={driver.img} alt={driver.name} height="112px" width="112px" />
          </button>
        ))}
      </div> 
    )}
    <h1>Score = {score}</h1>
  </>
);
}

export default App;
