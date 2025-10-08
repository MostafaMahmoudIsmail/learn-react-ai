import { useContext } from "react";
import UserContext from "./UserContext";

const Navbar = () => {
  const userContext = useContext(UserContext);

  if (!userContext) {
    return null; // أو يمكنك إظهار رسالة خطأ أو مكون بديل
  }

  const { state } = userContext;


  return (
    <nav style={{ backgroundColor: "#eee", padding: "10px" }}>
      <h3>مرحبًا يا {state.name} 👋</h3>
    </nav>
  );
};

export default Navbar;