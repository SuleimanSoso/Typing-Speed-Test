import TextDisplay from "./TextDisplay";
import InputBox from "./InputBox";
import { useEffect, useRef, useState } from "react";
import Results from "./Results";

export default function TypingTest() {
  const text =
    "Learning to code is like learning a new language. The more you practice, the more fluent you become. Every error is an opportunity to grow, and every small success builds your confidence. Stay consistent, stay curious, and progress will follow.";
  const [userInput, setUserInput] = useState("");
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalIdRef = useRef(null);
  const startIntervalRef = useRef(0);

  function timer() {
    if (isRunning) {
      intervalIdRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startIntervalRef.current);
      }, 10);
    }
  }

  useEffect(() => {
    timer();

    return () => {
      clearInterval(intervalIdRef.current);
    };
  }, [isRunning]);

  function startTimer() {
    if (!isRunning) {
      setIsRunning(true);
      startIntervalRef.current = Date.now() - elapsedTime;
    }
  }

  useEffect(() => {
    if (userInput.length === text.length) {
      setIsRunning(false);
      clearInterval(intervalIdRef.current);
    }
  }, [userInput, text]);

  const minutes = elapsedTime / 1000 / 60;
  const wordsTyped = userInput.trim().split(/\+s/).length;
  const wpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;

  let correctChars = 0;
  for (let i = 0; i < userInput.length; i++) {
    if (userInput[i] === text[i]) correctChars++;
  }

  const accuracy =
    userInput.length > 0
      ? Math.round((correctChars / userInput.length) * 100)
      : 100;

  function handleRestart(){
    setUserInput("");
    setElapsedTime(0);
    setIsRunning(false);
  }

  return (
    <div>
      <TextDisplay text={text} userInput={userInput} />
      <InputBox
        userInput={userInput}
        setUserInput={setUserInput}
        startTimer={startTimer}
      />

      <Results elapsedTime={elapsedTime} wpm={wpm} accuracy={accuracy} handleRestart={handleRestart}/>
    </div>
  );
}
