import { useEffect, useState } from "react";

const Counter = () => {
  let timer;
  const [count, setCount] = useState(0);
  useEffect(() => {
    timer = setInterval(() => {
      setCount(count + 1);
    }, 1000);
    return function () {
      clearInterval(timer);
    };
  }, [count]);
  return (
    <div>
      <h1>Count is {count}</h1>
      <button onClick={() => setCount(count + 1)}>Update</button>
      <button onClick={() => clearInterval(timer)}>Stop</button>
      <button onClick={() => setCount(0)}>reset</button>
      <button onClick={() => setCount(count + 1)}>start</button>
    </div>
  );
};
export default Counter;
