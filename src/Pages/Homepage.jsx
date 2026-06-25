import React from 'react'
import bgimg from "../assets/images/slider1.png"
import facebook from "../assets/icons/Vector (46).png"
import twitter from "../assets/icons/Vector (47).png"
import youtube from "../assets/icons/youtube (1).png"
import inst from "../assets/icons/instagram (2).png"
import link from "../assets/icons/Vector (48).png"
import { Projects } from '../components/Projects'
import VideoPlayer from '../components/VideoPlayer'
import contact from "../assets/images/Rectangle 868.png"
import img1 from "../assets/images/placeholder (1).png"
import img2 from "../assets/images/placeholder (2).png"
import { NavLink } from 'react-router'
import { Articals } from '../components/Articals'
import { Users } from '../components/Users'
import FAQ from '../components/Accardions'

export const Homepage = () => {
  return (
    <>
      <section style={{ backgroundImage: `url(${bgimg})` }} className='max-w-360 m-auto lg:w-full w-[95%] h-150 lg:h-200 relative bg-center bg-cover bg-no-repeat'>
        <div className='lg:w-185.5 w-[90%] m-auto flex lg:gap-5 gap-8 flex-col lg:ml-100 pt-40 lg:pt-70'>
          <p>Lorem ipsum</p>

          <h1 className='font-bold text-4xl lg:text-8xl'>Welcome home <span className='text-[#FCD54C]'>to</span> luxury</h1>

          <p>Book a consultation</p>
        </div>

        <div className='lg:flex hidden flex-col gap-5 items-center absolute left-350 bottom-150'>
          <img className='cursor-pointer' src={facebook} alt="" />
          <img className='cursor-pointer' src={twitter} alt="" />
          <img className='cursor-pointer' src={youtube} alt="" />
          <img className='cursor-pointer' src={inst} alt="" />
          <img className='cursor-pointer' src={link} alt="" />
        </div>

        <div className='bg-[#272727] flex w-full lg:w-200 lg:gap-0 gap-3 justify-between p-2 lg:p-6 relative top-44 lg:left-170 lg:top-36'>
          <div className='lg:flex items-center gap-3'>
            <h1 className='text-[#FCD54C] text-4xl font-bold'>01</h1>
            <p className='lg:w-[60%]'>Lorem Ipsum Dolorem apset</p>
          </div>
          <div className='lg:flex items-center gap-3'>
            <h1 className='text-4xl font-bold'>02</h1>
            <p className='lg:w-[60%]'>Lorem Ipsum Dolorem apset</p>
          </div>
          <div className='lg:flex items-center gap-3'>
            <h1 className='text-4xl font-bold'>03</h1>
            <p className='lg:w-[60%]'>Lorem Ipsum Dolorem apset</p>
          </div>
        </div>
      </section>

      <Projects />

      <section className='max-w-360 m-auto mb-20'>
        <div className='lg:w-[45%] w-[90%] m-auto flex flex-col gap-8 lg:ml-110'>
          <p className='text-[#FCD54C]'>Our expertise</p>

          <h1 className='lg:text-6xl text-3xl font-bold'>"The best apartment in Dubai" we will find your dream</h1>

          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse nibh massa, euismod ut libero id, blandit posuere augue. Morbi porta volutpat diam egestas ultrices. Phasellus tempus fringilla neque, nec viverra orci tristique vel. In efficitur vehicula magna, varius pellentesque nisl vehicula vel. Aenean vel sem ac elit commodo finibus in nec massa. Nulla facilisi. Nulla vestibulum venenatis sollicitudin. Etiam auctor mollis justo eu tincidunt. Aliquam varius varius tortor. Cras id venenatis sem. Quisque ut risus ex. Sed et tempor massa. Praesent ac eros hendrerit, congue justo ac, molestie urna. Fusce nec neque vitae dolor dapibus elementum. Maecenas nec orci quis sem condimentum dapibus varius a lorem. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
      </section>

      <VideoPlayer />

      <section className='max-w-360 m-auto mb-20 px-4 lg:px-0 text-white font-light'>

        <div className='border border-[#FCD54C]/40 bg-[#1A1A1A]/30 p-6 md:p-10 mb-16 max-w-4xl mx-auto text-center rounded-sm backdrop-blur-sm'>
          <p className='text-lg md:text-xl italic leading-relaxed text-zinc-200'>
            "Don't limit yourself. Many people limit themselves to what they think they can do. You can go as far as your mind lets you. What you believe, remember, you can achieve."
          </p>
          <span className='block text-[#FCD54C] font-normal text-sm tracking-widest mt-4 uppercase'>
            — Mary Kay Ash
          </span>
        </div>

        <div className='flex lg:flex-row flex-col justify-center gap-5 lg:gap-10'>

          <div className='flex flex-col gap-5  lg:w-135'>
            <div className=' rounded-sm overflow-hidden shadow-md relative'>
              <img src={img1} alt="" />
            </div>

            <p className='text-zinc-400 text-sm md:text-base leading-relaxed tracking-wide text-justify'>
              Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit,
              rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor,
              eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a
              dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a
              scelerisque nisi. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget.
              Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam
              sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor. Quisque accumsan
              pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum
              purus non nisl pharetra consequat. Nunc in venenatis orci.
            </p>
          </div>

          <div className='flex flex-col gap-5 lg:w-135'>
            <div className='  rounded-sm overflow-hidden shadow-md relative'>
              <img src={img2} alt="" />
            </div>

            <p className='text-zinc-400 text-sm md:text-base leading-relaxed tracking-wide text-justify '>
              Vivamus non diam vel lorem efficitur mattis in gravida ante. Ut ullamcorper dapibus ante,
              eu tincidunt orci feugiat vel. Curabitur eget lectus lectus. Pellentesque malesuada, felis
              at accumsan interdum, nisl mi fermentum est, eu suscipit dui lorem a dui. Aliquam rhoncus
              risus in leo vestibulum efficitur. Suspendisse tortor quam, faucibus a lacinia a,
              bibendum vitae quam. Suspendisse blandit in diam in rhoncus. Dictum eu eu nibh.
              Suspendisse blandit in diam in rhoncus. Nam volutpat hendrerit enim, sed aliquet quam
              gravida at. Nullam mattis sagittis nisi, eu porta sem mollis eu. Nulla faucibus sed
              ipsum sed sodales. Curabitur varius iaculis felis, in aliquet sem suscipit quis. Ut
              vulputate, magna ac bibendum elementum, nulla magna tincidunt urna.
            </p>
          </div>

        </div>
      </section>

      <section style={{ backgroundImage: `url(${contact})` }} className='max-w-360 m-auto mb-20 h-60 lg:h-100 bg-no-repeat bg-cover bg-center'>
        <div className='text-[black] text-center pt-10 lg:pt-25 flex flex-col gap-4'>
          <p>Do you have any questions?</p>
          <h1 className='lg:text-8xl text-4xl font-bold'>Contact us</h1>
          <div className='flex lg:ml-140 ml-7'>
            <input type="text" className='bg-[white] p-4 px-5' placeholder='Enter your mail' />
            <div className='bg-[black] text-[white] p-4 px-8 w-fit'>
              <NavLink to={"/Contact"}>Send</NavLink>
            </div>
          </div>
        </div>
      </section>

      <Articals/>

      <Users/>

      <FAQ/>
    </>
  )
}

export default Homepage