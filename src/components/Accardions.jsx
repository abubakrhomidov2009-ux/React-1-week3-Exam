import React, { useState } from 'react';
import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { ChevronDown } from 'lucide-react';

const faqData = [
  { id: 1, question: "The largest and oldest Quotations Page on the Web with about 30 categories", answer: "Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus. Nullam faucibus, odio eu bibendum auctor, eros dolor aliquet purus, sit amet pellentesque neque est id tortor. In egestas, erat a dapibus dapibus, mi augue ornare lorem, nec pretium ligula purus nec tellus. Aenean a scelerisque nisi." },
  { id: 2, question: "A huge collection of inspirational quotes, thoughts of greatest minds in history", answer: "Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl pharetra consequat. Nunc in venenatis orci. Nullam pretium fermentum nunc, feugiat placerat urna rutrum eget." },
  { id: 3, question: "Quotations from the great works of literature", answer: "Nullam mattis justo consequat risus. Donec imperdiet enim id efficitur pharetra. Nam sollicitudin at est eget auctor. Ut sed ante quis nulla tincidunt auctor." },
  { id: 4, question: "Read quotes and sayings from famous people in history", answer: "Quisque accumsan pretium tincidunt. Etiam viverra ultrices est vitae suscipit. Pellentesque elementum purus non nisl pharetra consequat." },
  { id: 5, question: "Collected quotes from Albert Einstein", answer: "Sed in sem pellentesque, eleifend erat vitae, tincidunt turpis. Pellentesque augue elit, rutrum sit amet commodo vel, porta quis purus." }
];

export const FAQ = () => {
  const [expanded, setExpanded] = useState(1);

  const handleChange = (panelId) => (event, isExpanded) => {
    setExpanded(isExpanded ? panelId : false);
  };

  return (
    <Box sx={{ width: '100%', bgcolor: '#1E1E1E', py: 10, color: '#FFF' }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ fontWeight: 700, letterSpacing: '1px', mb: 6, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>FAQ</Typography>
        <Box>
          {faqData.map((item) => (
            <Accordion key={item.id} expanded={expanded === item.id} onChange={handleChange(item.id)} disableGutters elevation={0} sx={{ bgcolor: 'transparent', color: '#FFF', borderBottom: '1px solid rgba(255, 255, 255, 0.2)', transition: 'all 0.3s ease', '&:before': { display: 'none' }, '&.Mui-expanded': { bgcolor: 'transparent' } }}>
              <AccordionSummary expandIcon={<ChevronDown size={24} style={{ color: '#FCD54C' }} />} sx={{ px: 0, py: 1.5, '& .MuiAccordionSummary-content': { my: 0 }, '& .MuiAccordionSummary-content.Mui-expanded': { my: 0 } }}>
                <Typography sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' }, fontWeight: 400, letterSpacing: '0.5px', color: expanded === item.id ? '#FCD54C' : '#FFF', transition: 'color 0.3s ease' }}>{item.question}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: { xs: 2, md: 4 }, pb: 4, pt: 1 }}>
                <Typography sx={{ color: '#A3A3A3', lineHeight: 1.8, fontSize: '0.95rem', maxWidth: '850px' }}>{item.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default FAQ;