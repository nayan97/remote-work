
import FeaturedTask from '../../components/FeaturedTask';
import Slider from '../../components/Slider';
import { useLoaderData } from 'react-router';
import OurTalent from '../../components/Extra/OurTalent';
import Counter from '../../components/Extra/Counter/Counter';
import { Link } from 'react-router';


const Home = () => {
    const tasks = useLoaderData();
    // console.log(tasks);


    return (
        <div>
              <Slider></Slider>

                   <div className="text-4xl font-bold text-center pt-12">
                <h1>Leatest Jobs</h1>
            </div>
            <div className="border border-amber-100 rounded-2xl py-4 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
                {
                    tasks.map(task => <FeaturedTask key={task._id}  task={task}></FeaturedTask>)
                }
            
            </div>
             <div className="text-center">
                <Link to="/alltask"><button className='btn btn-success text-white'>View All Task</button></Link>
             </div>
            </div>

            <OurTalent></OurTalent>
            <Counter></Counter>
        
        </div>
    );
};

export default Home;