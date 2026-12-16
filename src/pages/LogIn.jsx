import React, {useState} from 'react'
import Input from '../components/Input'
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function LogIn({ currentUser, onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    useEffect(() => {
        if(currentUser) {
            navigate('/prouducts');
        }
    }, [currentUser, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const normalizeEmail=email.trim().toLowerCase();
        fetch(`http://localhost:3001/users?email=${normalizeEmail}`)
        .then((response) => {
            return response.json();
        })
        .then((users) => {
            const user = users.find((user)=> user.password === password
         )
         const loggedInUser = {
            id: user.id,
            email: user.email,
            password: user.password
         }
        onLogin(loggedInUser);
        navigate('/');
       })
    }
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16">
        <form className='w-full max-w-md rounded-lg border border-slate-200 bg-white p-8' onSubmit={handleSubmit}>
            <h1 className="text-2xl font-bold">Welcome Back</h1>
            <p className="mt-2 text-sm ">Log in to your account</p>
            <div className="mt-6 flex flex-col gap-4">
               <Input id="email"
                label="Email address"
                type="email"
                placeholder="enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                />
                <Input id="password"
                label="Password"
                type="password"
                placeholder="enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                />
                <Button type="submit">Log In </Button>
            </div>
        </form>
    </main>
  )
}

export default LogIn