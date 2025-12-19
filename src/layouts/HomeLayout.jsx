import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../components/Header';
import LatestNews from '../components/LatestNews';
import Navbar from '../components/Navbar';
import LeftAside from '../components/HomeLayout/LeftAside';
import RightAside from '../components/HomeLayout/RightAside';
import Loading from '../Pages/Loading';

const HomeLayout = () => {

    const {state} = useNavigation();
    return (
        <div>
            <header>
                <Header></Header>
                <section>
                    <LatestNews></LatestNews>
                </section>
                <nav>
                    <Navbar></Navbar>
                </nav>
            </header>
            <main className='w-11/12 mx-auto my-3 grid grid-cols-1 md:grid-cols-12 mt-10 md:gap-5'>
                <aside className='col-span-3 sticky top-2 h-fit'>
                    <LeftAside ></LeftAside>
                </aside>
                <section className='main mx-auto col-span-12 md:col-span-6'>
                  
            {
                state == "loading" ? <Loading></Loading> : <Outlet></Outlet> 
            }

                </section>

                <aside className=' col-span-12 md:col-span-3 sticky top-2 h-fit'>
                    <RightAside></RightAside>
                </aside>
            </main>
        </div>
    );
};

export default HomeLayout;