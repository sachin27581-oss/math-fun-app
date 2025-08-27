"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MathGame() {
  const [num1, setNum1] = useState(() => Math.floor(Math.random() * 10));
  const [num2, setNum2] = useState(() => Math.floor(Math.random() * 10));
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState("addition");
  const [level, setLevel] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);

  const shapes = ["⬜ Square", "🔵 Circle", "🔺 Triangle", "⭐ Star", "⬛ Rectangle"];
  const colors = ["🔴 Red", "🟢 Green", "🔵 Blue", "🟡 Yellow", "🟣 Purple"];
  const [shapeAnswer, setShapeAnswer] = useState("");
  const [colorAnswer, setColorAnswer] = useState("");

  const correctSound = typeof Audio !== "undefined" ? new Audio("https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg") : null;
  const wrongSound = typeof Audio !== "undefined" ? new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg") : null;
  const levelUpSound = typeof Audio !== "undefined" ? new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg") : null;

  function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

  function generateQuestion() {
    const max = 10 * level;
    setNum1(Math.floor(Math.random() * max));
    setNum2(Math.floor(Math.random() * max));
    setMessage("");
    setShowCelebration(false);
    if (mode === "shapes") setShapeAnswer(shapes[Math.floor(Math.random() * shapes.length)]);
    if (mode === "colors") setColorAnswer(colors[Math.floor(Math.random() * colors.length)]);
  }

  function correctAnswer() {
    if (mode === "addition") return num1 + num2;
    if (mode === "subtraction") return num1 - num2;
    if (mode === "comparison") return num1 > num2 ? ">" : num1 < num2 ? "<" : "=";
    if (mode === "shapes") return shapeAnswer;
    if (mode === "colors") return colorAnswer;
    return null;
  }

  function options() {
    if (mode === "comparison") return [">", "<", "="];
    if (mode === "shapes") return shuffle(shapes);
    if (mode === "colors") return shuffle(colors);
    const ans = correctAnswer();
    return shuffle([ans, ans + 1, ans - 1, ans + 2]);
  }

  function checkAnswer(answer) {
    if (answer === correctAnswer()) {
      const newScore = score + 1;
      setScore(newScore);
      setMessage("✅ Great job!");
      correctSound?.play();
      if (newScore % 5 === 0) {
        setLevel(level + 1);
        setMessage(`🎉 Level Up! Welcome to Level ${level + 1}`);
        setShowCelebration(true);
        levelUpSound?.play();
      }
    } else {
      setMessage("❌ Oops! Try again.");
      wrongSound?.play();
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-300 to-purple-300 p-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full text-center">
        <img 
          src="/Chanakya.jpg" 
          alt="Chanakya" 
          className="w-56 h-56 rounded-full mx-auto mb-6" 
        />
        <h1 className="text-4xl font-bold mb-6">Math & Shapes Fun 🎉</h1>

        <div className="flex flex-wrap gap-4 mb-6 justify-center">
          <button onClick={() => { setMode("addition"); generateQuestion(); }} className="bg-blue-500 text-white px-6 py-4 rounded-xl text-2xl">➕ Add</button>
          <button onClick={() => { setMode("subtraction"); generateQuestion(); }} className="bg-blue-500 text-white px-6 py-4 rounded-xl text-2xl">➖ Subtract</button>
          <button onClick={() => { setMode("comparison"); generateQuestion(); }} className="bg-blue-500 text-white px-6 py-4 rounded-xl text-2xl">🔼 Compare</button>
          <button onClick={() => { setMode("shapes"); generateQuestion(); }} className="bg-blue-500 text-white px-6 py-4 rounded-xl text-2xl">🔷 Shapes</button>
          <button onClick={() => { setMode("colors"); generateQuestion(); }} className="bg-blue-500 text-white px-6 py-4 rounded-xl text-2xl">🎨 Colors</button>
        </div>

        {mode === "addition" && <p className="text-3xl mb-6">What is {num1} + {num2}?</p>}
        {mode === "subtraction" && <p className="text-3xl mb-6">What is {num1} - {num2}?</p>}
        {mode === "comparison" && <p className="text-3xl mb-6">Which symbol makes this true? {num1} __ {num2}</p>}
        {mode === "shapes" && <p className="text-3xl mb-6">Find this shape: {shapeAnswer}</p>}
        {mode === "colors" && <p className="text-3xl mb-6">Find this color: {colorAnswer}</p>}

        <div className="grid grid-cols-2 gap-6 mb-6">
          {options().map((opt, i) => (
            <button key={i} onClick={() => checkAnswer(opt)} className="bg-green-500 text-white p-6 rounded-xl text-2xl">{opt}</button>
          ))}
        </div>

        <p className="text-2xl mb-2">{message}</p>
        <p className="text-xl">Score: {score}</p>
        <p className="text-xl mb-4">Level: {level}</p>
        <button onClick={generateQuestion} className="bg-purple-500 text-white px-6 py-4 rounded-xl text-2xl mt-4">Next ➡️</button>
      </div>

      <AnimatePresence>
        {showCelebration && (
          <motion.div className="fixed inset-0 flex items-center justify-center bg-black/40 z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div className="text-6xl text-yellow-300 font-bold"
              initial={{ scale: 0 }}
              animate={{ scale: 1.2 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              🎆⭐ LEVEL UP! ⭐🎆
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
