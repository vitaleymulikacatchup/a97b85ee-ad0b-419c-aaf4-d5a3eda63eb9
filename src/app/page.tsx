"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import { Star, Sparkles, Bed, MessageCircle, BookOpen } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          navItems={[
            { name: "Rooms", id: "rooms" },
            { name: "Amenities", id: "amenities" },
            { name: "Gallery", id: "gallery" },
            { name: "Reviews", id: "reviews" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Grandeur Hotel"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Experience Luxury Redefined"
          description="Immerse yourself in unparalleled elegance and comfort at Grandeur Hotel, where every detail is crafted for your perfect stay."
          tag="5-Star Luxury"
          tagIcon={Star}
          buttons={[
            { text: "Book Now", href: "contact" },
            { text: "Explore Rooms", href: "rooms" }
          ]}
          imageSrc="https://images.pexels.com/photos/15072143/pexels-photo-15072143.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Grandeur Hotel elegant exterior facade"
          imagePosition="right"
        />
      </div>

      <div id="amenities" data-section="amenities">
        <FeatureCardThree
          title="World-Class Amenities"
          description="Discover exceptional facilities designed to enhance every moment of your stay"
          tag="Facilities"
          tagIcon={Sparkles}
          features={[
            {
              id: "01",
              title: "Luxury Spa & Wellness",
              description: "Rejuvenate your body and mind in our award-winning spa featuring premium treatments and state-of-the-art facilities",
              imageSrc: "https://images.pexels.com/photos/6957079/pexels-photo-6957079.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Luxury spa and wellness center"
            },
            {
              id: "02",
              title: "Fine Dining Restaurant",
              description: "Experience culinary excellence with our world-renowned chef's exquisite creations in an elegant atmosphere",
              imageSrc: "https://images.pexels.com/photos/2291636/pexels-photo-2291636.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Fine dining restaurant interior"
            },
            {
              id: "03",
              title: "Fitness & Recreation",
              description: "Stay active with our fully equipped fitness center, yoga studio, and indoor swimming pool open 24/7",
              imageSrc: "https://images.pexels.com/photos/7031706/pexels-photo-7031706.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Modern fitness center equipment"
            },
            {
              id: "04",
              title: "Rooftop Pool & Lounge",
              description: "Unwind at our stunning rooftop infinity pool with panoramic city views and premium poolside service",
              imageSrc: "https://images.pexels.com/photos/10563314/pexels-photo-10563314.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Rooftop infinity pool with city views"
            }
          ]}
        />
      </div>

      <div id="rooms" data-section="rooms">
        <ProductCardOne
          title="Elegant Accommodations"
          description="Choose from our thoughtfully designed rooms and suites, each offering comfort and sophistication"
          tag="Room Types"
          tagIcon={Bed}
          products={[
            {
              id: "deluxe",
              name: "Deluxe King Room",
              price: "$299/night",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Deluxe king room interior"
            },
            {
              id: "suite",
              name: "Executive Suite",
              price: "$599/night",
              imageSrc: "https://images.pexels.com/photos/8089070/pexels-photo-8089070.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Executive suite living area"
            },
            {
              id: "presidential",
              name: "Presidential Suite",
              price: "$1299/night",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Presidential suite luxury interior"
            }
          ]}
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardOne
          title="What Our Guests Say"
          description="Hear from travelers who have experienced the exceptional hospitality at Grandeur Hotel"
          tag="Reviews"
          tagIcon={MessageCircle}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "Business Executive",
              company: "Fortune 500 Company",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/7252253/pexels-photo-7252253.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Sarah Johnson, satisfied hotel guest"
            },
            {
              id: "2",
              name: "Michael & Emma Chen",
              role: "Anniversary Travelers",
              company: "Celebrating 10 Years",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/3727541/pexels-photo-3727541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Michael and Emma Chen, happy couple"
            },
            {
              id: "3",
              name: "David Rodriguez",
              role: "International Consultant",
              company: "Global Solutions Inc",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/9198189/pexels-photo-9198189.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "David Rodriguez, business traveler"
            },
            {
              id: "4",
              name: "The Wilson Family",
              role: "Vacation Travelers",
              company: "Family of Four",
              rating: 5,
              imageSrc: "https://images.pexels.com/photos/28347476/pexels-photo-28347476.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Wilson family, happy hotel guests"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about your stay at Grandeur Hotel"
          faqs={[
            {
              id: "1",
              title: "What time is check-in and check-out?",
              content: "Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request and subject to availability."
            },
            {
              id: "2",
              title: "Do you offer airport transportation?",
              content: "Yes, we provide complimentary airport shuttle service. Please contact our concierge at least 24 hours in advance to arrange pickup."
            },
            {
              id: "3",
              title: "Are pets allowed at the hotel?",
              content: "We welcome well-behaved pets in designated pet-friendly rooms. A pet fee of $50 per night applies, and advance notice is required."
            },
            {
              id: "4",
              title: "What dining options are available?",
              content: "We feature a fine dining restaurant, casual café, rooftop bar, and 24-hour room service. Our restaurant serves breakfast, lunch, and dinner daily."
            },
            {
              id: "5",
              title: "Is there a fitness center and pool?",
              content: "Yes, our fitness center is open 24/7 and includes modern equipment. The rooftop infinity pool and indoor pool are available daily from 6:00 AM to 10:00 PM."
            }
          ]}
          textPosition="left"
        />
      </div>

      <div id="blog" data-section="blog">
        <BlogCardTwo
          title="Travel Insights & Tips"
          description="Discover helpful travel advice and local recommendations from our hospitality experts"
          tag="Blog"
          tagIcon={BookOpen}
          blogs={[
            {
              id: "1",
              tags: ["Travel Tips", "Luxury"],
              title: "The Art of Luxury Travel: Making Every Trip Memorable",
              excerpt: "Discover insider secrets to elevating your travel experience and creating unforgettable memories during your stay",
              imageSrc: "https://images.pexels.com/photos/5371486/pexels-photo-5371486.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Luxury hotel concierge service",
              authorName: "Isabella Martinez",
              date: "15 Jan 2025"
            },
            {
              id: "2",
              tags: ["Local Guide", "Attractions"],
              title: "Hidden Gems: Your Complete City Guide",
              excerpt: "Explore the best local attractions, restaurants, and cultural experiences just minutes from Grandeur Hotel",
              imageSrc: "https://images.pexels.com/photos/5225261/pexels-photo-5225261.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "City attractions and tourism guide",
              authorName: "James Thompson",
              date: "12 Jan 2025"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Plan Your Perfect Stay"
          description="Ready to experience luxury? Contact us to make a reservation or inquire about our exclusive packages and services."
          inputs={[
            { name: "name", type: "text", placeholder: "Full Name", required: true },
            { name: "email", type: "email", placeholder: "Email Address", required: true },
            { name: "phone", type: "tel", placeholder: "Phone Number", required: false },
            { name: "checkin", type: "date", placeholder: "Check-in Date", required: true },
            { name: "checkout", type: "date", placeholder: "Check-out Date", required: true }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us about your preferences, special requests, or any questions you may have...",
            rows: 4,
            required: false
          }}
          buttonText="Submit Inquiry"
          imageSrc="https://images.pexels.com/photos/14776799/pexels-photo-14776799.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Grandeur Hotel elegant entrance"
          mediaPosition="right"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseReveal
          columns={[
            {
              title: "Hotel",
              items: [
                { label: "Rooms & Suites", href: "rooms" },
                { label: "Amenities", href: "amenities" },
                { label: "Dining", href: "amenities" },
                { label: "Events", href: "contact" }
              ]
            },
            {
              title: "Services",
              items: [
                { label: "Concierge", href: "contact" },
                { label: "Spa Bookings", href: "contact" },
                { label: "Transportation", href: "contact" },
                { label: "Business Center", href: "contact" }
              ]
            },
            {
              title: "Contact",
              items: [
                { label: "Reservations", href: "contact" },
                { label: "Guest Services", href: "contact" },
                { label: "Location", href: "contact" },
                { label: "Careers", href: "https://careers.grandeurhotel.com" }
              ]
            }
          ]}
          copyrightText="© 2025 | Grandeur Hotel"
        />
      </div>
    </ThemeProvider>
  );
}