import './App.css'
import Blogs from './component/Bloges/Blogs'
import Manu from './component/Manu/Manu'
import Navbar from './component/Navbar/Navbar'
import { useState } from 'react'

function App() {
  const [favorites, setFavorites] = useState([]);

  const handleAddToFavorites = (item) => {
    setFavorites(prev => [...prev, item]);
  };

  const totalFavoritePrice = favorites.reduce((sum, item) => sum + item.currentBidPrice, 0);

  return (
    <>
      <Navbar />
      <Manu />
      <div className='gap-4'>
        <div className="gallery-container bg-[#f3f0f0] text-black border p-4 rounded shadow">
          <h2 className='text-4xl font-bold '>Active Auctions</h2>
          <p className='text-semebold mt-3'>Discover and bid on extraordinary items</p>
          <div className="active-contener flex text-center m-15 bg-[#ffff] gap-5 rounded-sm">
            <div className="left-container w-[75%]">
              <Blogs handleAddToFavorites={handleAddToFavorites} favorites={favorites} />
            </div>
            <div className="right-container w-[25%] mt-10 p-4 border ">
              <h2 className='text-xl font-semibold '>❤️ Favorite Items</h2>
              {
                favorites.length === 0 ? (
                  <p className='text-gray-500'>No favorites yet.</p>
                ) : (
                  <div>
                    <ul className="list-disc pl-5 text-gray-800">
                      {favorites.map((fav, index) => (
                        <li key={index}>{fav.title} — ${fav.currentBidPrice}</li>
                      ))}
                    </ul>
                    <p className='mt-2 font-bold'>Total Bid Price: ${totalFavoritePrice}</p>
                  </div>
                )
              }
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

