import React from 'react';
import dltImg from '../../assets/Vector.png'

const SelectedCard = ({player, removePlayer}) => {

    const handleRemove = (playerRemove) => {
        removePlayer(playerRemove);
    }

    
    return (
                
        <div className='max-w-[1200px] mx-auto pt-3'>
            <div className='p-4 border-1 border-gray-300 rounded-lg  flex justify-between shadow-sm '>
                <div className='flex items-center gap-4'>
                    <img className='w-[5rem] h-[5rem] rounded-lg' src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp" alt="" />
                    <div>
                        <h3 className='font-bold '>{player.name}</h3>
                        <p className='font-semibold'>{player.battingStyle} </p>
                    </div>
                </div>
                <button onClick={() => {handleRemove(player)}}>
                    <img src={dltImg} alt=""/>
                </button>
            </div>
        </div>
    );
};

export default SelectedCard;
