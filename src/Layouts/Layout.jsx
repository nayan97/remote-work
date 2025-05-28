import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import {useNavigation, Outlet} from 'react-router';
import Spiner from '../components/Spiner/Spiner';


const Layout = () => {
      const navigation = useNavigation();
    return (
        <div>
            <Header></Header>
            <div className="w-md md:w-xl lg:w-5xl xl:w-7xl mx-auto">
                 {navigation.state === 'loading' && <Spiner />}
               <Outlet></Outlet>
            </div>
            
            <Footer></Footer>
        </div>
    );
};

export default Layout;