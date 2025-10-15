import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';


const AvailablePlayers = ({playerPromise, availableBalance, setAvailableBalance, purchasePlayer, setPurchasePlayer }) => {
    const allPlayers = use(playerPromise);
    //console.log(allPlayers)
    return (
    
        <div className='max-w-[1200px] mx-auto grid md:grid-cols-3 gap-5 mt-3 '>
            {
                allPlayers.map( player => 
                <PlayerCard
                     availableBalance={availableBalance}
                     setAvailableBalance={setAvailableBalance}
                     player={player}
                     purchasePlayer={purchasePlayer}
                     setPurchasePlayer={setPurchasePlayer}>                    
                </PlayerCard>
                             )               
            }                   
        </div>

           
    );
};

export default AvailablePlayers;