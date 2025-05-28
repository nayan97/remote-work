import React from "react";
import TypeWriter from "./TypeWriter/TypeWriter";

const Slider = () => {
  return (
    <>
       <div className="carousel w-full">  
            <div id="slide1" className="carousel-item relative w-full h-[500px]">
       
            <div className="absolute inset-0">
                <img
                src="https://i.ibb.co/BKBhG6sg/istockphoto-2203738421-2048x2048.jpg"
                className="w-full h-full object-cover"
                alt="banner"
                />
                <div className="absolute inset-0 bg-black opacity-50"></div>
            </div>

                 {/* typewriter code here */}
                 <TypeWriter></TypeWriter>
       
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-20">
                <a href="#slide4" className="btn btn-circle">❮</a>
                <a href="#slide2" className="btn btn-circle">❯</a>
            </div>
            </div>
            <div id="slide2" className="carousel-item relative w-full">
         
            <div className="absolute inset-0">
                <img
                src="https://i.ibb.co/wZ9pgQZ5/istockphoto-2148178476-2048x2048.jpg"
                className="w-full h-full object-cover"
                alt="banner"
                />
                <div className="absolute inset-0 bg-black opacity-50"></div>
            </div>

                {/* typewriter code here */}
                 <TypeWriter></TypeWriter>
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-20">
                <a href="#slide1" className="btn btn-circle">❮</a>
                <a href="#slide3" className="btn btn-circle">❯</a>
            </div>
            </div>
            <div id="slide3" className="carousel-item relative w-full">
          
            <div className="absolute inset-0">
                <img
                src="https://i.ibb.co/BVShQqWj/photo-1605379399642-870262d3d051.jpg"
                className="w-full h-full object-cover"
                alt="banner"
                />
                <div className="absolute inset-0 bg-black opacity-50"></div>
            </div>

                     {/* typewriter code here */}
                 <TypeWriter></TypeWriter>
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-20">
                <a href="#slide2" className="btn btn-circle">❮</a>
                <a href="#slide4" className="btn btn-circle">❯</a>
            </div>
            </div>
            <div id="slide4" className="carousel-item relative w-full">
         
            <div className="absolute inset-0">
                <img
                src="https://i.ibb.co/9mMmrMH5/premium-photo-1678565879444-f87c8bd9f241.jpg"
                className="w-full h-full object-cover"
                alt="banner"
                />
                <div className="absolute inset-0 bg-black opacity-50"></div>
            </div>

                 {/* typewriter code here */}
                 <TypeWriter></TypeWriter>
            <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between z-20">
            <a href="#slide3" className="btn btn-circle">❮</a>
            <a href="#slide1" className="btn btn-circle">❯</a>
            </div>
            </div>
        </div>

    </>
    
    
  );
};

export default Slider;
