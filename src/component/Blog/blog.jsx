import { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";

const Blog = ({ item, handleAddToFavorites, favorites }) => {
    const [isDisabled, setIsDisabled] = useState(false);

    const isAlreadyFav = favorites.some(fav => fav.id === item.id);

    const handleClick = () => {
        handleAddToFavorites(item);
        toast.success(`${item.title} added to Favorites!`);
        setIsDisabled(true);
    };

    return (
        <div className="flex border p-4 rounded shadow mt-5 mx-5">
                <div className="flex  gap-4 items-center">
                    <img src={item.image} className="w-24 h-20 object-cover rounded mb-2" />
                    <h3 className="text-2xl text-[#000000] font-bold">{item.title}</h3>
                </div>

                <p className="text-gray-600 w-[18%] text-xl font-bold text-center">${item.currentBidPrice}</p>
                <p className="text-gray-600 w-[18%] text-xl font-bold text-center">{item.timeLeft}</p>
                <button
                    className={`w-[18%] text-xl space-y-4 px-4 py-2 rounded-md 
                        ${isDisabled || isAlreadyFav 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-red-500 hover:scale-110 transition duration-200'}`}
                    onClick={handleClick}
                    disabled={isDisabled || isAlreadyFav}
                    >
                    <FaHeart />
                </button>
        </div>
    );
};

export default Blog;

