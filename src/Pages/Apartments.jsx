import React from 'react'
import bgimg from "../assets/images/1920x1080.png"
import img1 from "../assets/images/1110x628.png"
import pic1 from "../assets/images/540x302.png"
import pic2 from "../assets/images/530x302.png"
import pic3 from "../assets/images/540x634.png"
import { Tables } from '../components/Tables'
import contact from "../assets/images/Rectangle 868.png"
import { NavLink } from 'react-router'
import { Propose } from '../components/Propose'


export const Apartments = () => {
  return (
    <>
      <section style={{ backgroundImage: `url(${bgimg})` }} className='max-w-360 m-auto lg:w-full w-[95%] h-150 lg:h-200 relative bg-center bg-cover bg-no-repeat'>
        <div className='lg:w-185.5 w-[90%] m-auto flex lg:gap-5 gap-8 flex-col lg:ml-70 pt-40 lg:pt-130'>
          <p>Rent</p>

          <h1 className='font-bold text-4xl lg:text-7xl'>Furnished Apartments  <span className='text-[#FCD54C]'>in Dubai</span></h1>
        </div>
      </section>

      <section className='max-w-360 m-auto mt-20 text-gray-300 space-y-6 mb-20'>
        <div className='lg:w-[45%] flex flex-col gap-5 m-auto w-[90%]'>
          <p>
            This capacity is important for our ability to learn from mistakes, but it morphs into
            self-criticism because it is part of the threat-protection system, in other words, what keeps
            us safe can go too far and make us feel unsafe. In fact, it can trigger self-censoring.
          </p>

          <p>
            And much like self-criticism, all we need to avoid this kind of discomfort in the
            future. The same mechanism can experience the emotional sensation of physical pain so that
            instances of social rejection or failure. We quickly learn to feel and thus automatically
            avoid potentially unsafe situations of all kinds, including the most common of all.
          </p>

          <p>
            This capacity is important for our ability to learn from mistakes, but it morphs into
            self-criticism because it is part of the threat-protection system, in other words, what keeps
            us safe can go too far and make us feel unsafe. In fact, it can trigger self-censoring.
          </p>

          <p>
            And much like self-criticism, all we need to avoid this kind of discomfort in the
            future. The same mechanism can experience the emotional sensation of physical pain so that
            instances of social rejection or failure. We quickly learn to feel and thus automatically
            avoid potentially unsafe situations of all kinds, including the most common of all.
          </p>
        </div>
      </section>

      <img className='max-w-350 lg:w-full w-[90%] m-auto lg:mb-20' src={img1} alt="" />

      <section className='max-w-350 m-auto '>
        <div className=" text-[#d8d3c7] font-serif">
          <div className="mx-auto max-w-2xl px-6 py-20">
            <h1 className="text-4xl font-semibold tracking-tight text-[#ece8de] mb-10">
              Methods for Everyone
            </h1>

            <div className="space-y-6 text-[15px] leading-[1.85] text-[#b8b2a4]">
              <p>
                Everything along the way, to and from, fascinates her: every window, sill, stick, sad
                blade of grass, and crack in the sidewalk was something to be picked up, poked at,
                tasted, smelled, and shaken. Everything was interesting to her. She knew nothing. I knew
                everything, been there, done that, she was in the moment, I was in the past, she was
                mindful, I was mindless.
              </p>
              <p>
                She kept of a not-too-store is usually all we need to avoid that kind of discomfort in
                the future. The same is true as we experience the emotional sensation of stress from our
                file instances of social rejection or ridicule, we quickly learn to fear and thus
                automatically and personally onwards situations of all kinds, including the more common
                of all: making mistakes.
              </p>
            </div>

            <figure className="mt-12 max-w-2xl border-2 border-[#e1b742] bg-[#1a1a1a] p-8 md:p-12 flex gap-6 items-start relative">
              <div className="text-[#e1b742] shrink-0 pt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-10 h-10 md:w-12 md:h-12"
                >
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-2.424 1.22-3.511 3.055-3.21 4.536.314-.182.784-.282 1.338-.282 2.27 0 3.723 1.637 3.723 3.512.002 2.125-1.635 3.712-3.712 3.712-1.39 0-2.585-.561-3.479-1.358zm10.584 0C14.137 16.227 13.583 15 13.583 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-2.424 1.22-3.511 3.055-3.21 4.536.314-.182.784-.282 1.338-.282 2.27 0 3.723 1.637 3.723 3.512 0 2.125-1.635 3.712-3.712 3.712-1.39 0-2.585-.561-3.479-1.358z" />
                </svg>
              </div>
              <div className="flex flex-col gap-6">
                <blockquote className="text-[#eeeeee] text-[16px] leading-[1.7] font-medium">
                  Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time. emotional sensation of stress from our fis
                </blockquote>

                <figcaption className="not-italic">
                  <div className="font-bold text-[#ffffff] text-base">Paul</div>
                  <div className="text-[#8e8e8e] text-sm mt-0.5">Elite Author</div>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className='max-w-360 m-auto lg:w-fit w-[90%] flex lg:flex-row flex-col justify-center gap-5'>
        <div className='flex flex-col gap-5 lg:gap-8'>
          <img src={pic1} alt="" />
          <img src={pic2} alt="" />
        </div>
        <img src={pic3} alt="" />
      </section>

      <section className='max-w-350 m-auto '>
        <div className=" bg-[#272727] text-neutral-300 font-sans">
          <section className="mx-auto max-w-3xl px-6 py-20">
            <div className="grid grid-cols-3 gap-8 pb-16">
              {[
                { num: "20", label: ["Days", "Filming"] },
                { num: "7", label: ["Talented", "Surgeons"] },
                { num: "100", plus: true, label: ["Charity", "Projects"] },
              ].map((s, i) => (
                <div key={i} className="flex lg:flex-row flex-col text-center lg:text-start items-start gap-3">
                  <span className="text-5xl font-bold text-yellow-400 leading-none">
                    {s.num}
                    {s.plus && <sup className="text-2xl">+</sup>}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-neutral-400 leading-tight pt-2">
                    {s.label[0]}
                    <br />
                    {s.label[1]}
                  </span>
                </div>
              ))}
            </div>

            <h2 className="font-serif italic text-2xl text-white mb-4">Challenge</h2>
            <p className="text-sm leading-relaxed text-neutral-400 mb-12">
              To and from, fascinated her many patients, are which best blade of grass,
              and stuck in the sidewalk now something to be picked up, looked at, named,
              smelled, and shaken. Everything was interesting to her. She loves nothing.
              I knew everything. Even know show first life source. Its outreach. Used to
              its peak. That was idea for. I was. Graduate.
            </p>

            <h2 className="font-serif italic text-2xl text-white mb-4">Everything along the way</h2>
            <p className="text-sm leading-relaxed text-neutral-400 mb-12">
              One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. The same is true as we experience the emotional sensation of stress from our first instances of social rejection or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, including the most common of all: making mistakes.
            </p>

            <hr className="border-neutral-800 mb-12" />

            <h2 className="font-serif italic text-2xl text-white mb-4">
              Recycling along therapy
            </h2>
            <ul className="space-y-3 text-sm leading-relaxed text-neutral-400 list-disc pl-5 marker:text-yellow-400">
              <li>
                Everything along the way, to and from, fascinated her many patients,
                are, which, best blade of grass, and stuck in the sidewalk now something
                to be picked up, looked at, named, smelled, and shaken.
              </li>
              <li>
                Everything was interesting to her. She loves nothing. I knew everything.
                Even know show first life source. Its outreach. Used to its peak. That
                was idea for. I was. Graduate.
              </li>
              <li>
                One-fourth of a task felt stuck in unable, allow used to want that kind
                of doom Part in. Particular. We notice it as an out manner to the streets
                to remember a fortune from our foster parents of social against or rebuilt.
              </li>
              <li>
                We quickly learn to find and stop automatically, subconsciously array by
                situation, or stimuli. Including the most extreme small, making mistakes.
              </li>
            </ul>
          </section>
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

      <Tables />

      <Propose/>
    </>
  )
}

export default Apartments