import React, { useEffect, useState } from 'react';

const Blogs = () => {
    const [gallery, setGallery] = useState([])

    useEffect(() => {
        fetch("gallery.json")
        .then(res => res.json())
        .then(data => setGallery(data))
    },[])

    console.log(gallery)
    return (
        <div>
            <h2 className='text-2xl font-semeBold'>item {gallery.length}</h2>
        </div>
    );
};

export default Blogs;