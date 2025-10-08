import { useReducer } from "react";

const initialState = { count : 0 };

function reducer(state : typeof initialState, action : { type : string}){
    switch(action.type){
        case "increment":
            return { count : state.count + 1};
        case "decrement":
            return { count : state.count - 1};
        case "reset":
            return initialState;
        default:
            throw new Error("Unknown action type");
    }
}




const CounterReducer = () => {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <>
            <h1>counter</h1>
            <p>Count: {state.count}</p>
            <button onClick={() => {dispatch({type : "increment"})}}>Add One</button>
            <button onClick={() => {dispatch({type : "decrement"})}}>Remove One</button>
            <button onClick={() => {dispatch({type : "reset"})}}>Reset</button>
        </>
    );
}

export default CounterReducer;