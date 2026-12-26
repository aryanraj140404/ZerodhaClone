import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <div className='container p-5'>
      <div className='row text-center'>
        <img 
          src='media/images/homeHero.png' 
          alt='Hero Image' 
          className='mb-5 img-fluid' 
        />
        <h1 className='mt-5'>Invest in everything</h1>
        <p>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
        <div><Link to='/signup' className='btn btn-primary fs-5 px-4'>Signup Now</Link></div>
      </div>
    </div>
  );
}

export default Hero;