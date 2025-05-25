import React from 'react';
import { Link } from 'react-router';

const FeaturedTask = ({task}) => {
    const {_id, title, category} = task;
    // console.log(task);
    
    return (
        <div>
            <div className="card w-96 bg-base-100 shadow-md">
                <div className="card-body">

                    <div className="flex items-start gap-4">
                    <img
                        src=""
                        alt="Logo"
                        className="w-10 h-10 rounded-full"
                    />
                    <div>
                        <h2 className="card-title text-base font-semibold">
                        {title}
                        </h2>
                        <p className="text-sm text-primary hover:underline cursor-pointer">
                        {category}
                        </p>
                    </div>
                    </div>

                    <div className="flex gap-4 text-sm text-gray-500 mt-2">
                    <div className="flex items-center gap-1">
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 12l4.243-4.243m-1.414-1.414L12 10.586 7.757 6.343m0 11.314L12 13.414l4.243 4.243"
                        />
                        </svg>
                        Miami
                    </div>

                    <div className="flex items-center gap-1">
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10m-6 4h2"
                        />
                        </svg>
                        Posted 3 years ago
                    </div>
                    </div>

                    <div className="text-sm text-gray-500 mt-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="inline h-4 w-4 mr-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14.752 11.168l-3.197-2.132a1.5 1.5 0 00-2.302 1.264v4.4a1.5 1.5 0 002.302 1.264l3.197-2.132a1.5 1.5 0 000-2.664z"
                        />
                    </svg>
                    3 Proposals
                    </div>
                    <div className="join join-vertical">
                        <Link to={`/tasks/${_id}`}>
                          <button className="btn btn-success text-white join-item w-full">Button</button></Link>
                      
                    </div>
                </div>
            </div>   
        </div>
    );
};

export default FeaturedTask;