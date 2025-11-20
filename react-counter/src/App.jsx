import {useState} from 'react';
import './App.css'


function App() {
    let [counter, setCounter] = useState(15);
    const addValue = () => {
        if(counter < 20){
            setCounter(counter + 1)
        }
    }
    const lessValue = () => {
        if(counter > 0){
            setCounter(counter - 1)
        }
    }
  return(
    <>
        <h1>Counter</h1>
        <button onClick={addValue}>Add {counter}</button>
        <br />
        <br />
        <button onClick={lessValue}>Less {counter}</button>
    </>
  )
}

export default App
