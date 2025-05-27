import React from 'react';
import FeaturedTask from '../../components/FeaturedTask';
import Slider from '../../components/Slider';
import { useLoaderData } from 'react-router';
import OurTalent from '../../components/Extra/OurTalent';
import Counter from '../../components/Extra/Counter/Counter';

const Home = () => {
    const tasks = useLoaderData();
    // console.log(tasks);
    
    return (
        <div>
              <Slider></Slider>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {
                    tasks.map(task => <FeaturedTask key={task._id}  task={task}></FeaturedTask>)
                }
            </div>
            <OurTalent></OurTalent>
            <Counter></Counter>
        
        </div>
    );
};

export default Home;