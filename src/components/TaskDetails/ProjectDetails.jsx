import React from 'react';

const ProjectDetails = ({task}) => {
    // console.log(task);
    
        const {_id, title, category, deadline, budget, description} = task;
    return (
        <div>
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">

                <div>
                  <h4 className="text-2xl font-medium">{title}</h4>
                  <div className="flex items-center text-sm text-yellow-500">
    
                   
                    <span className="text-blue-700 py-2">Category: {category}</span>
                  </div>
                  <div className="">
                    <p>Category: {description}</p>
                  </div>
                </div>
              </div>
          
            </div>
                <div className="flex justify-between text-blue-700 py-8">
                    <div className="">
                        <p className="text-lg font-semibold"> Deadline: {deadline}</p>
                        <p className="text-lg font-semibold">Budget: ${budget}</p>
                    </div>
                    <div className="">
                        <button className="btn py-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="size-[1.2em]"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                            Wishlist
                        </button>
                        <button className="btn">
                            Bid
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="size-[1.2em] cursor-pointer hover:scale-110 transition-transform">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 10l19-7-7 19-2.75-8.25L3 10z" />
                            </svg>
                        </button>
                    </div>
              </div>
  
          </div>
        </div>
    );
};

export default ProjectDetails;