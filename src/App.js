import './App.css';
import { useState } from 'react';
function App() {
  // const [string, setString] = useState("");
  // const [result, setResult] = useState("");
  const [current, setCurrent] = useState("");
  const [prev, setPrev] = useState("");
  const [operand, setOperand] = useState("");
  const buttonArray = [];
  const operations = ['+', '-', '*', '/'];
  for(let i = 0;i<10;i++){
    buttonArray.push(i);
  }
  // for(let operation of operations){
  //   buttonArray.push(operation);
  // }
  buttonArray.push('.');
  const handleNumbers = (e) => {
    if(current.includes('.') && e.target.value === '.')return;
    setCurrent(prev=>prev+e.target.value);
  }
  // const handleClick = (e) => {
  //   setString(prev=>prev+e.target.value);
  // }
  // const calculate = (e)=>{
  //   setResult(eval(string));
  //   setString("");
  // }
  const handleOperation = (e) =>{
    setOperand(e.target.value);
    if(current === "")return;
    if(prev !== "") calculate();
    else{
      setPrev(current);
      setCurrent("");
    }
  }
  const calculate = () => {
    let cal;
    switch(operand){
      case "/":
        cal = String(parseFloat(prev)/parseFloat(current));
        break;
      case "+":
        cal = String(parseFloat(prev)+parseFloat(current));
        break;
      case "X":
        cal = String(parseFloat(prev)*parseFloat(current));
        break;
      case "-":
        cal = String(parseFloat(prev)-parseFloat(current));
        break;
      default:
        return;
    }
    setPrev(cal);
    setCurrent("");
  };
  return (
    <div className='App'>
      {buttonArray.map((el,idx)=>(<button key={idx} value={el} onClick={handleNumbers}>
      {el}
      </button>
  ))}
  {/* <button onClick={calculate} value="=">=</button> */}
  <button value="=" onClick={calculate}>=</button>
  {operations.map((operation, idx)=>(<button key = {idx} value={operation} onClick={handleOperation}>{operation}</button>))}
    {/* <div>{string}</div> */}
    <div>{prev}</div>
    <div>{current}</div>
    </div>
  );
}

export default App;
