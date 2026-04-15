// import NextButton from "./NextButton";

function FinishScreen({ points, maxPossiblePoints, highscore, dispatch }) {
  const perc = points / maxPossiblePoints * 100
  let emoji;
  let colorScore;

  if (points >= 220 && points <= maxPossiblePoints) {
    emoji = '🏆'
    colorScore = 'green'
  }
  if (points < 220 && points >= 200) {
    emoji = '🥈'
    colorScore = 'lime'
  }
  if (points < 200 && points >= 150) {
    emoji = '🥉'
    colorScore = 'gold'
  }
  if (points < 150 && points >= 50) {
    emoji = '🤨'
    colorScore = 'orangered'
  }
  if (points < 50) {
    emoji = '🤦🏼'
    colorScore = 'red'
  }
  
  return (
    <>
      <p className="result">
        You got {points} points out of {maxPossiblePoints} ({Math.ceil(perc)}%) {emoji}
      </p>
      <p className="highscore">High score: <span style={{ color: colorScore }}>{highscore}</span></p>
      <button className="btn btn-ui" onClick={() => dispatch({type: 'restart'})}>Restart</button>
    </>
  )
}

export default FinishScreen
