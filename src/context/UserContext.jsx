import { createContext , useState } from "react";
const UserContext = createContext();
export function UserProvider({children}){
    const [user] = useState({
        name: "Samiksha",
        email: "samiksha@gmail.com"
    });

    return(
        <UserContext.Provider value={{user}}>
            {children}
        </UserContext.Provider>
    );
}

export default UserContext;