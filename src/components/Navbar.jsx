import React from 'react';
import { NavLink } from 'react-router';
import user from "../assets/user.png"

const Navbar = () => {
    return (
        <div className='flex justify-between items-center'>
            <div className=''></div>
            <div className='nav flex gap-5 text-accent'></div>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/carer">Career</NavLink>
            <div className="btn-primary flex gap-3"></div>
            <img src={user} alt=""/>
            <button className='btn btn-primary px-10'>Login</button>
        </div>
    );
};

export default Navbar;