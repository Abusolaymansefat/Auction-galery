import React from 'react';

const Footer = () => {
    return (
            <div>
                    <footer className="footer footer-horizontal footer-center  text-primary-content  p-8">
                <aside>
                    
                    <a className="btn btn-ghost text-3xl text-[#003EA4]">Auction<span className='text-[#FFD337]'>Gallery</span></a>
                    
                </aside>
                <nav>
                    <nav className="grid grid-flow-col text-xl text-black gap-4">
                    <a className="link link-hover">Bid</a>
                    <a className="link link-hover">Win</a>
                    <a className="link link-hover">Own.</a>
                    
                    </nav>

                    <nav className="grid grid-flow-col text-black gap-4">
                        <a className="link link-hover">About us</a>
                        <a className="link link-hover">Auctions</a>
                        <a className="link link-hover">Categories</a>
                        <a className="link link-hover">How to works</a>
                    </nav>
                    <p className='text-black'>Copyright © {new Date().getFullYear()} - All  right reserved</p>
                </nav>
    </footer>
            </div>
    );
};

export default Footer;