import React, { useState, useEffect } from "react";

const Testimonial = ({ text, author, delay }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsVisible(true);
    }, delay);

    return () => clearTimeout(timeout);
  }, [delay]);

  return (
    <div
      className={`${
        isVisible ? "animate-spin-left" : ""
      } w-96 h-32 bg-gray-200 rounded-md p-4 flex flex-col justify-center items-center`}
    >
      <p className="text-center">{text}</p>
      <p className="mt-2 text-gray-600 text-sm">- {author}</p>
    </div>
  );
};

export default Testimonial;
