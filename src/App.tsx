import { useEffect, useMemo, useState } from 'react'
import Button from './components/Button'

type Player = 'Red' | 'Black'
type Cell = Player | null
type Board = Cell[][]

const ROWS = 4
const COLS = 4

function createEmptyBoard(): Board {
  return Array.from({ length: ROWS }, () => Array<Cell>(COLS).fill(null))
}

function checkWinner(board: Board): Player | null {
  for (let r = 0; r < ROWS; r++) {
    const player = board[r][0]
    if (player && board[r].every((cell) => cell === player)) return player
  }
  for (let c = 0; c < COLS; c++) {
    const player = board[0][c]
    if (player && board.every((row) => row[c] === player)) return player
  }
  const tlbr = board[0][0]
  if (tlbr && board[1][1] === tlbr && board[2][2] === tlbr && board[3][3] === tlbr) return tlbr
  const bltr = board[3][0]
  if (bltr && board[2][1] === bltr && board[1][2] === bltr && board[0][3] === bltr) return bltr
  return null
}

function isBoardFull(board: Board): boolean {
  return board.every((row) => row.every((cell) => cell !== null))
}

function App() {
  const [board, setBoard] = useState<Board>(() => createEmptyBoard())
  const [currentPlayer, setCurrentPlayer] = useState<Player>('Red')
  const [theme, setTheme] = useState<'red' | 'blue' | 'green' | 'purple'>('blue')
  const [isDynamicTheme, setIsDynamicTheme] = useState<boolean>(false)

  const winner = useMemo(() => checkWinner(board), [board])
  const isDraw = useMemo(() => !winner && isBoardFull(board), [board, winner])

  function handleColumnClick(columnIndex: number): void {
    if (winner) return
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][columnIndex] === null) {
        const nextBoard: Board = board.map((row) => row.slice())
        nextBoard[r][columnIndex] = currentPlayer
        setBoard(nextBoard)
        setCurrentPlayer((prev) => (prev === 'Red' ? 'Black' : 'Red'))
        return
      }
    }
  }

  function resetBoard(): void {
    setBoard(createEmptyBoard())
    setCurrentPlayer('Red')
    // if (isDynamicTheme) {
    //   setTheme((prev) => (prev === 'red' ? 'blue' : 'red'))
    // }
  }

  useEffect(() => {
    if (!isDynamicTheme) return
    setTheme(currentPlayer === 'Red' ? 'red' : 'blue')
  }, [currentPlayer, isDynamicTheme])

  useEffect(() => {
    if (!winner) return
    setTheme(winner === 'Red' ? 'red' : 'blue')
  }, [winner])

  const themeBorderClass =
    theme === 'red'
      ? 'border-red-500'
      : theme === 'blue'
        ? 'border-blue-500'
        : theme === 'green'
          ? 'border-green-500'
          : 'border-purple-500'

  const currentDisc = currentPlayer === 'Red' ? '🔴' : '⚫'
  const resetLabel = winner ? 'NEW GAME' : 'RESET BOARD'

  return (
    <div className="w-full flex flex-col items-center justify-center font-sans text-center m-0 p-0">
      <div className='mt-5'>
        <h1 className="text-5xl font-semibold m-0">Connect Four!</h1>
        <p className="m-0">Get four of the same color in a row to win!</p>
      </div>

      <div className="mt-6 text-lg">
        {winner ? `${winner} wins!` : isDraw ? 'Draw!' : `Turn: ${currentPlayer}`}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <span className="text-sm text-slate-400">Theme:</span>
        <Button
          variant='secondary'
          theme='purple'
          onClick={() => {
            setIsDynamicTheme(false)
            setTheme('purple')
          }}
        >
          Purple 500
        </Button>
        <Button
          variant='secondary'
          theme='green'
          onClick={() => {
            setIsDynamicTheme(false)
            setTheme('green')
          }}
        >
          Green 500
        </Button>
        <label className="inline-flex items-center gap-2 ml-4 select-none">
          <input
            type="checkbox"
            checked={isDynamicTheme}
            onChange={(e) => {
              const checked = e.target.checked
              setIsDynamicTheme(checked)
              if (checked) setTheme('blue')
            }}
          />
          <span className="text-sm">Dynamic (blue/red)</span>
        </label>
      </div>

      <div className="mt-6 w-[92vw] overflow-x-auto">
        <table className="w-full text-left table-fixed border-separate border-spacing-0">
          <thead className="text-black text-center">
            <tr>
              {Array.from({ length: COLS }).map((_, cIdx) => (
                <th key={`h-${cIdx}`} className={`px-3 py-2 font-semibold`}>
                  <button
                    aria-label={`Drop in column ${cIdx + 1}`}
                    onClick={() => handleColumnClick(cIdx)}
                    className="bg-transparent border-0 p-0 m-0 w-full leading-none hover:opacity-80 cursor-pointer"
                  >
                    {currentDisc}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: ROWS }).map((_, rIdx) => (
              <tr key={`row-${rIdx}`} className="text-center">
                {Array.from({ length: COLS }).map((_, cIdx) => {
                  const cell = board[rIdx][cIdx]
                  return (
                    <td key={`cell-${rIdx}-${cIdx}`} className={`px-3 py-2 rounded-sm border ${themeBorderClass}`}>
                      {cell === 'Red' ? '🔴' : cell === 'Black' ? '⚫' : (
                        <span className="inline-block align-middle bg-gray-300" style={{ width: '16px', height: '12px', borderRadius: '2px' }} />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5">
        <Button onClick={resetBoard} variant='ghost' theme={theme}>{resetLabel}</Button>
      </div>
    </div>
  )
}

export default App
