import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';

const SelectedPlayers = ({purchasePlayer, removePlayer}) => {
    console.log(purchasePlayer)
    
    return (
      purchasePlayer.map(player =>
         <SelectedCard
           purchasePlayer={purchasePlayer}
           player={player}
           removePlayer={removePlayer}>
                                  
        </SelectedCard> )
    );
};

export default SelectedPlayers;