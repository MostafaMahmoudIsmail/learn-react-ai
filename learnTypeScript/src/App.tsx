import Navbar from "./context-container/Navbar";
import Profile from "./context-container/profile";
import { UserProvider } from "./context-container/UserContext";




function App() {
  return (
    <UserProvider>
      <div style={{padding :"20px"}}>
        <h1>⚙️ useReducer + useContext Example</h1>
        <Navbar />
        <Profile />
      </div>
    </UserProvider>
  );
}

export default App;
