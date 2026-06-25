import React from 'react'
import { ChevronRight } from 'lucide-react'
import villa1 from "../assets/images/428x573.png"

const projectData = [
    { 
        id: 1, 
        img: villa1, 
        name: "Villas", 
        location: "Dubai",
        info: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit." 
    },
    { 
        id: 2, 
        img: villa1, 
        name: "Houses", 
        location: "Dubai",
        info: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit." 
    },
    { 
        id: 3, 
        img: villa1, 
        name: "Penthouses", 
        location: "Dubai",
        info: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit." 
    },
    { 
        id: 4, 
        img: villa1, 
        name: "Villas", 
        location: "Dubai",
        info: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat molestie integer aliquam consectetur. Faucibus vitae dui massa tellus magna sit." 
    },
]

export const Projects = () => {
    return (
        <section className='max-w-360 m-auto mt-10 md:mt-20 mb-20 px-4 lg:px-0 text-white'>
            
            <div className='flex flex-col gap-6 mb-8 md:mb-12'>
                <h1 className='text-3xl md:text-5xl font-light tracking-wide'>Latest projects</h1>

                <div className='flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-light'>
                    <p className='text-[#FCD54C] cursor-pointer underline underline-offset-4 decoration-2'>All</p>
                    <p className='cursor-pointer hover:text-[#FCD54C] transition-colors'>Building</p>
                    <p className='cursor-pointer hover:text-[#FCD54C] transition-colors'>Interior</p>
                    <p className='text-[#929292] cursor-pointer hover:text-white transition-colors ml-auto sm:ml-4 text-xs md:text-sm'>View all projects</p>
                </div>
            </div>

            <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4'>
                {projectData.map((item) => (
                    <div 
                        key={item.id} 
                        className='group relative h-65 sm:h-95 md:h-112.5 overflow-hidden cursor-pointer transition-all duration-500 ease-in-out'
                    >
                        <div 
                            className='absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105' 
                            style={{ backgroundImage: `url(${item.img})` }}
                        >
                            <div className='absolute inset-0 bg-liner-to-t from-black/80 via-transparent to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-300' />
                        </div>
                        
                        <div className='absolute bottom-4 left-4 md:bottom-6 md:left-6 transition-all duration-300 group-hover:opacity-0 group-hover:translate-y-4'>
                            <h3 className='text-xl md:text-3xl font-medium tracking-wide'>{item.name}</h3>
                        </div>

                        <div className='absolute inset-0 bg-[#FCD54C] text-black p-4 md:p-8 flex flex-col justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-10'>
                            <div>
                                <h3 className='text-xl md:text-3xl font-bold tracking-wide mb-2 md:mb-6'>{item.location}</h3>
                                <p className='text-[11px] md:text-sm leading-relaxed font-normal opacity-90 line-clamp-5 md:line-clamp-none'>
                                    {item.info}
                                </p>
                            </div>
                            
                            <div className='flex items-center gap-1 md:gap-2 font-medium text-xs md:text-sm border-b border-black w-max pb-0.5 group-hover:translate-x-1 transition-transform duration-300'>
                                <span>See project</span>
                                <ChevronRight className='w-3 h-3 md:w-4 md:h-4' />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className='flex items-center justify-center gap-3 mt-8 '>
                <span className='w-3 h-3 rounded-full bg-[#FCD54C] cursor-pointer' />
                <span className='w-3 h-3 rounded-full bg-zinc-500 hover:bg-zinc-400 cursor-pointer transition-colors' />
                <span className='w-3 h-3 rounded-full bg-zinc-500 hover:bg-zinc-400 cursor-pointer transition-colors' />
            </div>

        </section>
    )
}

export default Projects