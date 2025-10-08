import { useEffect, useRef, useState } from "react";

const UserInteractionTimer = () => {

    const TimerRef = useRef< number | null>(null);
    const [duration, setDuration] = useState<number | null>(null);

    useEffect(() => {
        TimerRef.current = Date.now();
    }, []);

    const handleInput = () => {
        if (TimerRef.current !== null && duration === null) {
            const endTime = Date.now();
            const interactionDuration = (endTime - TimerRef.current) / 1000; // بالثواني    
            setDuration(interactionDuration);
        }
    }



    return (
        <>
        <h1>وقت تفاعل المستخدم : </h1>
        <input 
        type="text"
            placeholder="اكتب هنا ..."
            style={{ padding: "10px", fontSize: "16px" }}
        onInput={handleInput}
         />
         {duration !== null && <p>المدة: {duration} ثانية</p>}
        </>
    );
}

export default UserInteractionTimer;