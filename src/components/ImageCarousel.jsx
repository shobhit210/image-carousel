import React, { useEffect, useState } from "react";
import { data } from "../constant";

const ImageCarousel = () => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const handlePrevious = () => {
    setActiveImageIndex((prevIndex) =>
      prevIndex === 0 ? data.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setActiveImageIndex((prevIndex) =>
      prevIndex === data.length - 1 ? 0 : prevIndex + 1
    );
  };
  // Automatic change using setTimeout
  useEffect(() => {
    const imageTimer = setTimeout(() => {
      handleNext();
    }, 3000);
    return () => clearTimeout(imageTimer);
  }, [activeImageIndex]);

  // Automatic change using setInterval
  //   useEffect(() => {
  //     const carouselTimer = setInterval(() => {
  //       handleNext();
  //     }, 3000);
  //     return () => clearInterval(carouselTimer);
  //   }, []);

  // Above both are correct but setTimeout is preferred to avoid overlapping timers.

  return (
    <div className="flex justify-center">
      <button
        className="font-bold p-4 m-10 cursor-pointer"
        onClick={handlePrevious}
      >
        Previous
      </button>
      {/* <img
        src={data[activeImageIndex]}
        alt="Image Carousel"
        className="object-cover rounded-lg shadow-md w-[700px] h-[400px]"
      /> */}
      {data.map((url) => (
        <img
          key={url}
          src={url}
          alt="Image Carousel"
          className={`object-cover rounded-lg shadow-md w-[700px] h-[400px] ${
            url === data[activeImageIndex] ? "block" : "hidden"
          }`}
        />
      ))}
      <button
        className="font-bold p-4 m-10 cursor-pointer"
        onClick={handleNext}
      >
        Next
      </button>
    </div>
  );
};

export default ImageCarousel;
