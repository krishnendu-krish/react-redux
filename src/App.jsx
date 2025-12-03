import { useSelector, useDispatch } from "react-redux"
import { increment, decrement } from "./actions"

export default function App() {
  const count = useSelector((state) => state.count) // Read state
  const dispatch = useDispatch() // Send actions

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Count: {count}</h1>

      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  )
}
