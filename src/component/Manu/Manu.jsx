import React from 'react';
import BannerImg from "../../assets/Banner-min.jpg"

const Manu = () => {
    return (
        <div className=''>
            <div className="card image-full mt-10">
                <figure>
                    <img src={BannerImg} alt="Banner" className="w-full h-full object-cover" />
                </figure>
                <div className="card-body flex flex-col justify-center items-center my-20 space-y-6 md:px-0 px-10 mx-16">
                    <h2 className="card-title text-7xl font-bold text-white">
                        Bid on Unique Items <br /> from Around the World
                    </h2>
                    <p className="font-semibold text-3xl text-white max-w-2xl">
                        Discover rare collectibles, luxury goods, and vintage <br /> treasures in our curated auctions.
                    </p>
                    <button className="bg-white hover:bg-blue-400 text-black text-3xl font-bold rounded-full py-5 px-10 shadow transition">
                        Explore Auctions
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Manu;
