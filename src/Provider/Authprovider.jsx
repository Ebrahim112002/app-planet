import React, { createContext, useEffect, useState } from 'react';
import app from '../Firebase/Firebase.config';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
export const AuthContext = createContext();
const auth = getAuth(app);

const Authprovider = ({children}) => {

    const [user,setUser] = useState(null);
const [loading,setLoading] = useState(true);
    console.log(loading,user);

    useEffect(()=>{
        const unSubscribe = onAuthStateChanged(auth,currentUser=>{
            setUser(currentUser)
            setLoading(false)
        })
        return ()=>{
           unSubscribe();
        }
    },[])

    const logOut = ()=>{
       return signOut(auth);
    }

    const signIn = (email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }
 const createUser =(email,password) =>{
    setLoading(true)
    return createUserWithEmailAndPassword(auth,email,password)
 }

    const authData = {
        user,
        setUser,
        createUser,
        signIn,
        logOut,
        loading,
        setLoading,
    };




    return <AuthContext value={authData}>{children}</AuthContext>
};

export default Authprovider;