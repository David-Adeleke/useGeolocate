const Progress = ({index, numQuestions, points, maxPossiblePoints, answer}) => {
  return (
    <header className='progress'>
      <progress max={numQuestions} value={index + Number(answer !== null)} />
      {/* if answer !== null is false; number will be 0; true, number will be 1 */}
      <p>Question <strong>{index + 1}</strong> / {numQuestions}</p>
      <p><strong>{points}</strong> / {maxPossiblePoints}</p>
    </header>
  )
}

export default Progress
