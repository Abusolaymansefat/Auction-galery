import React, { useEffect, useState } from 'react';
import Blog from '../Blog/blog';

const Blogs = ({ handleAddToFavorites, favorites }) => {
    const [gallery, setGallery] = useState([]);

    useEffect(() => {
        fetch("gallery.json")
            .then(res => res.json())
            .then(data => setGallery(data));
    }, []);

    return (
        <div className=''>
            {/* <div className="bloges-container flex p-4">
                <div className='w-[46%]'>
                    <h2 className='text-2xl font-semibold '>Items</h2>
                </div>
                <div className='w-[54%] flex gap-9'>
                    <h2 className='text-2xl font-semibold'>Current Bid</h2>
                    <h2 className='text-2xl font-semibold'>Time Left</h2>
                    <h2 className='text-2xl font-semibold'>Bid Now</h2>
                </div>
            </div> */}

            <div className="all-gallery flex flex-col">
                {
                    gallery.map((item) => (
                        <Blog key={item.id} item={item} handleAddToFavorites={handleAddToFavorites} favorites={favorites} />
                    ))
                }
            </div>
        </div>
    );
};

export default Blogs;
