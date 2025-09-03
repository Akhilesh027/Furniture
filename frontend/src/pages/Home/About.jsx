import React from 'react';
import styled from 'styled-components';

const About = () => {
  return (
    <AboutUsContainer>
      <HeaderSection>
        <PageTitle>About Modelala Living: Redefining Modern Living</PageTitle>
        <IntroText>
          Welcome to Modelala Living, where we believe your home should be a perfect reflection of you—a sanctuary of comfort, a statement of style, and a testament to thoughtful living. We are more than just a modern furniture brand; we are your partner in creating spaces that tell your story.
        </IntroText>
      </HeaderSection>

      <ContentSection>
        <SectionTitle>Our Story: Where Passion Meets Purpose</SectionTitle>
        <Paragraph>
          Modelala Living was born from a simple yet powerful idea: that exceptional <strong>home design</strong> should be accessible, sustainable, and enduring. We noticed a gap between mass-produced furniture that lacked soul and high-end pieces that came with prohibitive price tags. We set out to bridge that gap.
        </Paragraph>
        <Paragraph>
          Driven by a passion for <strong>timeless design</strong> and an unwavering respect for true craftsmanship, we began our journey. Every piece in our collection is thoughtfully conceived to blend clean, modern lines with unparalleled comfort and functionality. We are dedicated to <strong>redefining the way you create a home</strong>—not just furnishing a house, but curating an environment that elevates your everyday life.
        </Paragraph>
      </ContentSection>

      <ContentSection>
        <SectionTitle>Our Craft: Elegance, Sustained</SectionTitle>
        <Paragraph>
          We are deeply committed to a better way of making furniture. For us, modern aesthetics must go hand-in-hand with mindful choices.
        </Paragraph>
        <UnorderedList>
          <ListItem>
            <strong>Design with Integrity:</strong> Our pieces are characterized by elegant simplicity, designed to be both beautiful and highly functional. We create versatile furniture that seamlessly integrates into your life.
          </ListItem>
          <ListItem>
            <strong>Sustainable Living as Standard:</strong> We proudly use ethically sourced wood, recycled metals, and low-VOC finishes. Our commitment to <strong>sustainable living</strong> is woven into every step.
          </ListItem>
          <ListItem>
            <strong>Lasting Quality, Meticulously Built:</strong> We never compromise on construction. Our focus on durability ensures that each piece is a lasting part of your home.
          </ListItem>
        </UnorderedList>
      </ContentSection>

      <ContentSection>
        <SectionTitle>Our Promise: An Unmatched Experience</SectionTitle>
        <Paragraph>
          Your satisfaction is the core of our mission. We strive to make the journey of furnishing your home inspiring, straightforward, and rewarding.
        </Paragraph>
        <UnorderedList>
          <ListItem><strong>Customer-Centric Journey:</strong> From browsing to delivery, we prioritize your experience.</ListItem>
          <ListItem><strong>Accessible Elegance:</strong> We deliver heirloom-quality <strong>modern furniture</strong> at honest, affordable prices.</ListItem>
          <ListItem><strong>A Home You Love:</strong> We are here to help you build a home that truly reflects your unique lifestyle.</ListItem>
        </UnorderedList>
      </ContentSection>

      <VisionMissionSection>
        <VisionMissionBox>
          <h3>Our Vision</h3>
          <p>To inspire and empower everyone to create beautiful, functional, and sustainable living spaces that tell their unique story.</p>
        </VisionMissionBox>
        <VisionMissionBox>
          <h3>Our Mission</h3>
          <p>To redefine modern living by designing and crafting high-quality, elegant, and affordable furniture through innovative techniques and sustainable practices, all while delivering an exceptional customer experience.</p>
        </VisionMissionBox>
      </VisionMissionSection>

      <CtaSection>
        <ClosingStatement>Thank you for choosing Modelala Living. We are honored to be a part of your story.</ClosingStatement>
        <CtaButtonContainer>
          <PrimaryButton>Explore Our Collection</PrimaryButton>
          <SecondaryButton>Read Our Blog</SecondaryButton>
          <SecondaryButton>Contact Us</SecondaryButton>
        </CtaButtonContainer>
      </CtaSection>
    </AboutUsContainer>
  );
};

export default About;

// ===== STYLED COMPONENTS =====
// All styles are now defined in the same file.

const AboutUsContainer = styled.article`
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
  color: #333;
  line-height: 1.6;
  margin-top:40px
`;

const HeaderSection = styled.section`
  margin-bottom: 3rem;
  text-align: center;
`;

const PageTitle = styled.h1`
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
  max-width: 800px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ContentSection = styled.section`
  margin: 3rem 0;
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #2a2a2a;
  font-weight: 400;
  border-left: 4px solid #c0a582;
  padding-left: 1rem;
`;

const Paragraph = styled.p`
  margin-bottom: 1.5rem;
`;

const UnorderedList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
`;

const ListItem = styled.li`
  margin-bottom: 1rem;
  padding-left: 1.5rem;
  position: relative;

  &:before {
    content: '•';
    color: #c0a582;
    font-weight: bold;
    display: inline-block;
    width: 1em;
    margin-left: -1em;
    position: absolute;
    left: 0;
  }
`;

const VisionMissionSection = styled.section`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin: 4rem 0;
  padding: 2rem;
  background-color: #f8f7f4;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const VisionMissionBox = styled.div`
  h3 {
    font-size: 1.3rem;
    color: #2a2a2a;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }
  p {
    margin: 0;
    color: #666;
  }
`;

const CtaSection = styled.section`
  text-align: center;
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid #eee;
`;

const ClosingStatement = styled.p`
  font-size: 1.1rem;
  font-style: italic;
  margin-bottom: 2rem;
`;

const CtaButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
  }
`;

// Define two separate button styles instead of a conditional one to simplify
const BaseButton = styled.button`
  padding: 0.9rem 1.8rem;
  border-radius: 0;
  cursor: pointer;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: all 0.3s ease;
`;

const PrimaryButton = styled(BaseButton)`
  background: #c0a582;
  color: white;
  border: 1px solid #c0a582;

  &:hover {
    background: #a58a62;
    border-color: #a58a62;
  }
`;

const SecondaryButton = styled(BaseButton)`
  background: transparent;
  color: #c0a582;
  border: 1px solid #c0a582;

  &:hover {
    background: #c0a582;
    color: white;
  }
`;