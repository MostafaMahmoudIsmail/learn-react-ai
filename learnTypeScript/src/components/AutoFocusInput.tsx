import { useEffect, useRef } from "react";


const AutoFocusInput = () => {
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleFocus = () => {
        inputRef.current?.focus();
    }
    
    return (
        <>
            <h1>Auto focus</h1>
            <input type="text"
             ref={inputRef}
             />
             <button onClick={handleFocus}>Focus Now</button>
        </>
    );
}

export default AutoFocusInput
