import React from "react";
import { useLocation, useNavigate } from "react-router";
import {FaSearch} from 'react-icons/fa';
export default function Header() {
  const currentLocation = useLocation();
  const navigate = useNavigate();
  const pathRoute = function (route) {
    if (route === currentLocation.pathname) {
      return true;
    }
  };
  return (
    <div className="main-container bg-black w-screen flex  ">
      <header className=" flex justify-between items-center border p-6  border-black   bg-black text-white w-screen  ">
        <div>
          <img
            src=""
            alt="69 Accres"
            className="cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>
        <div className="search-bar">
          <form action="" name="search
          ">
            <input type="text" id="search-content"  className="rounded-md p-3 text-black" />
            {<button className="btn ml-3  border p-4 rounded-xl hover:bg-white hover:text-black border-white"> Search </button>}

          </form>
        </div>
        <div>
          <ul className="flex justify-around space-x-10">
            <li
              className={`py-3 text-sm font-bold  text-white hover:cursor-pointer   ${pathRoute("/") && "text-white border-b-[3px] border-b-red "}   `}
              onClick={() => {
                navigate("/");
              }}
            >
              Home{" "}
            </li>
            <li
              className={`py-3 text-sm font-bold  text-white hover:cursor-pointer   ${pathRoute("/offers") && "text-white border-b-[3px] "} `}
              onClick={() => navigate("/offers")}
            >
              Offers{" "}
            </li>
            <li
              className={`py-3 text-sm font-bold  text-white hover:cursor-pointer   ${pathRoute("/sign-in") && "text-white border-b-[3px] "} `}
              onClick={() => navigate("/sign-in")}
            >
              Sign In
            </li>
          </ul>
        </div>
      </header>
    </div>
  );
}
