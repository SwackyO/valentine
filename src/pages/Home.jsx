import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function safeId() {
    // avoids crashes on browsers without crypto.randomUUID
    try {
        return crypto.randomUUID();
    } catch {
        return String(Date.now()) + "-" + Math.random().toString(16).slice(2);
    }
}

export default function Home() {
    const nav = useNavigate();
    const actionsRef = useRef(null);

    const [noPos, setNoPos] = useState({ x: 220, y: 120 });
    const [noScale, setNoScale] = useState(1);
    const [yesScale, setYesScale] = useState(1);

    // Personalize 💌
    const herName = "My Love";
    const yourName = "HANNANANBRUH";
    const memoryLine =
        "I made this because you make everything feel softer and brighter.";

    const cuteLines = useMemo(
        () => [
            "This button is shy 🙈",
            "Okay but like… are you sure? 🥺",
            "Plot twist: you’re my favorite person 💘",
            "If you click ‘No’, the button panics 😂",
            "I’m literally blushing 🌸",
        ],
        []
    );

    const [tease, setTease] = useState(cuteLines[0]);
    const [sparkles, setSparkles] = useState([]);

    useEffect(() => {
        const t = setInterval(() => {
            setTease(cuteLines[randomBetween(0, cuteLines.length - 1)]);
        }, 2200);
        return () => clearInterval(t);
    }, [cuteLines]);

    useEffect(() => {
        const t = setInterval(() => {
            setSparkles((prev) => {
                const id = safeId();
                const left = randomBetween(5, 95);
                const size = randomBetween(14, 22);
                const duration = randomBetween(3200, 5200);
                const emoji = Math.random() > 0.5 ? "💗" : "✨";
                return [...prev, { id, left, size, duration, emoji }].slice(-18);
            });
        }, 450);
        return () => clearInterval(t);
    }, []);

    function moveNoButton() {
        const el = actionsRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();

        const btnW = 120;
        const btnH = 48;
        const padding = 12;

        const x = randomBetween(
            padding,
            Math.max(padding, rect.width - btnW - padding)
        );
        const y = randomBetween(
            padding,
            Math.max(padding, rect.height - btnH - padding)
        );

        setNoPos({ x, y });
        setNoScale((s) => Math.max(0.55, s - 0.08));
        setYesScale((s) => Math.min(1.35, s + 0.06));
    }

    return (
        <div className="page">
            <div className="bgGlow" />

            <div className="container card">
                <div className="topRow">
                    <div className="badge">💌 Valentine.exe</div>
                    <div className="mini">{new Date().toLocaleDateString()}</div>
                </div>

                <h1 className="title">
                    Hey <span className="accent">{herName}</span>…
                </h1>

                <p className="subtitle">{memoryLine}</p>

                <div className="question">
                    <div className="bigQ">Will you be my Valentine?</div>
                    <div className="tease">{tease}</div>
                </div>

                <div className="actions" ref={actionsRef}>
                    <div className="actionsRow">
                        <button
                            className="btn yes"
                            style={{ transform: `scale(${yesScale})` }}
                            onClick={() => nav("/surprise")}
                        >
                            Yes 💖
                        </button>

                        <div className="hintText">be honest 😌</div>
                    </div>

                    <button
                        className="btn no"
                        style={{
                            left: `${noPos.x}px`,
                            top: `${noPos.y}px`,
                            transform: `scale(${noScale})`,
                        }}
                        onMouseEnter={moveNoButton}
                        onMouseDown={moveNoButton}
                        onTouchStart={moveNoButton}
                    >
                        No 🙃
                    </button>
                </div>

                <div className="footerNote">{yourName}</div>

                {sparkles.map((s) => (
                    <span
                        key={s.id}
                        className="floaty"
                        style={{
                            left: `${s.left}%`,
                            fontSize: `${s.size}px`,
                            animationDuration: `${s.duration}ms`,
                        }}
                    >
            {s.emoji}
          </span>
                ))}
            </div>
        </div>
    );
}