import './App.css';
import Blogs from './component/Bloges/Blogs';
import Footer from './component/Footer/Footer';
import Manu from './component/Manu/Manu';
import Navbar from './component/Navbar/Navbar';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState } from 'react';

function App() {
  const [favorites, setFavorites] = useState([]);

  const handleAddToFavorites = (item) => {
    const isAlreadyAdded = favorites.find(fav => fav.id === item.id);
    if (!isAlreadyAdded) {
      setFavorites([...favorites, item]);
    }
  };

  const handleRemoveFromFavorites = (id) => {
    const updatedFavorites = favorites.filter(item => item.id !== id);
    setFavorites(updatedFavorites);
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
            <div className="w-[75%] bg-white rounded-lg shadow-md p-4">
              <div className="grid grid-cols-4 font-semibold border-b pb-2 mb-3 text-[#000000]">
                <div >Items</div>
                <div >Current Bid</div>
                <div >Time Left</div>
                <div >Bid Now</div>
              </div>

              <Blogs handleAddToFavorites={handleAddToFavorites} favorites={favorites} />
            </div>

            <div className="md:w-1/4 w-[25%] bg-white rounded-lg shadow-md p-4 space-y-5 mt-10">
              <h2 className="text-xl font-semibold flex items-center gap-2 text-[#1f2c4d] mb-2">
                ❤️ Favorite Items
              </h2>

              {favorites.length === 0 ? (
                <>
                  <p className="text-gray-600 font-medium p-4">No favorites yet</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Click the heart icon on any item to add it to your favorites
                  </p>
                </>
              ) : (
                <>
                  <ul className="space-y-4">
                    {favorites.map((fav) => (
                      <li key={fav.id} className="flex gap-3 items-center border-b pb-2">
                        <img src={fav.image} alt={fav.title} className="w-12 h-12 rounded object-cover" />
                        <div className="flex-1">
                          <p className="text-black font-semibold">{fav.title}</p>
                          <p className="text-black font-semibold">{fav.currentBidPrice}</p>
                          <p className="text-sm text-gray-500">Bids Count: {fav.bidsCount}</p>
                        </div>
                        <button
                          onClick={() => handleRemoveFromFavorites(fav.id)}
                          className="text-red-500 font-bold text-lg hover:text-red-700"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 font-bold text-gray-800">
                    Total bids Amount: <span className="text-black">${totalFavoritePrice}</span>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <ToastContainer />
      <Footer />
    </>
  );
}

export default App;