import React from 'react';

const proposals = [
  {
    id: 1,
    freelancer: {
      name: "John Doe",
      avatar: "https://i.pravatar.cc/100?img=3",
      rating: 4.8,
      reviews: 22,
    },
    deliveryTime: "5 Days",
    price: "$500",
    description: "I can deliver a high-quality iOS and web app following your requirements. I have experience with similar projects.",
    isAwarded: false,
  },
  {
    id: 2,
    freelancer: {
      name: "Jane Smith",
      avatar: "https://i.pravatar.cc/100?img=5",
      rating: 5.0,
      reviews: 40,
    },
    deliveryTime: "3 Days",
    price: "$700",
    description: "I have built apps for startups and enterprises. I will deliver a scalable and responsive solution.",
    isAwarded: true,
  },
   {
    id: 3,
    freelancer: {
      name: "Jane Smith",
      avatar: "https://i.pravatar.cc/100?img=5",
      rating: 5.0,
      reviews: 40,
    },
    deliveryTime: "3 Days",
    price: "$700",
    description: "I have built apps for startups and enterprises. I will deliver a scalable and responsive solution.",
    isAwarded: false,
  },
];

const Proposals  = () => {
    return (
 
         <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-semibold mb-4">Proposals ({proposals.length})</h2>
      <div className="space-y-6">
        {proposals.map((proposal) => (
          <div
            key={proposal.id}
            className={`border rounded-lg p-4 ${proposal.isAwarded ? "border-green-500 bg-green-50" : "border-gray-200"}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={proposal.freelancer.avatar}
                  alt={proposal.freelancer.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <h4 className="text-lg font-medium">{proposal.freelancer.name}</h4>
                  <div className="flex items-center text-sm text-yellow-500">
                    {/* <Star size={14} fill="currentColor" /> */}
                    <span className="ml-1">{proposal.freelancer.rating}</span>
                    <span className="text-gray-500 ml-2">({proposal.freelancer.reviews} reviews)</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-600">{proposal.deliveryTime}</p>
                <p className="text-lg font-semibold">{proposal.price}</p>
              </div>
            </div>
            <p className="mt-3 text-gray-700 text-sm">{proposal.description}</p>
            {proposal.isAwarded && (
              <div className="mt-3 text-green-700 font-semibold text-sm">✔️ Awarded</div>
            )}
          </div>
        ))}
      </div>
    </div>
    );
};

export default Proposals ;