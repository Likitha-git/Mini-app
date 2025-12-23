import React from "react";
import { useState, useEffect } from "react";

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => { 
        let intervalId;
        
        if (isActive) {
        intervalId = setInterval(() => {
             console.log("Interval running.");
            setSeconds(prevSeconds => prevSeconds + 1);
        }, 1000);
    }
    return () => {
        console.log("Cleaning up interval");
        clearInterval(intervalId);
    }
    },[isActive]);
    return(
        <div>
            <h2>Timer: {seconds} seconds</h2>
            <button onClick={() => setIsActive(true)}>Start</button>
            <button onClick={() => setIsActive(false)}>Stop</button>
            <button onClick={() => setSeconds(0)}>Reset</button>
        </div>
    );
}
export default Timer;