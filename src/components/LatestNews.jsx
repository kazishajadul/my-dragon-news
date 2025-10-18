import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 p-3'>
           <p className='text-base-100 bg-secondary'>Latest</p>
           <Marquee className='flex gap-5' pauseOnHover={true} speed={60}>
            <p className='text-bold'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laboriosam quae minima </p>
            <p className='text-bold'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laboriosam quae minima </p>
            <p className='text-bold'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laboriosam quae minima </p>

           </Marquee>
           
        </div>
    );
};

export default LatestNews;