import React from 'react';
import swmmingImages from "../../assets/swimming.png"
import playgroundImage from "../../assets/playground.png"
import classroomImage from "../../assets/class.png"

const Qzone = () => {
    return (
        <div className='bg-base-200 pb-3'>
            <h2 className='font-bold gap-5'> Qzone</h2>
            <div className='space-y-5'>
            <img src={swmmingImages} atl=""/>
            <img src={playgroundImage} atl=""/>
            <img src={classroomImage} atl=""/>

            </div>
        </div>
    );
};

export default Qzone;