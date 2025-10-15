import React, { useState } from 'react';
import userImg from '../../assets/Group.png';
import flagImg from '../../assets/report 1.png';

const PlayerCard = ({player, availableBalance, setAvailableBalance, purchasePlayer, setPurchasePlayer}) => {
   // console.log(player)
    const [isSelected, setisSelected] = useState(true)

    const handlePlayer = () => {
            setisSelected (!isSelected);
            setPurchasePlayer([...purchasePlayer, player]);
    }

    return (
    <div className="card bg-base-100 shadow-sm p-4">
        <figure>
            <img
            src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
            alt="Shoes" />
        </figure>
        <div className="mt-3">
                <div className='flex items-center gap-1'>
                    <img className='w-[15px] h-[15px]' src={userImg} alt="" />
                    <h2 className="card-title">{player.name}</h2>
                </div>

                <div className='flex justify-between gap-2 border-b-1 pb-2 border-gray-400'>
                    <div className='flex items-center gap-2  '>
                            <img className='w-[15px] h-[15px]' src={flagImg} alt="" />
                            <p className="card-title">{player.country} </p>
                    </div>
                    
                    <button className='btn w-[7rem]'>{player.role}</button>                                               
                </div>

                <div className='flex items-center justify-between gap-2 font-bold'>                          
                    <p>Rating :</p>
                    <span>{player.rating}</span>  
                </div>

                <div className='flex items-center justify-between gap-2 color'>                          
                    <p className='font-bold'>{player.battingStyle} </p>
                    <span className="">{player.bowlingStyle} </span>  
                </div>
                                        
                <div className="card-actions mt-3 justify-between items-center">
                <button className="btn" disabled={isSelected === false} onClick={() => {
                    handlePlayer();
                    if ( player.price > availableBalance) {
                        alert('you dont have enough balance')
                    }
                    setAvailableBalance(availableBalance - player.price )
                    
                    }}>  {isSelected === true ? 'Chose Player' : 'Selected'} </button>
                <p className='font-semibold'> ${player.price}</p>
                </div>
        </div>
    </div>
    );
};

export default PlayerCard;