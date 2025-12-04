import { useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [showPopup, setShowPopup] = useState(false)

    const data = {
        user,
        setUser,
        showPopup,
        setShowPopup,
    };

    return (
        <UserContext.Provider value ={data}>
            {children}
        </UserContext.Provider>
    );
}

export default UserContextProvider