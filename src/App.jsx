import React from "react";
import PlayersList from "./components/PlayersList";

const App = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mt-6">
        ⚽ FIFA Player Cards
      </h1>
      <PlayersList />
    </div>
  );
};

export default App;