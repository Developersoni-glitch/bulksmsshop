import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useEffect, useState, useRef } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import TestimonialsCarousel from '@/Components/TestimonialsCarousel';

import StrategyGuide from '@/Components/StrategyGuide';
import NewsletterSignup from '@/Components/NewsletterSignup';
import "swiper/css";
import "swiper/css/navigation";
import TemplateGallery from '@/Components/TemplateGallery';
import ParticleHero from '@/Components/ParticleHero';
import FeaturesGrid from '@/Components/FeaturesGrid';
import AnalyticsDashboard from '@/Components/AnalyticsDashboard';
import EmailBuilder from '@/Components/EmailBuilder';

export default function EmailSolutions() {
    const templateSwiperRef = useRef(null);
    const [subject, setSubject] = useState('Welcome to GTech Email');
    const [selectedTemplate, setSelectedTemplate] = useState(null);

    const [deviceView, setDeviceView] = useState('desktop'); // 'desktop' | 'mobile'
    const [content, setContent] = useState(`
    <div style="max-width: 600px; margin: 0 auto; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">
      <h2 style="color: #1f2937; font-size: 28px; margin-bottom: 20px;">Hello <strong style="color: #7c3aed;">{{firstName}}</strong>!</h2>
      <p style="color: #6b7280; line-height: 1.7; font-size: 16px; margin-bottom: 24px;">
        Welcome aboard! You're now ready to send amazing campaigns.
      </p>
      <img src="/assets/img/email.png" alt="Email Marketing" style="width: 100%; height: auto; border-radius: 12px; margin-bottom: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);" />
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 16px; text-align: center; margin: 24px 0;">
        <a href="#" style="background: white; color: #1f2937; padding: 16px 32px; border-radius: 50px; text-decoration: none; font-weight: 700; font-size: 16px; display: inline-block; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
          Create First Campaign
        </a>
      </div>
      <p style="color: #9ca3af; font-size: 14px; text-align: center;">
        GTech Email • Unsubscribe • Preferences
      </p>
    </div>
  `);



   

    return (
        <PageLayout title="Email Solutions - BULK SMS SHOP">

            <ParticleHero />


            <FeaturesGrid />


            <AnalyticsDashboard />
            <EmailBuilder />




            <TemplateGallery onTemplateSelect={(template) => {
                setSelectedTemplate(template.title);
            }} />


            <TestimonialsCarousel />



            <StrategyGuide />
            <NewsletterSignup />

        </PageLayout>
    );
}