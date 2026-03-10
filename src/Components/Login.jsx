import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React from 'react';
import { auth } from './Firebase/Firebase.init';
import { useState } from 'react';

const googleProvider = new GoogleAuthProvider();

const Login = () => {
    const [user, setUser] = useState(null)

    const handleGoogleSignIn = () => {
        // console.log("google button click")
        signInWithPopup(auth, googleProvider).then(result => {
            console.log(result.user
            )
            setUser(result.user)
        })
            .catch(error => {
                console.log(error)
            })
    }

    const handelSignOut = () => {
        signOut(auth).then(() => {
            console.log("sign Out")
            setUser(null)
        })
            .catch(error => {
                console.log(error)
            })
    }

    return (
        <div>
            <h1>log in</h1>
            {/* <button onClick={handleGoogleSignIn}>Sign in With GOOGLE</button>
            <button onClick={handelSignOut}>Sign out</button> */}
            {
                user ? <button onClick={handelSignOut}>Sign out</button> : <button onClick={handleGoogleSignIn}>Sign in With GOOGLE</button>
            }

            {
                user && <div>
                    <img src={user.photoURL} alt="" />
                    <h3>Name : {user.displayName}</h3>
                    <h4>E-mail : {user.email}</h4>
                </div>
            }
        </div>
    );
};

export default Login;