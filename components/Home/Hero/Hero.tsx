import { FaDownload, FaEye } from 'react-icons/fa';
import { BaseInfo } from '@/Data/data';
import Image from 'next/image';
import React from 'react';

const Hero = () => {
  return (
    <div id='home' className="w-full pt-[4vh] md:pt-[12vh] h-screen bg-[#0f0715] overflow-hidden relative">
      <div className='flex justify-center flex-col w-4/5 h-full mx-auto'>
        <div className='grid grid-cols-1 lg:grid-cols-2 items-center gap-12'>
          <div>
            <h1 className='text-2xl md:text-3xl lg:text-4xl mb-5 text-gray-300 font-semibold'>I am {BaseInfo.name}</h1>
            <h1 className='text-bg text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white'>{BaseInfo.position}</h1>
            <p className='mt-6 text-sm md:text-base text-white text-opacity-60'>{BaseInfo.description}</p>
            
            <div className='mt-8 flex space-x-4'>
              {/* Download CV */}
              <a
                href="/resume.pdf"   // your resume file in public folder
                download
                className='inline-flex items-center px-6 py-2.5 bg-blue-700 text-white font-semibold text-sm md:text-lg rounded-lg hover:bg-blue-900 transition-all duration-200 space-x-2'
              >
                <FaDownload />
                <span>Download CV</span>
              </a>

              {/* View CV */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className='inline-flex items-center px-6 py-2.5 bg-green-700 text-white font-semibold text-sm md:text-lg rounded-lg hover:bg-green-900 transition-all duration-200 space-x-2'
              >
                <FaEye />
                <span>View CV</span>
              </a>
            </div>
          </div>
          <div className='hidden lg:block overflow-x-hidden'>
            <Image
              src={BaseInfo.profilePic}
              alt={BaseInfo.name}
              width={500}
              height={500}
              className='rounded-[3rem] border-[5px] border-blue-950'
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
