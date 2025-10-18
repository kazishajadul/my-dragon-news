import React from 'react';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const FindUs = () => {
    return (
        <div>
            <h2 className='font-bold'>Find Us On</h2>
            <div className=''>
                <div className="join join-vertical w-full gap-2">
                    <button className="btn bg-base-100 justify-start join-item">
                        <FaFacebook></FaFacebook>Facebook
                        </button>
                    <button className="btn bg-base-100 justify-start">
                        <FaXTwitter></FaXTwitter>Twitter</button>
                    <button className="btn bg-base-100 justify-start">
                        <FaInstagram></FaInstagram>Instagram</button>
                </div>

            </div>
        </div>
    );
};

export default FindUs;