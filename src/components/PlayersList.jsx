import React from "react";
import Player from "./Player";
import players from "../data/players";

const PlayersList = () => {
return (
    <div className="flex flex-wrap justify-center gap-6 p-6 bg-green-500 min-h-screen">
    {players.map((player, index) => (
        <Player key={index} {...player} />
    ))}
    </div>
);
};

export default PlayersList;