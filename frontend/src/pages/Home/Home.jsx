import React from 'react';
import Banner from '../Navbar/Banner';
import ShowProduct from '../Product/ShowProduct';
import { FaWhatsapp } from 'react-icons/fa';
import './Home.css'; // assuming you want to style the WhatsApp icon

const Home = () => {
  return (
    <div>
      <section className='banner-slider'>
        <Banner />
      </section>

      <section>
        <ShowProduct />
      </section>

      {/* WhatsApp Icon */}
      <a
        href='https://wa.me/+447984009990' // Replace with your number
        className='whatsapp-float'
        target='_blank'
        rel='noopener noreferrer'
      >
        <FaWhatsapp size={32} color='#fff' />
      </a>
    </div>
  );
};

export default Home;
