
import './App.css'
import AvailablePlayers from './Components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './Components/SelectedPlayers/SelectedPlayers'
import Navbar from './Components/Navbar/Navbar'
import { Suspense, useState } from 'react'

// ==-==  fetching data from api to display on webpage ==-== //
const fetchPlayers = async () => {
  const res = await fetch ('/Players.json');
  return res.json();
}

const playerPromise = fetchPlayers();

function App() {
 
  const [toggle, setToggle] = useState(true);
  const [availableBalance , setAvailableBalance] = useState(6000000000);
  const [purchasePlayer, setPurchasePlayer] = useState([]);
  //console.log(purchasePlayer)

  const removePlayer = (removePly) => {
      const filteredData = purchasePlayer.filter(ply => ply.name !== removePly.name);
      setPurchasePlayer(filteredData);
      setAvailableBalance( availableBalance + removePly.price);
  }

  return (
    <>  
        <Navbar availableBalance={availableBalance}></Navbar>

        <div className='max-w-[1200px] mx-auto flex justify-between items-center'>
            <h3 className='text-2xl font-semibold '>{toggle === true ? 'Available Players' : `Selected Players : ${purchasePlayer.length}/6`}</h3>
            <div className='font-bold flex items-center justify-end mb-2.5'>
                <button
                    onClick={() => setToggle(true)}
                    className={`btn ${toggle === true && 'bg-[#E7FE29]'} rounded-l-2xl py-3 border-r-0`}> Available
                </button>

                <button
                  onClick={() => setToggle(false)} 
                  className={`btn py-3 rounded-r-2xl border-l-0 ${toggle === false &&'bg-[#E7FE29]'}`}> 
                  {`selected : (${purchasePlayer.length})`}
                </button>           
            </div>
        </div>

        {
          toggle === true ?   
          <Suspense fallback={<span className="loading loading-spinner loading-xl  "></span>}>
              <AvailablePlayers playerPromise={playerPromise} availableBalance={availableBalance} setAvailableBalance ={setAvailableBalance} purchasePlayer={purchasePlayer} setPurchasePlayer={setPurchasePlayer} ></AvailablePlayers>
        </Suspense> : 
         <SelectedPlayers purchasePlayer={purchasePlayer} removePlayer={removePlayer} ></SelectedPlayers>

        }
    </>
  )
}

export default App
