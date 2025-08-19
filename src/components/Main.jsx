import React from 'react';
import img from '../assets/img.png';
import wom from '../assets/wom.png';
import fix from '../assets/fix.png';
import section from '../assets/section.png';
import icon from '../assets/icon.png';
import vektor from '../assets/vektor.png';

const Main = () => {
  return (
    <main>
<div className="flex justify-between px-2 mb-2 mt-3 text-sm font-medium text-gray-700">
        <span className="text-black border-b-2 border-gray-400">stories</span>
        <span className="text-blue-600">Reels</span>
      </div>

 
      <div className="flex overflow-x-auto gap-3">
 
        <div className="flex-shrink-0 w-20 h-36 rounded-lg bg-gray-200 flex flex-col items-center justify-center text-sm text-center">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-xl text-blue-600 mb-2 border">
            +
          </div>
          Create story
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex-shrink-0 w-20 h-36 rounded-lg overflow-hidden relative">
            <img
              src={`https://randomuser.me/api/portraits/women/${i + 5}.jpg`}
              alt="story"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-1 left-1 w-6 h-6 border-2 border-white rounded-full overflow-hidden">
              <img
                src={`https://randomuser.me/api/portraits/thumb/women/${i + 5}.jpg`}
                alt="profile"
              />
            </div>
          </div>
        ))}
         </div>




      <div className=' mt-3 bg-white shadow-sm rounded-lg p-3'>
    <div className='bg-white p-3 shadow-sm border-t'>
        <img src={wom} alt="wom" className='absolute' />
        <div className='flex items-center justify-between mb-2'>
        <img src={fix} alt="fix" className=' ' />
        <img src={section} alt="section" className=''/>
        </div>
        <div className=' mt-[-40px] ml-[-120px] gap-2 '>
            <p className="font-bold text-sm ml-[-120px] ">raj__2255</p>
     
         
        <p className='text-sm '>one of the most popular thinking 
       <br /> about so raining</p>
       </div>
        
        </div>
        <div>
            <img src={img} alt="img" className='w-full h-full object-cover ' />
        </div>


        <div className="text-sm text-gray-600 flex justify-between mb-4">
        <span>
            <span className="text-blue-600">pari roy</span> and 453 others</span>
        <span>251 comments</span>
      </div>

      <div className="flex justify-around text-gray-600 border-t pt-2 text-sm">
        <button className="flex items-center gap-1"><img src={icon} alt="icon" />Like</button>
        <button className="flex items-center gap-1"><img src={icon} alt="icon" /> Comment</button>
        <button className="flex items-center gap-1"><img src={vektor} alt="vektor"  /> Send</button>
      </div>

      </div>
    </main>
  );
}


export default Main;