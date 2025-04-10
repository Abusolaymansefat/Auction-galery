import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";

const Blog = ({ item, handleAddToFavorites, favorites }) => {
  const isAlreadyFav = favorites.some(fav => fav.id === item.id);

  const handleClick = () => {
    handleAddToFavorites(item);

    toast.success(
      <div className="flex items-center gap-4">
        <div>
          <p className="font-semibold">{item.title}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex border p-4 rounded shadow mt-5 mx-5">
      <div className="flex gap-4 items-center w-[46%]">
        <img src={item.image} className="w-24 h-20 object-cover rounded mb-2" />
        <h3 className="text-2xl text-[#000000] font-bold">{item.title}</h3>
      </div>

      <p className="text-gray-600 w-[18%] text-xl font-bold text-center">${item.currentBidPrice}</p>
      <p className="text-gray-600 w-[18%] text-xl font-bold text-center">{item.timeLeft}</p>
      <button
        className={`w-[18%] text-xl px-4 py-2 rounded-md 
          ${isAlreadyFav ? 'text-gray-400 cursor-not-allowed' : 'text-red-500 hover:scale-110 transition duration-200'}`}
        onClick={handleClick}
        disabled={isAlreadyFav}
      >
        <FaHeart />
      </button>
    </div>
  );
};

export default Blog;



