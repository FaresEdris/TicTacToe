import { useState } from 'react';

function Square({ value, onSquareClick, isWinningSquare }) {
  return (
    <button className={`square ${isWinningSquare ? 'winning' : ''}`} onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    const squareIndex = i;
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares, squareIndex);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner[0];
  } else if(squares.every(square => square !== null)){
    status = 'Draw';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }
  
  let winningSquares = Array(9).fill(false);
  if (winner) {
    winner[1].forEach(index => {
      winningSquares[index] = true;
    });
  }

  return (
    <>
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} isWinningSquare={winningSquares[0]} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} isWinningSquare={winningSquares[1]} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} isWinningSquare={winningSquares[2]} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} isWinningSquare={winningSquares[3]} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} isWinningSquare={winningSquares[4]} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} isWinningSquare={winningSquares[5]} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} isWinningSquare={winningSquares[6]} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} isWinningSquare={winningSquares[7]} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} isWinningSquare={winningSquares[8]} />
      </div>
    </>
  );
}

export default function Game() {
  const [history, setHistory] = useState([{ squares: Array(9).fill(null), exactMove: null }]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove]['squares'];

  function handlePlay(nextSquares, newMove) {
    const nextHistory = [...history.slice(0,currentMove+1), { squares: nextSquares, exactMove: newMove }];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length -1);
  }

  function jumpTo(nextMove){
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) =>{
    let description;
    let row, col;
    if (move == 0) {
      description = 'Go to game start';
    } else {
      row = Math.floor(history[move].exactMove / 3) + 1;
      col = history[move].exactMove % 3 + 1;
      description = 'Go to move #' + move + ' (' + col + ',' + row + ')';
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)} disabled={currentMove === move}>
          {description}
        </button>
      </li>
    );
  }); 

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return [squares[a], lines[i]];
    }
  }
  return null;
}
