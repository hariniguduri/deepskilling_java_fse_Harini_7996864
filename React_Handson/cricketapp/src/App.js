import IndianPlayers from "./Components/IndianPlayers";
import ListofPlayers from "./Components/ListofPlayers";
import "./Stylesheets/mystyle.css";

function App() {
  const flag = true;

  return (
    <div className="app-container">
      {flag ? <ListofPlayers /> : <IndianPlayers />}
    </div>
  );
}

export default App;
