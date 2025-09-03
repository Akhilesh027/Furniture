import React, { useState } from 'react';
import styled from 'styled-components';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here (e.g., connect to your backend or email service)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <ContactContainer id="contact">
      <HeaderSection>
        <PageTitle>Get In Touch</PageTitle>
        <IntroText>
          Have questions about our modern furniture collections or need assistance with your project? 
          We'd love to hear from you. Reach out to our team, and let's start the conversation about your space.
        </IntroText>
      </HeaderSection>

      <ContactContent>
        <ContactInfo>
          <InfoCard>
            <InfoIcon>📧</InfoIcon>
            <InfoTitle>Email Us</InfoTitle>
            <InfoDetail>hello@modelala.com</InfoDetail>
            <InfoSubtext>We'll respond within 24 hours</InfoSubtext>
          </InfoCard>

          <InfoCard>
            <InfoIcon>📞</InfoIcon>
            <InfoTitle>Call Us</InfoTitle>
            <InfoDetail>+447984009990</InfoDetail>
            <InfoSubtext>Mon-Fri, 9AM-6PM EST</InfoSubtext>
          </InfoCard>
{/* 
          <InfoCard>
            <InfoIcon>📍</InfoIcon>
            <InfoTitle>Visit Our Showroom</InfoTitle>
            <InfoDetail>123 Design District Ave</InfoDetail>
            <InfoSubtext>New York, NY 10001</InfoSubtext>
          </InfoCard> */}

          <InfoCard>
            <InfoIcon>💬</InfoIcon>
            <InfoTitle>Live Chat</InfoTitle>
            <InfoDetail>Available Online</InfoDetail>
            <InfoSubtext>Click the chat icon to start</InfoSubtext>
          </InfoCard>
        </ContactInfo>

        <ContactForm onSubmit={handleSubmit}>
          <FormTitle>Send Us a Message</FormTitle>
          <FormRow>
            <FormGroup>
              <Label htmlFor="name">Full Name *</Label>
              <Input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </FormGroup>
          </FormRow>

          <FormRow>
            <FormGroup>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 123-4567"
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="subject">Subject</Label>
              <Select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
              >
                <option value="">Select a subject</option>
                <option value="general">General Inquiry</option>
                <option value="custom">Custom Furniture</option>
                <option value="design">Design Consultation</option>
                <option value="support">Customer Support</option>
                <option value="wholesale">Wholesale Inquiry</option>
              </Select>
            </FormGroup>
          </FormRow>

          <FormGroup>
            <Label htmlFor="message">Message *</Label>
            <TextArea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              placeholder="Tell us about your project or question..."
            />
          </FormGroup>

          <SubmitButton type="submit">Send Message</SubmitButton>
        </ContactForm>
      </ContactContent>

      

      <FAQSection>
        <FAQTitle>Quick Answers</FAQTitle>
        <FAQGrid>
          <FAQItem>
            <FAQQuestion>Do you offer virtual design consultations?</FAQQuestion>
            <FAQAnswer>Yes! We offer comprehensive virtual consultations via video call to serve clients nationwide.</FAQAnswer>
          </FAQItem>
          <FAQItem>
            <FAQQuestion>What is your delivery timeline?</FAQQuestion>
            <FAQAnswer>Standard orders ship within 5-7 business days. Custom pieces typically take 4-6 weeks.</FAQAnswer>
          </FAQItem>
          <FAQItem>
            <FAQQuestion>Do you ship internationally?</FAQQuestion>
            <FAQAnswer>Currently, we ship throughout the United States and Canada. Contact us for international inquiries.</FAQAnswer>
          </FAQItem>
          <FAQItem>
            <FAQQuestion>Can I visit your manufacturing workshop?</FAQQuestion>
            <FAQAnswer>We offer scheduled tours of our workshop. Please contact us to arrange a visit.</FAQAnswer>
          </FAQItem>
        </FAQGrid>
      </FAQSection>
    </ContactContainer>
  );
};

export default ContactUs;

// ===== STYLED COMPONENTS =====
const ContactContainer = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 5rem 2rem;
  color: #333;
`;

const HeaderSection = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`;

const PageTitle = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: #2a2a2a;
  font-weight: 300;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const IntroText = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  color: #666;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 3rem;
  margin-bottom: 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const InfoCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-3px);
  }
`;

const InfoIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const InfoTitle = styled.h4`
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
  color: #2a2a2a;
  font-weight: 500;
`;

const InfoDetail = styled.p`
  font-size: 1.1rem;
  color: #c0a582;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const InfoSubtext = styled.p`
  font-size: 0.9rem;
  color: #666;
`;

const ContactForm = styled.form`
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
`;

const FormTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 2rem;
  color: #2a2a2a;
  text-align: center;
  font-weight: 400;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #2a2a2a;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #c0a582;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
  background: white;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #c0a582;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.8rem 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #c0a582;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  background: #c0a582;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 6px;
  font-size: 1.1rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background: #a58a62;
  }
`;

const MapSection = styled.div`
  margin: 4rem 0;
`;

const MapTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #2a2a2a;
  text-align: center;
  font-weight: 400;
`;

const MapPlaceholder = styled.div`
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
`;

const MapImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  display: block;
`;

const MapOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  padding: 1.5rem;
  text-align: center;
`;

const MapInfo = styled.div`
  h4 {
    margin-bottom: 0.5rem;
    color: #2a2a2a;
  }
  
  p {
    margin: 0.25rem 0;
    color: #666;
  }
`;

const FAQSection = styled.div`
  margin-top: 4rem;
  padding: 3rem;
  background: #f8f7f4;
  border-radius: 12px;
`;

const FAQTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: #2a2a2a;
  text-align: center;
  font-weight: 400;
`;

const FAQGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`;

const FAQItem = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 3px 15px rgba(0, 0, 0, 0.05);
`;

const FAQQuestion = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #2a2a2a;
  font-weight: 500;
`;

const FAQAnswer = styled.p`
  color: #666;
  line-height: 1.5;
`;