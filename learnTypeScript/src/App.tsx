import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './learnRouter/Home';
import Profile from "./context-container/profile";
import About from "./learnRouter/About";

function App() {

  return (
    <Router>
      <div style={{padding: "20px"}}>
        <h1>🧭 React Router Example</h1>
        <nav>
          <Link to = "/" style={{marginRight: "10px"}}>Home </Link>
          <Link to = "/about" style={{marginRight: "10px"}}>About </Link>
          <Link to = "/profile" style={{marginRight: "10px"}}>Profile </Link>
        </nav>


        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  );

}

export default App;
