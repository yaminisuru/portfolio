import SectionHeading from '@/components/Helper/SectionHeading'
import { projectData } from '@/Data/data'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Project = () => {
  return (
    <div id='projects' className="pt-16 pb-16 bg-[#050709]">
      <SectionHeading>My Projects</SectionHeading>
      <div className='w-[80%] mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 items-center'>
        {projectData.map((project, i) => {
          return (
            <div
              data-aos='fade-up'
              data-aos-anchor-placement='top-center'
              data-aos-delay={`${i * 150}`}
              key={project.id}
              className='bg-blue-950 p-6 rounded-lg hover:scale-105 transition-all'
            >
              <Link href={project.url} target="_blank">
                {/* Fixed-size container */}
                <div className="w-full h-48 relative">
                  <Image
                    src={project.image}
                    alt={project.title || "Project"}
                    fill
                    className='object-cover rounded-md'
                  />
                </div>
              </Link>
              <h3 className='text-white text-xl font-semibold mt-4'>{project.title}</h3>
              <p className='text-gray-300 mt-2'>{project.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Project
