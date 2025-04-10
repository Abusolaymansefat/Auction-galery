import React from 'react';

const Navbar = () => {
    return (
        <div >
            <h3>Shop</h3>
            <div className="navbar bg-indigo-50 shadow-sm px-4 py-2">
                
                <div className="navbar-start">
                    <a className="btn btn-ghost text-3xl text-[#003EA4]">
                        Auction<span className='text-[#FFD337]'>Gallery</span>
                    </a>
                </div>

                <div className="navbar-center">
                    <ul className="menu menu-horizontal gap-4 text-xl text-black">
                        <li><a className="transition-all hover:scale-110" href="/">Home</a></li>
                        <li><a className="transition-all hover:scale-110" href="/">Auctions</a></li>
                        <li><a className="transition-all hover:scale-110" href="/">Categories</a></li>
                        <li><a className="transition-all hover:scale-110" href="/">How it works</a></li>
                    </ul>
                </div>

                <div className="navbar-end flex gap-4">
                    <div className="dropdown dropdown-end bg-gray-600 rounded-full">
                        <button className="btn btn-ghost btn-circle">
                            <div className="indicator">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                </svg>
                                <span className="badge badge-xs badge-primary indicator-item"></span>
                            </div>
                        </button>
                    </div>

                    <div className="btn btn-ghost btn-circle avatar">
                        <div className="w-10 rounded-full">
                            <img alt="User Avatar"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
