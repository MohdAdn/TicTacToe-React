import { useState } from "react";
import Square from "./Square";
import { RiH4 } from "react-icons/ri";

const Board = () => {
  const [state, setState] = useState(Array(9).fill(null));
  const [isXturn, setIsXturn] = useState(true);

  const handleClick = (index) => {
    if (state[index] !== null) {
      return;
    }
    const copyState = [...state];
    copyState[index] = isXturn ? "X" : "O";
    setState(copyState);
    setIsXturn(!isXturn);
  };

  const winnerLogic = () => {
    const winner = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let logic of winner) {
      const [a, b, c] = logic;
      if (state[a] !== null && state[a] === state[b] && state[a] === state[c]) {
        return state[a];
      }
    }
    if (!state.includes(null)) {
      return "Game Draw";
    }
    return false;
  };
  const isWinner = winnerLogic();
  const handleReset = () => {
    setState(Array(9).fill(null));
  };
  return (
    <div className="board-container">
      {isWinner ? (
        <>
          {isWinner == "Game Draw" ? (
            <>
              <h3>Game is Draw</h3>
            </>
          ) : (
            <h3>{isWinner} Won the Game</h3>
          )}
          <button onClick={() => handleReset()}>Play Again</button>{" "}
        </>
      ) : (
        <>
          {<h4>Player {isXturn ? "X" : "O"} Move</h4>}
          <div className="board-row">
            <Square onclick={() => handleClick(0)} value={state[0]}></Square>
            <Square onclick={() => handleClick(1)} value={state[1]}></Square>
            <Square onclick={() => handleClick(2)} value={state[2]}></Square>
          </div>
          <div className="board-row">
            <Square onclick={() => handleClick(3)} value={state[3]}></Square>
            <Square onclick={() => handleClick(4)} value={state[4]}></Square>
            <Square onclick={() => handleClick(5)} value={state[5]}></Square>
          </div>
          <div className="board-row">
            <Square onclick={() => handleClick(6)} value={state[6]}></Square>
            <Square onclick={() => handleClick(7)} value={state[7]}></Square>
            <Square onclick={() => handleClick(8)} value={state[8]}></Square>
          </div>
        </>
      )}
    </div>
  );
};
export default Board;
