const T20players = ["Virat Kohli", "Rohit Sharma", "Jasprit Bumrah"];
const RanjiTrophyPlayers = ["Shubman Gill", "Rishabh Pant", "Axar Patel"];

const mergedPlayers = [...T20players, ...RanjiTrophyPlayers];

function IndianPlayers() {
  const [oddPlayer, evenPlayer] = ["Virat Kohli", "Rohit Sharma"];

  return (
    <div className="card">
      <h2>Indian Players</h2>
      <p>Odd Team Player: {oddPlayer}</p>
      <p>Even Team Player: {evenPlayer}</p>

      <h3>Merged Players</h3>
      <ul>
        {mergedPlayers.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>
    </div>
  );
}

export default IndianPlayers;
