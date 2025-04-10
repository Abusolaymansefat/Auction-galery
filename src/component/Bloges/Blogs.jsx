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
    <div className="all-gallery flex flex-col">
      {
        gallery.map((item) => (
          <Blog
            key={item.id}
            item={item}
            handleAddToFavorites={handleAddToFavorites}
            favorites={favorites}
          />
        ))
      }
    </div>
  );
};

export default Blogs;

