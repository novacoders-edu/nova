import React, { memo } from "react";
import useData from "../hooks/useData";
import { Carousel_003 } from "../components/ui/Skiper49";

const Highlight = memo(function Highlight() {
  const { images = [] } = useData();

  return (
    <div className="max-w-6xl mx-auto my-10 text-center">
      <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-center mt-15">
        Our Community{" "}
        <span className=" bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          {" "}in Action
        </span>{" "}
      </h1>

      <p className="text-gray-300 text-lg mb-10">
        Explore moments from our hackathons, technical workshops, mentorship
        sessions and collaborative projects. These experiences bring people
        together, encourage practical learning and help young talent develop
        the skills needed to solve real-world problems.
      </p>
      <div className="max-w-5xl mx-auto text-center">
        <Carousel_003
          className={""}
          images={images}
          showPagination
          showNavigation
          autoplay
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        />
      </div>
    </div>
  );
});

export default Highlight;
