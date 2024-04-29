import React from "react";
import { useNavigate } from "react-router-dom";
import background from "/bck2s.jpg";

const Home = () => {
  const navigate = useNavigate();
  function handleClick() {
    navigate("/search");
  }
  const handleAbout = () => {
    navigate("/about");
  };
  return (
    <>
      <div style={{ backgroundImage: `url(${background})` }}>
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 z-40 opacity-95 ">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Welcome To Suncity RealEstate
            </h1>
            <p className="mt-6 text-lg leading-8 text-black">
              Suncity Realestate invites you to step into a world where dreams
              meet reality. Our passion is turning your real estate dreams into
              tangible, breathtaking realities. With a commitment to excellence
              and a deep understanding of the market, we guide you through every
              step of your real estate journey. Whether youre buying, selling,
              or investing, Dreamscape Realty is your trusted partner, dedicated
              to making your dreams come true. Welcome to a new era of real
              estate, where every dream has a place to call home.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="#"
                onClick={handleClick}
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Get started
              </a>
              <a
                href="#"
                onClick={handleAbout}
                className="text-sm font-semibold leading-6 text-gray-900"
              >
                Learn more <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
