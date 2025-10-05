import { motion } from "motion/react"
import { useState } from "react";

const cards = ["A", "B", "C", "D", "E"];

function App() {
  const [items, setItems] = useState(cards);

  const handleNext = () => {
    const [first, ...rest] = items;
    setItems([...rest, first]);
  };

  return (
    <div>
      <div className="relative w-64 h-96 mx-auto">
        {items.map((item, index) => {
          const isFront = index === 0;
          return (
            <motion.div
              key={item}
              className="absolute w-full h-full flex items-center justify-center bg-blue-500 text-white text-5xl font-bold rounded-2xl shadow-lg"
              style={{
                zIndex: cards.length - index,
              }}
              animate={{
                // indexが大きくなるほど少し右下にずらす
                x: index * 30, // ← 右方向
                y: index * 25, // ← 下方向
                scale: 1 - index * 0.05,
                opacity: 1 - index * 0.1,
              }}
              transition={{ duration: 0.4 }}
            >
              {item}
              {isFront && (
                <motion.div
                  key={item + "-move"}
                  initial={{ y: 0, scale: 1, zIndex: 10 }}
                  animate={{ y: 150, scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
      <button
        onClick={handleNext}
        className="text-black px-4 py-2 rounded-lg shadow"
      >
        Next
      </button>
    </div>

  );
}

export default App;