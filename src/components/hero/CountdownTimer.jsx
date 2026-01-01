import React, { useState, useEffect } from "react";
import "./hero.css";

const CountdownTimer = () => {
    const [countdown, setCountdown] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    const handleCountdown = () => {
        const countDate = new Date("February 28, 2026 10:00:00").getTime();
        const now = new Date().getTime();
        const diff = countDate - now;

        if (diff < 0) return;

        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;
        const day = hour * 24;

        var textDay = Math.floor(diff / day);
        var textHour = Math.floor((diff % day) / hour);
        var textMinute = Math.floor((diff % hour) / minute);
        var textSecond = Math.floor((diff % minute) / second);

        const pad = (num) => num.toString().padStart(2, "0");

        setCountdown({
            days: pad(textDay),
            hours: pad(textHour),
            minutes: pad(textMinute),
            seconds: pad(textSecond),
        });
    };

    useEffect(() => {
        // Run once immediately
        handleCountdown();
        // Setup interval
        const interval = setInterval(() => handleCountdown(), 1000);
        return () => {
            clearInterval(interval);
        };
    }, []);

    return (
        <div className="countdown-main">
            <div className="countdown anim">
                <div className="day-card anim">
                    <h3 className="day">{countdown.days}</h3>
                    <h3>Days</h3>
                </div>
                <div className="sep">:</div>
                <div className="hour-card anim">
                    <h3 className="hours">{countdown.hours}</h3>
                    <h3>Hours</h3>
                </div>
                <div className="sep">:</div>
                <div className="min-card anim">
                    <h3 className="minutes">{countdown.minutes}</h3>
                    <h3>Minutes</h3>
                </div>
                <div className="sep">:</div>
                <div className="sec-card anim">
                    <h3 className="seconds">{countdown.seconds}</h3>
                    <h3>Seconds</h3>
                </div>
            </div>
        </div>
    );
};

export default React.memo(CountdownTimer);
