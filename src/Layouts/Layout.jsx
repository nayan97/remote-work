import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Layout = () => {
    return (
        <div>
            <Header></Header>
            <div className="w-7xl mx-auto">
               <outlet></outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Layout;