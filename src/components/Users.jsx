import React from 'react';
import { Box, Typography, Avatar, Container } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import img1 from "../assets/images/Mask Group (16).png"
import img2 from "../assets/images/about10 1.png"

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const testimonialData = [
  { id: 1, name: "Paul", role: "Owner in Paul.com", avatar: img1, text: "Projects for many large domestic and foreign corporations, enterprises in many fields such as finance, banking, F&B, education, communication." },
  { id: 2, name: "Robert", role: "Founder in Apple inc.", avatar: img2, text: "Founded in 2007, Sparch is specializing in providing innovative services such as website design, brand identity and marketing." },
  { id: 3, name: "Paul", role: "Owner in Paul.com", avatar: img1, text: "Projects for many large domestic and foreign corporations, enterprises in many fields such as finance, banking, F&B, education, communication." }
];

export const Users = () => {
  return (
    <Box sx={{ width: '100%', bgcolor: '#1E1E1E', py: 10, color: '#FFF', position: 'relative' }}>
      <Container maxWidth="xl" sx={{ position: 'relative', px: { xs: 6, md: 8 } }}>
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true, el: '.custom-swiper-pagination' }}
          navigation={{ nextEl: '.custom-swiper-next', prevEl: '.custom-swiper-prev' }}
          breakpoints={{ 640: { slidesPerView: 1 }, 768: { slidesPerView: 2 }, 1200: { slidesPerView: 2.3 } }}
          style={{ paddingBottom: '40px' }}
        >
          {testimonialData.map((item) => (
            <SwiperSlide key={item.id}>
              <Box sx={{ position: 'relative', border: '1px solid #FCD54C',height:280, bgcolor: '#272727', p: { xs: 4, md: 6 }, pt: 8, mt: 6, borderRadius: '2px', minHeight: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <Avatar src={item.avatar} alt={item.name} sx={{ width: 90, height: 90, position: 'absolute', top: -45, left: 40, border: '3px solid #1E1E1E', bgcolor: '#444' }} />
                <Box component="svg" viewBox="0 0 24 24" sx={{ position: 'absolute', top: 24, right: 32, width: 40, height: 40, fill: '#FCD54C', opacity: 0.8 }}>
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 600, mb: 0.5, trackingWide: '1px' }}>{item.name}</Typography>
                <Typography variant="body2" sx={{ color: '#FCD54C', mb: 3, fontSize: '0.85rem' }}>{item.role}</Typography>
                <Typography variant="body2" sx={{ color: '#A3A3A3', lineHeight: 1.7, fontSize: '0.95rem' }}>{item.text}</Typography>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        <Box className="custom-swiper-prev" sx={{ position: 'absolute', top: '50%', left: 0, transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', color: '#FCD54C', fontSize: '2rem', userSelect: 'none', '&:after': { content: '"\\2039"', fontSize: '3rem' } }} />
        <Box className="custom-swiper-next" sx={{ position: 'absolute', top: '50%', right: 0, transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', color: '#FCD54C', fontSize: '2rem', userSelect: 'none', '&:after': { content: '"\\203A"', fontSize: '3rem' } }} />

        <Box className="custom-swiper-pagination" sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mt: 4, '& .swiper-pagination-bullet': { width: 10, height: 10, bgcolor: '#A3A3A3', opacity: 1, transition: 'all 0.3s ease', borderRadius: '50%', cursor: 'pointer' }, '& .swiper-pagination-bullet-active': { bgcolor: '#FCD54C', transform: 'scale(1.2)' } }} />
      </Container>
    </Box>
  );
};

export default Users;