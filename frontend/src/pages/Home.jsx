import React from "react";
import Testimonial from "../components/Testimonial";

const Home = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center">
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-lg">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Your Dream Home Awaits
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Explore our wide range of properties and find the perfect one for you.
        </p>
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          View Properties
        </button>
      </div>

      <div className="testimonial mt-28">
        <h1 className="text-3xl">Testimonials</h1>
        <div className="mt-20 flex gap-4 ">
          <Testimonial
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in metus nec justo ullamcorper eleifend eu non ipsum."
            author="John Doe"
          />
          <Testimonial
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in metus nec justo ullamcorper eleifend eu non ipsum."
            author="John Doe"
          />{" "}
          <Testimonial
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in metus nec justo ullamcorper eleifend eu non ipsum."
            author="John Doe"
          />{" "}
          <Testimonial
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in metus nec justo ullamcorper eleifend eu non ipsum."
            author="John Doe"
          />{" "}
          <Testimonial
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in metus nec justo ullamcorper eleifend eu non ipsum."
            author="John Doe"
          />{" "}
          <Testimonial
            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus in metus nec justo ullamcorper eleifend eu non ipsum."
            author="John Doe"
          />
          <Testimonial
            text="Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Aliquam dapibus lacus eu libero volutpat, eget posuere risus placerat."
            author="Jane Smith"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
