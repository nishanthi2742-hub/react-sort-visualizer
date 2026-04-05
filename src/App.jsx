import { useState } from "react";

function App() {

  const [array, setArray] = useState([]);
  const [steps, setSteps] = useState([]);
  const [activeIndex, setActiveIndex] = useState([]);
  const [status, setStatus] = useState("Idle");
  const [speed, setSpeed] = useState(500);

  // Handle input
  const handleInput = (value) => {
    const arr = value.split(",").map(Number);
    setArray(arr);
  };

  // Generate steps with active indices
  const getSteps = (arr) => {
    let steps = [];
    let a = [...arr];

    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < a.length - i - 1; j++) {
        steps.push({
          array: [...a],
          active: [j, j + 1]
        });

        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];

          steps.push({
            array: [...a],
            active: [j, j + 1]
          });
        }
      }
    }

    return steps;
  };

  // Start sorting
  const startSort = () => {
    const s = getSteps(array);
    setSteps(s);
    setStatus("Sorting...");

    let i = 0;

    const interval = setInterval(() => {
      if (i >= s.length) {
        clearInterval(interval);
        setStatus("Done");
        setActiveIndex([]);
        return;
      }

      setArray(s[i].array);
      setActiveIndex(s[i].active);

      i++;
    }, speed);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h2> my Sorting page</h2>

      {/* Input */}
      <input
        placeholder="Enter numbers e.g. 5,3,8,1"
        onChange={(e) => handleInput(e.target.value)}
      />

      <button onClick={startSort} style={{ marginLeft: "10px" }}>
        Sort
      </button>

      {/* Speed Control */}
      <div style={{ marginTop: "10px" }}>
        Speed:
        <input
          type="range"
          min="10"
          max="1000"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        />
      </div>

      {/* Status */}
      <h3>Status: {status}</h3>

      {/* Bars */}
      <div style={{
        display: "flex",
        alignItems: "flex-end",
        height: "300px",
        marginTop: "20px",
        border: "1px solid #ccc"
      }}>
        {array.map((val, i) => (
          <div
            key={i}
            style={{
              width: "20px",
              height: `${val * 5}px`,
              margin: "2px",
              background: activeIndex.includes(i) ? "red" : "teal",
              transition: "all 0.3s"
            }}
          />
        ))}
      </div>

    </div>
  );
}

export default App;
