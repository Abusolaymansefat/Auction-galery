
const Blog = ({ item }) => {
    console.log(item.image)
    return (
        <div className="flex border p-4 rounded shadow mt-5 mx-5">
            <div className="flex w-[46%]">
            <img src={item.image} className="w-24 h-20 object-cover rounded mb-2" />
            <h3 className="text-xl font-bold text-center"> {item.title}</h3>
            </div>
            
            <p className="text-gray-600  w-[18%] text-xl font-bold text-center">${item.currentBidPrice}</p>
            <p className="text-gray-600 w-[18%] text-xl font-bold text-center">{item.timeLeft}</p>
            <button className="btn w-[18%] text-xl font-bold text-center">by now</button>
        </div>
    );
};

export default Blog;