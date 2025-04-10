import './App.css';
import Blogs from './component/Bloges/Blogs';
import Footer from './component/Footer/Footer';
import Manu from './component/Manu/Manu';
import Navbar from './component/Navbar/Navbar';
import { useState } from 'react';

function App() {
  const [favorites, setFavorites] = useState([]);

  const handleAddToFavorites = (item) => {
    setFavorites((prev) => [...prev, item]);
  };

  const totalFavoritePrice = favorites.reduce((sum, item) => sum + item.currentBidPrice, 0);

  return (
    <>
      <Navbar />
      <Manu />
      

      <div className="bg-[#f3f6fb] min-h-screen py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0E2954]">Active Auctions</h2>
          <p className="text-gray-600 text-2xl mt-2">Discover and bid on extraordinary items</p>

          <div className="flex flex-col md:flex-row gap-6 mt-6">
            
            <div className=" w-[75%] bg-white rounded-lg shadow-md p-4">
             
              <div className="grid grid-cols-4 font-semibold border-b pb-2 mb-3 text-[#000000]">
                <div className='w-[46%]'>Items</div>
                <div className='w-[18%]'>Current Bid</div>
                <div className='w-[18%]'>Time Left</div>
                <div className="text-center className='w-[18%]'">Bid Now</div>
              </div>

              <Blogs handleAddToFavorites={handleAddToFavorites} favorites={favorites} />
            </div>

           
            <div className="md:w-1/4 w-[25%] bg-white rounded-lg shadow-md p-4 space-y-5 h-fit mt-10">
              <h2 className="text-xl  font-semibold flex items-center gap-2 text-[#1f2c4d] mb-2">
                ❤️ Favorite Items
              </h2>

              {favorites.length === 0 ? (
                <>
                  <p className="text-gray-600 font-medium">No favorites yet</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Click the heart icon on any item to add it to your favorites
                  </p>
                </>
              ) : (
                <>
                  <ul className="text-sm text-gray-800 list-disc pl-5 space-y-1">
                    {favorites.map((fav, index) => (
                      <li key={index}>
                        {fav.title} — ${fav.currentBidPrice}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-bold text-gray-800">
                    Total bids Amount: <span className="text-black font-Bold">${totalFavoritePrice}</span>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer></Footer>
    </>
  );
}

export default App;


