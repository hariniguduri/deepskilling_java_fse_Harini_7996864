const players = [
  { name: "Virat Kohli", score: 80 },
  { name: "Rohit Sharma", score: 65 },
  { name: "KL Rahul", score: 72 },
  { name: "Suryakumar Yadav", score: 58 },
  { name: "Hardik Pandya", score: 91 },
  { name: "Ravindra Jadeja", score: 69 },
  { name: "MS Dhoni", score: 84 },
  { name: "Jasprit Bumrah", score: 66 },
  { name: "Mohammed Shami", score: 73 },
  { name: "Axar Patel", score: 62 },
  { name: "Kuldeep Yadav", score: 55 },
];

const lowScorePlayers = players.filter((player) => player.score < 70);

function ListofPlayers() {
  return (
    <div className="card">
      <h2>List of Players</h2>
      <ul>
        {players.map((player, index) => (
          <li key={index}>
            {player.name}: {player.score}
          </li>
        ))}
      </ul>

      <h3>Players with score below 70</h3>
      <ul>
        {lowScorePlayers.map((player, index) => (
          <li key={index}>
            {player.name}: {player.score}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListofPlayers;
