import { createContext, useReducer, type ReactNode } from "react";

type State = {
    name: string;
}

type Action = 
| { type: "SET_NAME"; payload: string }
| { type: "RESET_NAME" };

const userReducer = (state : State, action : Action) : State => {
    switch(action.type){
        case "SET_NAME":
            return { name : action.payload };
        case "RESET_NAME":
            return { name : "Default User" };
        default:
            throw new Error("Unknown action type");
    }
}

type UserContextType = {
    state : State;
    dispatch : React.Dispatch<Action>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext<UserContextType | null>(null);

export const UserProvider = ({children} : {children : ReactNode}) => {
    const [state, dispatch] = useReducer(userReducer, { name : "Default User" });

    return (
        <UserContext.Provider value={{state, dispatch}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContext;
