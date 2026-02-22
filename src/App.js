import React, { useState, useEffect } from "react";

const MESSAGES = [
  "I love you MY LOVE❤️",
  "If I had one last breath, it would whisper your name.",
  "You’re the best part of my today and all of my tomorrows.",
  "You mean more to me than I could ever fully put into words.",
  "And I'm not going anywhere; you are stuck with me.",
  "so in every lifetime, in every universe, I’d still run toward you.",
  "Remember I told you my life revolves around you.",
  "I don’t ever want to lose what we have, because what we have is rare, real, and incredibly precious and specially bcz it has YOU.",
  "You’re my favorite person, my favorite notification, my favorite voice, my favorite everything.",
  "Sometimes I catch myself smiling for no reason, and then I realize it’s because I was thinking about you.",
  "You’ve seen parts of me no one else has, and instead of walking away, you’ve stayed and loved me even more.",
  "You have different level of control over me (meow).",
  "I don't really listen to love songs my songs taste are very depressing but every love song makes sense because of you.",
  "When I'm with you, your presence makes me completely happy(most days), I feel understood(debatable).",
  "Your face calms me, your words stays in my head long after we talk(bure wale thoda jyada).",
  "I don't know how but you have this beautiful way of making my world brighter.",
  "When we have fights and we don't talk it is way very depressing.",
  "I don't think you really understand how special you are to me.",
  "Hiee MY FIRST CRUSH 😍",
];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

export default function MovingContainersApp() {
  const BOX_W = 300;
  const BOX_H = 150;
  const MARGIN = 20;

  const [boxes, setBoxes] = useState([]);
  const [hearts, setHearts] = useState([]);

  // initial boxes
  useEffect(() => {
    const width = window.innerWidth;
    const startX = width / 2 - BOX_W / 2;

    const initial = MESSAGES.map((m, i) => ({
      id: i,
      text: m,
      x: startX,
      y: 220 + i * 6,
    }));

    setBoxes(initial);
  }, []);

  // hearts
  useEffect(() => {
    const arr = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: rand(0, window.innerWidth),
      size: rand(14, 28),
      delay: rand(0, 8),
      duration: rand(7, 15),
    }));
    setHearts(arr);
  }, []);

  const moveBox = (id) => {
    const maxX = window.innerWidth - BOX_W - MARGIN;
    const maxY = window.innerHeight - BOX_H - MARGIN;

    setBoxes((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              x: rand(MARGIN, maxX),
              y: rand(MARGIN + 80, maxY),
            }
          : b
      )
    );
  };

  return (
    <div style={styles.app}>
      {/* hearts background layer */}
      <div style={styles.heartsWrap}>
        {hearts.map((h) => (
          <div
            key={h.id}
            style={{
              ...styles.heart,
              left: h.left,
              fontSize: h.size,
              animationDelay: `${h.delay}s`,
              animationDuration: `${h.duration}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <h1 style={styles.header}>
        Little Things I Want To Say 💌 By Your's Meow Meow Mirchi
      </h1>

      {boxes.map((b) => (
        <div
          key={b.id}
          onClick={() => moveBox(b.id)}
          style={{
            ...styles.box,
            left: b.x,
            top: b.y,
          }}
        >
          {b.text}
        </div>
      ))}
    </div>
  );
}

const styles = {
  app: {
    height: "100vh",
    width: "100vw",
    position: "relative",
    overflow: "hidden",
    background: "linear-gradient(180deg,#fff1f2,#ffe4ec,#ffffff)",
    fontFamily: "Arial",
  },

  header: {
    textAlign: "center",
    marginTop: 120,
    marginBottom: 20,
    fontSize: 28,
    fontWeight: 600,
    color: "#e11d48",
    position: "relative",
    zIndex: 2,
  },

  box: {
    position: "absolute",
    zIndex: 2,
    width: 300,
    height: 150,
    background: "#ece5e5",
    color: "black",
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    userSelect: "none",
    transition: "all 500ms ease",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },

  heart: {
    position: "absolute",
    top: "100%",
    animationName: "floatUp",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
    opacity: 0.6,
    pointerEvents: "none",
  },

  heartsWrap: {
    position: "fixed",
    inset: 0,
    overflow: "hidden",
    pointerEvents: "none",
    zIndex: 0,
  },
};

// safe keyframe injection
(function () {
  if (typeof document === "undefined") return;

  const style = document.createElement("style");
  style.innerHTML = `
    @keyframes floatUp {
      0% { transform: translateY(0); opacity:0 }
      10% { opacity:0.7 }
      100% { transform: translateY(-110vh); opacity:0 }
    }
  `;
  document.head.appendChild(style);
})();