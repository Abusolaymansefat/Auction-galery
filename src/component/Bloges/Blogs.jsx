import React, { useEffect, useState } from 'react';
import Blog from '../Blog/blog';

const Blogs = () => {
    const [gallery, setGallery] = useState([]);

    useEffect(() => {
        fetch("gallery.json")
            .then(res => res.json())
            .then(data => setGallery(data));
    }, []);

    return (
        <div className=''>
            <div className="bloges-container flex p-6">
            <div className='w-[46%]'>
            <h2 className='text-2xl font-semibold '>items</h2>
            </div>
            <div className='w-[18%]'>
            <h2 className='text-2xl font-semibold'>Current Bid</h2>
            </div>
            <div className='w-[18%]'> 
            <h2 className='text-2xl font-semibold'>Time Left </h2>
            </div>
            <div className='w-[18%]'>
            <h2 className='text-2xl font-semibold'>Bid Now </h2>
            </div>
            </div>

            <div className="all-gallery flex flex-col gap-4">
                {
                    gallery.map((item) => (
                        <Blog key={item.id} item={item} />
                    ))
                }
            </div>
        </div>
    );
};

export default Blogs;
