
import './App.css'
import Blogs from './component/Bloges/Blogs'
import Manu from './component/Manu/Manu'
import Navbar from './component/Navbar/Navbar'

function App() {
  

  return (
    <>
      
      <Navbar></Navbar>
      
      <Manu></Manu>

      <div className='gap-4'>
        <div className="gallery-container bg-[#f3f0f0] text-black border p-4 rounded shadow">
          <h2 className='text-4xl font-bold '>Active Auctions</h2>
          <p className='text-semebold mt-3'>Discover and bid on extraordinary items</p>
          <div className="active-contener flex text-center m-15 bg-[#ffff] gap-5 rounded-sm">
          <div className="left-container w-[75%]">
          <Blogs></Blogs>
          </div>
          <div className="right-container w-[25%]">
            <h2>Favorite Items</h2>
          </div>
          </div>
        </div>
      </div>
      
    </>
  )
}

export default App
