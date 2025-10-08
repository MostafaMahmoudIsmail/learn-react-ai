import { useContext, useState } from "react";
import UserContext from "./UserContext";


const Profile = () => {
    const userContext = useContext(UserContext);
    const [name, setName] = useState("");
    if (!userContext) {
        return null; // أو يمكنك إظهار رسالة خطأ أو مكون بديل
    }
    const { state, dispatch } = userContext;

    return (
        <div style={{ marginTop: "20px" }}>
            <h2>الملف الشخصي</h2>
            <p>الاسم الحالي: {state.name}</p>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسمًا جديدًا"
                style={{ padding: "10px", fontSize: "16px", marginRight: "10px" }}
            />
            <button
                onClick={() => dispatch({ type: "SET_NAME", payload: name })}
                style={{ padding: "10px 20px", fontSize: "16px", marginRight: "10px" }}
            >
                تعيين الاسم
            </button>
            <button
                onClick={() => dispatch({ type: "RESET_NAME" })}
                style={{ padding: "10px 20px", fontSize: "16px" }}
            >
                إعادة تعيين الاسم
            </button>
        </div>

    );

}

export default Profile;