import React from 'react';

const SidebarClientInfo = () => {
    return (
    <div className="max-w-sm mx-auto space-y-4 p-4">

      <div className="border border-amber-100 rounded-lg p-4 shadow-sm">
        <p className="text-xl font-semibold">$79 – $89</p>
        <p className="text-sm text-gray-500 mb-4">Hourly rate</p>
        <button className="bg-green-500 hover:bg-green-600 text-white w-full py-2 rounded flex justify-center items-center gap-2 transition">
          Submit a Proposal
        </button>
      </div>

      <div className="border border-amber-100 rounded-lg p-4 shadow-sm">
        <h3 className="text-sm text-gray-600 mb-4">About Seller</h3>
        <div className="flex items-center gap-3 mb-3">
          <div>
            <p className="font-medium">Ali Barak</p>
            <p className="text-sm text-gray-500">Open Project – 1</p>
            <div className="flex items-center text-yellow-500 text-sm">
        
              3.5 <span className="text-gray-500 ml-1">2 Reviews</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mt-2 border-t pt-3">
          <div>
            <p className="font-semibold">Location</p>
            <p>New York</p>
          </div>
          <div>
            <p className="font-semibold">Employees</p>
            <p>70–90</p>
          </div>
          <div>
            <p className="font-semibold">Categories</p>
            <p>Designer</p>
          </div>
        </div>
      </div>

      {/* Contact Me Button */}
      <button className="w-full border border-green-500 text-green-600 py-2 rounded flex justify-center items-center gap-2 hover:bg-green-50 transition">
        Contact Me 
      </button>
    </div>
  );
};

export default SidebarClientInfo;