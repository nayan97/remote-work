import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { auth } from '../firebase/firebase.init'

const AuthProvider = ({ children}) => {
    const [user, setUser] = useState(null);
    const [userLoding, setUserLoding] = useState(true);
    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const loginUser = (email, password) => {
        setUserLoding(true);
        return signInWithEmailAndPassword(auth, email, password)
    }

    const updateUserProfile = (displayName, photoURL) =>{
        return updateProfile (auth.currentUser, {displayName, photoURL})
    }
    // signOut code

    const logOutUser = () =>{
        setUserLoding(true);
        return signOut(auth);
    }

    useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        // console.log(currentUser);
        setUserLoding(false);
            setUser(currentUser)
        });

        return () => unsubscribe();
     }, []);

        const userInfo = {
           user,
           updateUserProfile,
           userLoding,
           setUserLoding,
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