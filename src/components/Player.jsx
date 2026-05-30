import React from "react";

const Player = ({
name,
team,
nationality,
jerseyNumber,
age,
image
}) => {
return (
    <div
    className="bg-gray-300 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
      style={{ width: "300px" }} // inline styling
    >
    <img src={image} alt={name} className="w-full h-48 object-cover" />

    <div className="p-4 text-center">
        <h2 className="text-xl font-bold text-gray-800">{name}</h2>
        <p className="text-sm text-gray-500">{team}</p>

        <div className="mt-3 text-sm text-gray-600">
        <p>🌍 {nationality}</p>
        <p>👕 #{jerseyNumber}</p>
        <p>🎂 {age} years</p>
        </div>
    </div>
    </div>
);
};

// Default Props
Player.defaultProps = {
name: "Unknown Player",
team: "Unknown Team",
nationality: "Unknown",
jerseyNumber: 0,
age: 0,
image: "https://via.placeholder.com/300"
};

export default Player;