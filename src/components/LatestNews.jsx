import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
           <div className='bg-base-200 my-8 p-2 flex items-center w-11/12 mx-auto my-3'>
            <p className='bg-secondary text-white p-1 font-medium text-md mr-2 px-6'>Latest</p>
            <Marquee speed={25} pauseOnHover={true}>
              <p className='text-md text-primary font-semibold'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugit quia reprehenderit tempore corporis? Delectus tempora molestias, dolore inventore dolores quod.</p>
            </Marquee>
           </div>
    );
};

export default LatestNews;