import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

const Banner = () => {
  const swiperRef = useRef(null);

  return (
    <div className="mb-8 mt-2 w-[90%] mx-auto">
      <div
        onMouseEnter={() => swiperRef.current?.autoplay?.stop()}
        onMouseLeave={() => swiperRef.current?.autoplay?.start()}
      >
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          scrollbar={{ draggable: true }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true} 
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="h-[600px] w-full"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="flex flex-col md:flex-row gap-5 h-full items-center">
              <img src="https://i.ibb.co.com/bgxvsYfR/image.png" alt="Slide 1" className="w-full md:w-1/2 h-auto object-cover rounded-2xl" />
              <div className="md:w-1/2 px-4 text-2xl text-center">
              
              <h2 className='font-bold lg:text-4xl text-2xl mb-8'>Boost your focus, organize your day, and get more done — smarter.</h2>
                <p className="text-gray-700 text-base leading-relaxed">
                Power through your tasks with intelligent tools that help you plan, prioritize, and stay in control whether you're working solo or collaborating with a team.
                </p>
                <button className='btn btn-lg bg-blue-800 mt-8 rounded-2xl  text-xl font-medium text-white'>Get Your Apps</button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="flex flex-col md:flex-row gap-5 h-full items-center">
              <img src="https://i.ibb.co.com/gFWWn3jc/image.png" alt="Slide 2" className="w-full md:w-1/2 h-auto object-cover rounded-2xl" />
              <div className="md:w-1/2 px-4 text-2xl text-center">
              <h1 className='font-bold text-4xl mb-8'>Learn something new, every day</h1>
                <p className="text-gray-700 text-base leading-relaxed">
                Access courses, quizzes, and learning tools tailored to your pace and passion — for students, professionals, and lifelong learners alike.
                </p>
                <button className='btn btn-lg bg-blue-600 mt-8 rounded-2xl  text-xl font-medium text-white'>Get Your Apps</button>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="flex flex-col md:flex-row gap-5 h-full items-center">
              <img src="https://i.ibb.co.com/6cg46x1H/image.png" alt="Slide 3" className="w-full md:w-1/2 h-auto object-cover rounded-2xl" />
              <div className="md:w-1/2 px-4 text-2xl text-center ">
              <h1 className='font-bold text-4xl mb-8'>Your well-being, one tap away.</h1>
                <p className="text-gray-700 text-base leading-relaxed">
                From fitness tracking to mindfulness and sleep, explore apps that help you live healthier, feel better, and build habits that last a lifetime.
                </p>
                <button className='btn btn-lg bg-blue-600 mt-8 rounded-2xl  text-xl font-medium text-white'>Get Your Apps</button>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default Banner;
