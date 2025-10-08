import { useEffect, useState } from "react";

const EffectExample = () => {

    const [count, setCount] = useState(0);

    useEffect(() => {
            console.log("🏁 أول مرة فقط");
    }, []);

    useEffect(() => {
    console.log("✨ حصل إعادة رسم");
    });

    useEffect(() => {   
        console.log("🔢 تغير العدّاد")
        }, [count])
    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>count now is {count}</h1>
            <button onClick={() => {setCount(count + 1)}}></button>
        </div>

        
    );

}

export default EffectExample;
