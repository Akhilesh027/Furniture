import React from 'react';
import styled from 'styled-components';

const Services = () => {
  // Example data - can be moved to a separate file or fetched from a CMS
  const servicesData = [
    {
      id: 1,
      title: "Interior Design Consultation",
      description: "Our design experts work with you to create a cohesive look that reflects your personal style and maximizes your space's potential.",
      icon: "🎨", // Replace with an actual icon library or image
      features: ["Personalized Style Assessment", "Space Planning & Layout", "Color Scheme Curation", "3D Visualization Preview"]
    },
    {
      id: 2,
      title: "Custom Furniture Crafting",
      description: "Bespoke pieces tailored to your exact specifications, dimensions, and aesthetic preferences, handmade by our skilled artisans.",
      icon: "🔨",
      features: ["Tailored Dimensions", "Material Selection", "Finishing Options", "Direct Collaboration"]
    },
    {
      id: 3,
      title: "Sustainable Sourcing",
      description: "Transparent and ethical procurement of materials, ensuring every piece supports environmental responsibility and sustainable living.",
      icon: "🌿",
      features: ["FSC-Certified Woods", "Recycled Materials", "Local Sourcing", "Eco-Friendly Finishes"]
    },
    {
      id: 4,
      title: "White Glove Delivery & Assembly",
      description: "A stress-free delivery experience. We assemble, place, and remove all packaging, leaving you to simply enjoy your new space.",
      icon: "📦",
      features: ["In-Home Delivery", "Professional Assembly", "Placement & Styling", "Package Removal"]
    },
    {
      id: 5,
      title: "After-Sales Care & Warranty",
      description: "Comprehensive protection and support for your investment, with extended warranties and easy-to-access repair services.",
      icon: "🔧",
      features: ["10-Year Craftsmanship Warranty", "Easy Repair Services", "Care & Maintenance Guide", "Dedicated Support Line"]
    },
    {
      id: 6,
      title: "Trade & Commercial Programs",
      description: "Specialized services and pricing for interior designers, architects, and businesses furnishing commercial spaces.",
      icon: "🏢",
      features: ["Trade Discounts", "Project Management", "Bulk Order Pricing", "Dedicated Account Manager"]
    }
  ];

  return (
    <ServicesContainer id="services">
      <HeaderSection>
        <PageTitle>Our Services</PageTitle>
        <IntroText>
          At Modelala Living, we offer more than just modern furniture. We provide a complete ecosystem of services designed to bring your vision to life, ensuring a seamless journey from concept to completion.
        </IntroText>
      </HeaderSection>

      <ServicesGrid>
        {servicesData.map((service) => (
          <ServiceCard key={service.id}>
            <IconContainer>
              {service.icon}
            </IconContainer>
            <ServiceTitle>{service.title}</ServiceTitle>
            <ServiceDescription>{service.description}</ServiceDescription>
            <FeaturesList>
              {service.features.map((feature, index) => (
                <FeatureItem key={index}>{feature}</FeatureItem>
              ))}
            </FeaturesList>
            <LearnMoreButton>Learn More</LearnMoreButton>
          </ServiceCard>
        ))}
      </ServicesGrid>

      <CtaSection>
        <CtaTitle>Ready to Transform Your Space?</CtaTitle>
        <CtaText>Get in touch with our team to discuss your project and how we can help you create a home that truly reflects your lifestyle.</CtaText>
        <CtaButtonContainer>
          <PrimaryButton>Book a Consultation</PrimaryButton>
          <SecondaryButton>View Our Portfolio</SecondaryButton>
        </CtaButtonContainer>
      </CtaSection>
    </ServicesContainer>
  );
};

export default Services;

// ===== STYLED COMPONENTS =====
const ServicesContainer = styled.section`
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

const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  margin-bottom: 4rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

const ServiceCard = styled.div`
  background: white;
  padding: 2.5rem;
  border-radius: 12px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.12);
  }
`;

const IconContainer = styled.div`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
`;

const ServiceTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #2a2a2a;
  font-weight: 500;
  text-align: center;
`;

const ServiceDescription = styled.p`
  color: #666;
  margin-bottom: 1.5rem;
  line-height: 1.6;
  flex-grow: 1;
`;

const FeaturesList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 2rem 0;
`;

const FeatureItem = styled.li`
  margin-bottom: 0.5rem;
  padding-left: 1.5rem;
  position: relative;
  color: #555;

  &:before {
    content: '✓';
    color: #c0a582;
    font-weight: bold;
    display: inline-block;
    width: 1em;
    margin-left: -1.5em;
    position: absolute;
    left: 0;
  }
`;

const LearnMoreButton = styled.button`
  background: transparent;
  color: #c0a582;
  border: 2px solid #c0a582;
  padding: 0.8rem 1.5rem;
  border-radius: 0;
  cursor: pointer;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  margin-top: auto;
  align-self: center;

  &:hover {
    background: #c0a582;
    color: white;
  }
`;

const CtaSection = styled.div`
  text-align: center;
  padding: 3rem 2rem;
  background: #f8f7f4;
  border-radius: 12px;
`;

const CtaTitle = styled.h3`
  font-size: 1.8rem;
  margin-bottom: 1rem;
  color: #2a2a2a;
`;

const CtaText = styled.p`
  color: #666;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CtaButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const BaseButton = styled.button`
  padding: 1rem 2rem;
  border-radius: 0;
  cursor: pointer;
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  font-weight: 500;
`;

const PrimaryButton = styled(BaseButton)`
  background: #c0a582;
  color: white;
  border: 2px solid #c0a582;

  &:hover {
    background: #a58a62;
    border-color: #a58a62;
  }
`;

const SecondaryButton = styled(BaseButton)`
  background: transparent;
  color: #c0a582;
  border: 2px solid #c0a582;

  &:hover {
    background: #c0a582;
    color: white;
  }
`;