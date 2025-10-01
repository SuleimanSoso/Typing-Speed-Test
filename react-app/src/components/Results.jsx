export default function Results({ elapsedTime, wpm, accuracy, handleRestart }) {
  const seconds = Math.floor(elapsedTime / 1000);

  return (
    <div>
      <div className="results">
        <p>Timer: {seconds}s</p>
        <p>WPM: {wpm}</p>
        <p>Accuracy: {accuracy}%</p>
      </div>
      <button onClick={handleRestart}>Restart</button>
    </div>
  );
}
