import React, { useState } from 'react'
import Input from '../components/Input'
import Button from '../components/Button';
import { useEffect } from 'react';

import { useNavigate } from 'react-router-dom';

function Register({ currentUser }) {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    useEffect(() => {
        if(currentUser) {
            navigate('/prouducts');
        }
    }, [currentUser, navigate]);
    
    const createAccount = (e) => {
        e.preventDefault();
        fetch(`http://localhost:3001/users?email=${email}`)
            .then((response)=> {
                if(!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();

            })
            .then((users)=>{
                const newUser = {
                    name: name,
                    email: email,
                    password: password
                };
                return fetch('http://localhost:3001/users', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newUser)
                })
                .then((response) => {
                    return response.json();
                })
                .then((data) => {
                    navigate('/login');
                })
            }).catch((error) => {
                console.error('Error:', error);
            });
        }
  return (
    <main className='flex flex-1 items-center justify-center py-4 px-16'>
        <form className='w-full max-w-md rounded-lg border border-slate-200 bg-white p-8'
        onSubmit={createAccount}>
         
            <h1 className='text-2xl font-bold text-slate-900'>Create an Account</h1>
            <p>Register to access exclusive features</p>
            <div className='mt-6 flex flex-col gap-4'>
                <Input id="name" label="Full name" placeholder="John Doe" type="text" value={name} onChange={(event) => setName(event.target.value)}/>
                <Input id="email" label="Email address" placeholder="john@example.com" type="email" value={email} onChange={(event) => setEmail(event.target.value)}/>   
                <Input id="password" label="Password" placeholder="••••••••" type="password" value={password} onChange={(event) => setPassword(event.target.value)}/>   
                <Input id="confirm-password" label="Confirm Password" placeholder="••••••••" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)}/>
                 <Button type="submit">Create Account</Button>
            </div>
        </form>

    </main>
  )
}

export default Register

