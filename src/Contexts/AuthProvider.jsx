import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from '../firebase/firebase.init'

const AuthProvider = ({ children}) => {
    const [user, setUser] = useState(null);

    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const loginUser = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    // signOut code

    const logOutUser = () =>{
        return signOut(auth);
    }

    useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        console.log(currentUser);
            setUser(currentUser)
        });

        return () => unsubscribe();
     }, []);

        const userInfo = {
            user,
           createUser,
           loginUser,
           logOutUser
    }

    return (
       <AuthContext value={userInfo}>
             {children}
       </AuthContext>
    );
};

export default AuthProvider;