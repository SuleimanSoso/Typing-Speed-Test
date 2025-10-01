import { useState } from "react";
import InputBox from "./InputBox";

export default function TextDisplay({ text, userInput }) {
  const chars = text.split("");
  return <div className="textDisplay">
    {
        chars.map((char, index) => {
            const typedChar = userInput[index];

            let backgroundColor;

            if (typedChar === char) {
                backgroundColor = "lightgreen"
            } else if (typedChar !== undefined) {
                backgroundColor = "tomato"
            } 

            return (
                <span key={index} style={{backgroundColor}}>{char}</span>
            )
        })
    }
  </div>;
}
