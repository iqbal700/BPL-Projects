import React from 'react';
import navImg from '../../assets/logo.png'
import curencyImg from '../../assets/Currency.png'

const Navbar = ({availableBalance}) => {
    return (

        <div class="navbar max-w-[1200px] mx-auto ">
                <div class="flex-1">
                <a class="text-xl">
                    <img className='w-[69px] h-[60px] ' src={navImg} alt="" />
                </a>
                </div>
                <div>
                <button className='flex' >
                    <span className='mr-1.5'>{availableBalance} </span>
                    <img src={curencyImg} alt="logo"/>
                </button>
                </div>
        </div>
    
    );
};

export default Navbar;