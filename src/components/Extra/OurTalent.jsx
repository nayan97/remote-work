import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const users = [
  {
    name: 'Robert Fox',
    title: 'Nursing Assistant',
    location: 'New York',
    rate: '$25 - $35 / hr',
    rating: '4.5',
    skills: ['Design Writing', 'Figma', '+1'],
    reviews: 2,
    img: 'https://i.ibb.co/B2D9s1yj/download-6.jpg',
  },
   {
    name: 'Aarav Mehta',
    title: 'Full Stack Developer',
    location: 'San Francisco',
    rate: '$40 – $60 / hr',
    rating: 4.8,
    reviews: 5,
    skills: ['React', 'Node.js', 'MongoDB'],
    img: 'https://i.ibb.co/qMKGs0Xc/download-3.jpg',
  },
  {
    name: 'Sara Iqbal',
    title: 'Frontend Developer',
    location: 'Toronto',
    rate: '$30 – $45 / hr',
    rating: 4.7,
    reviews: 4,
    skills: ['Vue.js', 'Tailwind CSS', 'TypeScript'],
    img: 'https://i.ibb.co/FZft8r3/download-5.jpg',
  },
  {
    name: 'Kenji Yamamoto',
    title: 'JavaScript Developer',
    location: 'Tokyo',
    rate: '$35 – $55 / hr',
    rating: 4.6,
    reviews: 3,
    skills: ['Next.js', 'ES6+', 'API Integration'],
    img: 'https://i.ibb.co/FZft8r3/download-5.jpg',
  },
  {
    name: 'Isabella Ruiz',
    title: 'WordPress Developer',
    location: 'Barcelona',
    rate: '$25 – $40 / hr',
    rating: 4.9,
    reviews: 6,
    skills: ['WordPress', 'Elementor', 'PHP'],
    img: 'https://i.ibb.co/qMKGs0Xc/download-3.jpg',
  },
  {
    name: 'Ali Tufan',
    title: 'UI/UX Designer',
    location: 'Los Angeles',
    rate: '$15 - $25 / hr',
    rating: '4.5',
    skills: ['Design Writing', 'Figma', '+3'],
    reviews: 2,
    img: 'https://i.ibb.co/zVsh0n04/caucasian-businesswoman-260nw-328149206.webp',
  },
  {
    name: 'Samuel Smith',
    title: 'Design & Creative',
    location: 'New York',
    rate: '$65 - $75 / hr',
    rating: '4.0',
    skills: ['Design Writing', 'Figma', '+1'],
    reviews: 1,
    img: 'https://i.ibb.co/B2D9s1yj/download-6.jpg',
  },
  {
    name: 'Freelancer',
    title: 'Marketing Manager',
    location: 'Los Angeles',
    rate: '$25 - $30 / hr',
    rating: '5.0',
    skills: ['Animation', 'Creative'],
    reviews: 1,
    img: 'https://i.ibb.co/zVsh0n04/caucasian-businesswoman-260nw-328149206.webp',
  },
];

const OurTalent = () => {
return (
<>
             <div className="text-4xl font-bold text-center pt-12">
                <h1>Our World Best Tanent</h1>
            </div>

    <Swiper
      modules={[Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      breakpoints={{
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      navigation
      pagination={{ clickable: true }}
    >
           
      {users.map((user, index) => (
        <SwiperSlide key={index}>
                <div className="py-24 px-2">
                
                    <div className="bg-white rounded-2xl p-8 shadow-md text-center">
                        <img
                        src={user.img}
                        alt={user.name}
                        className="w-20 h-20 rounded-full mx-auto mb-4"
                        />
                        <h3 className="font-semibold text-lg">{user.name}</h3>
                        <p className="text-gray-500 text-sm">{user.title}</p>
                        <div className="flex justify-center items-center gap-1 mt-2 text-yellow-500">
                        ⭐ {user.rating} <span className="text-gray-400 text-xs">({user.reviews} Reviews)</span>
                        </div>
                        <div className="flex flex-wrap justify-center gap-2 mt-3">
                        {user.skills.map((skill, i) => (
                            <span key={i} className="bg-[#00BF83] text-[#fff] px-3 py-1 rounded-full text-sm">
                            {skill}
                            </span>
                        ))}
                        </div>
                        <div className="flex justify-between text-sm text-gray-600 mt-4">
                        <div>
                            <strong>Location:</strong> <br /> {user.location}
                        </div>
                        <div>
                            <strong>Rate:</strong> <br /> {user.rate}
                        </div>
                        </div>
                        <button className="mt-4 btn px-4 py-2 rounded-xl hover:bg-[#00BF83] hover:text-white transition">
                        View Profile
                        </button>
                    </div>
                </div>
        </SwiperSlide>
      ))}
    </Swiper>
    </>
  );
};

export default OurTalent;