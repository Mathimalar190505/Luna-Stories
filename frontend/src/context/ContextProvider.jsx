import React,{createContext,useState,useContext,useEffect} from 'react'

const authContext = createContext();

function ContextProvider({children}) {
    const [user,setUser] = useState(null)
    const [loading,setLoading] = useState(true);

    useEffect(()=>{
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if(token && savedUser){
        setUser(JSON.parse(savedUser))
    }
    setLoading(false);
  },[]);

  const logout = ()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }
   
    
  return (
        //It lets any component know who is logged in
        <authContext.Provider value={{user,setUser,logout,loading}}> 
           {children}
        </authContext.Provider>
     
    
  )
}
export const useAuth = ()=> useContext(authContext); // custom hook

export default ContextProvider


