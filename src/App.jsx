import React, { useState } from "react";
import PaperImg from "./assets/papper.jpg";
import RockImg from "./assets/rock.jpg";
import ScissorImg from "./assets/scissors.jpg";
const App = () => {
  const [userScore, setuserScore] = useState(0);
  const [comScore, setcomScore] = useState(0);
  const [result, setres] = useState("Play Your Game");
  const [color, setcolor] = useState("bg-blue-500");
  
   // Reset Function
  const resetGame = () => {
    setuserScore(0);
    setcomScore(0);
    setres("Play Your Game");
    setcolor("bg-blue-500");
  };
  function playGame(userchoice) {
    let arr = ["rock", "paper", "scissor"];
    let comChoise = arr[parseInt(Math.random() * 3)];
    console.log("Ok!");
    console.log("User Choice : " + userchoice);
    console.log("Computer Choice : " + comChoise);

    if (userchoice == comChoise) {
      setres("Match is Draw ");
      setcolor("bg-blue-600");
    } else if (
      (userchoice == "rock" && comChoise == "paper") ||
      (userchoice == "paper" && comChoise == "scissor") ||
      (userchoice == "scissor" && comChoise == "rock")
    ) {
      setres("Computer is Winner");
      setcomScore((prv) => prv + 1);
      setcolor("bg-red-500");
    } else {
      setres("You Winner");
      setuserScore((prv) => prv + 1);
      setcolor("bg-green-500");
    }
  }

  return (
    <div className=" h-screen ">
      <div className="bg-red-300 text-center text-4xl p-4 font-bold">
        <h1>Rock Paper Sciscer</h1>
        {/* <img src="#"/> */}
      </div>
      <div className="flex  justify-center items-center mt-10 gap-10">
        {/* images */}
        <img
          onClick={() => playGame("paper")}
          className="w-40 h-40 rounded-full object-cover hover:scale-95 hover:opacity-90 cursor-pointer"
          src={PaperImg}
        />
        <img
          onClick={() => playGame("rock")}
          className="w-40 h-40 rounded-full object-cover hover:scale-95 hover:opacity-90 cursor-pointer"
          src={RockImg}
        />
        <img
          onClick={() => playGame("scissor")}
          className="w-40 h-40 rounded-full object-cover hover:scale-95 hover:opacity-90 cursor-pointer  "
          src={ScissorImg}
        />
      </div>
      <div className="flex justify-center font-bold gap-10 text-2xl mt-10 border-none p-8 mx-80  rounded-2xl bg-gray-300 dynamicColor">
        {/* your */}
        <div className="text-center p-4 flex gap-10 ">
          <p className="p-2">You</p>
          <p className="border-2 px-4 py-2  hover:border-green-400 rounded-full">{userScore}</p>
        </div>
        {/* computer */}
        <div className="text-center  p-4 flex gap-10">
          <p className="p-2">Computer</p>
          <p className="border-2 hover:border-red-500 py-2 px-4 rounded-full">{comScore}</p>
        </div>
        {/* results */}
      </div>

      <div className="flex justify-center mt-6 ">
        <p className={color + " p-2 rounded text-white text-2xl font-bold"}>
          {result}
        </p>
      </div>
       <div className="flex justify-center">
        <button 
        onClick={resetGame}
        className="mt-4 border  px-5 py-1 rounded cursor-pointer"
      >
        Reset
      </button>
       </div>
    </div>
  );
};

export default App;
