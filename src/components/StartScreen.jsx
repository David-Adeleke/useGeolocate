const StartScreen = ({numQuestions, dispatch, highscore}) => {
  return (
    <div>
      <h1>Welcome to The React Quiz!</h1>
      <h3>{numQuestions} questions to test your React mastery</h3>
      <h2>Highscore: {highscore}</h2>
      <button
        className="btn btn-ui"
        onClick={()=>dispatch({ type: "start" })}
      >
        Let's start!
      </button>
    </div>
  );
};

export default StartScreen;
