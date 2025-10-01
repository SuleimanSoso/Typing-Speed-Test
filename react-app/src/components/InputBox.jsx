import { useState } from "react";




export default function InputBox({userInput, setUserInput, startTimer}) {

   
  return (
    <div >
      <input type="text" value={userInput} onChange={(event) => setUserInput(event.target.value)} onKeyDown={startTimer} className="inputBox"/>
      
    </div>
  );
}
