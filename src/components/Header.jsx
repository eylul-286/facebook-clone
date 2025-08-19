import React from "react";
import facebook from "../assets/facebook.png";
import search from "../assets/search.png";
import messenger from "../assets/messenger.png";
import home from "../assets/home.png";
import man from "../assets/man.png";
import video from "../assets/video.png";

import person from "../assets/person.png";
import bell from "../assets/bell.jpg";
import section from "../assets/section.png";
import man1 from "../assets/man1.png";

const Header = () => {
  return (
    <div className="bg-white shadow-md  flex items-center justify-between p-4">
      <div className=" flex items-center">
        <img src={facebook} alt="facebook" className="h-6 " />
      </div>

      <div className="flex items-center justify-center  ">
        <ul className="flex justify-center items-center gap-4">
          <li className=" ">
            {" "}
            <img src={search} alt="search" />
          </li>
          <li><img src={messenger} alt="messenger" /></li>
        </ul>
      </div>

      <div className="hidden sm:flex items-center gap-4 justify-center ml-[-200px] mt-[100px]">
        <button>
          {" "}
          <img src={home} alt="home" className="" />
        </button>
        <button>
          {" "}
          <img src={man} alt="man" className="" />
        </button>
        <button>
          {" "}
          <img src={video} alt="video" className="" />
        </button>

        <button>
          <img src={person} alt="person" />
        </button>
        <button>
          {" "}
          <img src={bell} alt="bell" />
        </button>
        <button>
          <img src={section} alt="section" />
        </button>
      </div>

      <div>
  <div className="  sm:block">
    <input
      type="text"
      placeholder="Write something here..."
      className="flex ml-[-500px] mt-[250px] w-[380px] h-[41px] border border-gray-300 rounded-full  pl-15  focus:border-blue-500"
    />
    <img
      src={man1}
      alt="man1"
      className="absolute mt-[-45px] ml-[-70px]    w-10 h-10 rounded-full border border-gray-300"
    />
  </div>
</div>
    </div>

    
  );
};
export default Header;


