import React from 'react';
import BannerImg from "../../assets/Banner-min.jpg"

const Manu = () => {
    return (
        <div className=''>
            <div className="card image-full mt-6">
                <figure>
                <img src={BannerImg} alt="Banner"/>
                </figure>
                {/* <div className="card-body mt-10 liain">
                    <h2 className="card-title text-4xl">Bid on Unique Items from Around the World</h2>
                    <p>Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions</p>
                    
                    <div className="">
                    <button className="btn bg-white text-black w-60 rounded-full p-5 ">Explore Auctions</button>
                    </div>
                </div> */}
                <div className="card-body flex justify-start item-center  mt-10 space-y-6 md:px-0 pl-6">
                    <h2 className="card-title text-4xl font-bold text-[#ffff]">
                        Bid on Unique Items from Around the World
                    </h2>
                    <p className="text-lg font-sembold text-[#ffff]">
                        Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions.
                    </p>
                    <button className="btn bg-white text-black w-64 rounded-full py-4 px-8 shadow  transition">
                        Explore Auctions
                    </button>
                    </div>

                </div>

            </div>
    );
};

export default Manu;