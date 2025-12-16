import React, { useEffect, useState } from 'react';
import { createContext } from 'react';
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import app from "../Firebase/firebase.config"

export const AuthContext = createContext()

const AuthProvider = ({children}) => {

    const auth = getAuth(app);
    const [user, setUser] = useState(null)
    console.log(user)

    const createUser = (email, password)=>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    useEffect(()=>{
        const unsubscribed = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
        })
        return ()=>{
            unsubscribed()
        }
    },[])

    const logIn = (email, password)=>{
       return signInWithEmailAndPassword(auth, email, password)
    }

    const logOut = ()=>{
        return signOut(auth);
    }


    const authData = {
        user,
        setUser,
        createUser,
        logOut,
        logIn,
    };



    return <AuthContext value={authData}> {children} </AuthContext>
};

export default AuthProvider;