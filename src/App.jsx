import './assets/main.scss';
import { Triangular } from './assets/cmp/Triangular.jsx';
import { useState } from 'react';


function App() {
  const [angle1, setAngle1] = useState(60)
  const [angle2, setAngle2] = useState(60)

  function handleChange1({ target }) {
    setAngle1(Number(target.value))
  }

  function handleChange2({ target }) {
    setAngle2(Number(target.value))
  }
  return (
    <>
      <input type='text'
        placeholder={`Enter angle1`}
        value={angle1}
        onChange={handleChange1} />

      <input type='text'
        placeholder={`Enter angle2`}
        value={angle2}
        onChange={handleChange2} />

      <Triangular angle1={angle1} angle2={angle2} />

    </>
  )
}

export default App
