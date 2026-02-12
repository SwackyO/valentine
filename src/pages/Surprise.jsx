import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";

export default function Surprise() {
    const [opened, setOpened] = useState(false);

    // Personalize these 🎁
    const title = "You said YES!!! I WAS SO BUSY WITH WORK BRUH I TRIED MAKING THIS IN A HURRY BUT I HOPE YOU LIKE IT 🥹";
    const note =
        "I’m so lucky. I made this little corner of the internet just for you. Your smile is my favorite thing.";
    const surpriseText =
        "SURPRISE: HOPE YOUR DAY IS AS LOVELY AS YOU ARE! 🌹🌸🌷🌼🌺🥰";
    const secretMessage =
        "P.S. If you’re reading this… you’re officially my forever Valentine.";

    useEffect(() => {
        // welcome confetti
        confetti({
            particleCount: 120,
            spread: 90,
            origin: { y: 0.65 },
        });
    }, []);

    function popMore() {
        confetti({ particleCount: 90, spread: 80, origin: { y: 0.65 } });
    }

    function openGift() {
        setOpened(true);
        popMore();
        setTimeout(popMore, 450);
    }

    return (
        <div className="page">
            <div className="bgGlow" />
            <div className="container card">
                <div className="topRow">
                    <div className="badge">🎀 Surprise unlocked</div>
                    <Link to="/" className="mini linkish">
                        ← back
                    </Link>
                </div>

                <h1 className="title">{title}</h1>
                <p className="subtitle">{note}</p>

                <div className="giftWrap">
                    <button className="giftBtn" onClick={openGift}>
                        {!opened ? "Open your gift 🎁" : "Aww 💘 (click for more confetti)"}
                    </button>

                    <div className={`giftCard ${opened ? "open" : ""}`}>
                        <div className="giftHeader">✨ Your Surprise ✨</div>
                        <div className="giftBody">
                            <div className="surpriseText">{surpriseText}</div>
                            <div className="secret">{secretMessage}</div>

                            <div className="miniHints">
                                <div>Idea: screenshot this and send it to me 😌</div>
                                <div>:></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <button className="btn yes" onClick={popMore}>
                        More confetti 🎊
                    </button>
                    <a
                        className="btn ghost"
                        href="https://open.spotify.com/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Add a song 🎶
                    </a>
                </div>

                <div className="footerNote">Made with love + a little chaos 💗</div>
            </div>
        </div>
    );
}