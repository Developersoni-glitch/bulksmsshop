const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, '..', 'resources', 'js', 'Pages');

const pages = [
    { name: 'RcsBusinessMessaging', title: 'RCS Business Messaging', desc: 'Rich Communication Services (RCS) messaging solutions for modern business communication with rich media, read receipts, and interactive elements.' },
    { name: 'SmsSolution', title: 'SMS Solution', desc: 'Reliable bulk SMS services to reach your customers instantly across the globe with high delivery rates and real-time tracking.' },
    { name: 'VoiceSolutions', title: 'Voice Solutions', desc: 'Scalable voice and call solutions including IVR, click-to-call, and voice broadcasting for enhanced customer engagement.' },
    { name: 'EmailSolutions', title: 'Email Solutions', desc: 'Enterprise email marketing and transactional email services with advanced analytics, templates, and deliverability optimization.' },
    { name: 'WhatsappSolutions', title: 'WhatsApp Solutions', desc: 'WhatsApp Business API solutions for automated notifications, customer support, and rich conversational commerce.' },
    { name: 'LocalSeoServices', title: 'Local SEO Services', desc: 'Dominate local search results with optimized Google Business Profiles, local citations, and geo-targeted content strategies.' },
    { name: 'ECommerceSeo', title: 'E-Commerce SEO', desc: 'Specialized SEO strategies for online stores to improve product visibility, organic traffic, and conversion rates.' },
    { name: 'SemServices', title: 'SEM Services', desc: 'Search Engine Marketing campaigns that drive instant visibility and qualified traffic through paid search strategies.' },
    { name: 'SmoServices', title: 'SMO Services', desc: 'Social Media Optimization to build brand awareness, engage audiences, and grow your presence across all major platforms.' },
    { name: 'FacebookMarketingServices', title: 'Facebook Marketing Services', desc: 'Targeted Facebook advertising and page management to reach billions of users with precision demographic targeting.' },
    { name: 'YoutubeMarketingServices', title: 'Youtube Marketing Services', desc: 'Video marketing strategies, channel optimization, and YouTube advertising to grow your subscriber base and views.' },
    { name: 'PpcServices', title: 'PPC Services', desc: 'Pay-Per-Click management across Google Ads and social platforms to maximize ROI and lower acquisition costs.' },
    { name: 'OrmServices', title: 'ORM Services', desc: 'Online Reputation Management to protect and enhance your brand image across review sites, social media, and search results.' },
    { name: 'PhpWebsiteDesignDevelopment', title: 'PHP Website Design & Development', desc: 'Custom PHP web development with modern frameworks to build fast, secure, and scalable websites tailored to your business.' },
    { name: 'ECommerceWebsiteDesignDevelopmentServices', title: 'E-Commerce Website Design & Development', desc: 'End-to-end e-commerce solutions with secure payment gateways, inventory management, and conversion-focused UX design.' },
    { name: 'PsdToHtmlConversionServices', title: 'PSD to HTML Conversion', desc: 'Pixel-perfect PSD to HTML conversion with clean, semantic markup and cross-browser compatibility.' },
    { name: 'PsdToBootstrapConversionServices', title: 'PSD to Bootstrap Conversion', desc: 'Responsive PSD to Bootstrap conversion using the latest framework versions for mobile-first designs.' },
    { name: 'PsdToWordpressConversionServices', title: 'PSD to WordPress Conversion', desc: 'Custom PSD to WordPress theme development with easy-to-manage admin panels and plugin integrations.' },
    { name: 'PsdToHtml5ConversionServices', title: 'PSD to HTML5 Conversion', desc: 'Modern PSD to HTML5 conversion leveraging semantic elements, CSS3 animations, and optimized performance.' },
    { name: 'SketchToHtmlConversionServices', title: 'Sketch to HTML Conversion', desc: 'Accurate Sketch to HTML conversion preserving your design vision with responsive and interactive implementations.' },
    { name: 'Comingsoon', title: 'Coming Soon', desc: 'This exciting new feature is under development. Stay tuned for updates on our upcoming solutions.' },
    { name: 'DigitalizationOfDocument', title: 'Digitalization of Document', desc: 'Transform paper documents into digital assets with OCR, cloud storage integration, and secure document management workflows.' },
    { name: 'RetailMarketing', title: 'Retail Marketing', desc: 'Data-driven retail marketing strategies to drive foot traffic, boost sales, and enhance customer loyalty programs.' },
    { name: 'TargetMarketing', title: 'Target Marketing', desc: 'Precision target marketing using customer segmentation and behavioral data to deliver personalized campaigns.' },
    { name: 'LeadGeneration', title: 'Lead Generation', desc: 'Comprehensive lead generation services across channels to fill your sales pipeline with qualified prospects.' },
    { name: 'About', title: 'About Us', desc: 'Learn about G Tech Web Marketing, our mission, values, and the team driving digital innovation since 2009.' },
    { name: 'Technologies', title: 'Technologies', desc: 'Explore the cutting-edge technologies and tools we use to deliver world-class digital solutions for our clients.' },
    { name: 'Lifeatgtech', title: 'Life @ Gtech', desc: 'Discover our culture, work environment, and what makes G Tech a great place to build your career.' },
    { name: 'Team', title: 'Our Team', desc: 'Meet the talented professionals behind G Tech who bring creativity, expertise, and passion to every project.' },
    { name: 'Blog', title: 'Blog', desc: 'Insights, trends, and expert advice on digital marketing, web development, and business growth strategies.' },
    { name: 'Ourproject', title: 'Our Projects', desc: 'Explore our portfolio of successful projects across industries showcasing our expertise and results.' },
    { name: 'TopSeoCompaniesDubai', title: 'Top SEO Companies Dubai', desc: 'Leading SEO services in Dubai to help your business rank higher and dominate the UAE digital landscape.' },
    { name: 'TopSeoCompaniesCanada', title: 'Top SEO Companies Canada', desc: 'Expert SEO solutions tailored for the Canadian market to improve rankings and drive organic growth.' },
];

pages.forEach((p) => {
    const content = `import PageLayout from '@/Components/PageLayout';

export default function ${p.name}() {
    return (
        <PageLayout title="${p.title}">
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            ${p.title}
                        </h1>
                        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-8"></div>
                        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            ${p.desc}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mt-16">
                        <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">Expert Strategy</h3>
                            <p className="text-gray-600 text-sm">Tailored solutions designed to meet your unique business objectives and market demands.</p>
                        </div>
                        <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">Result Driven</h3>
                            <p className="text-gray-600 text-sm">Data-backed approaches that focus on measurable outcomes and continuous improvement.</p>
                        </div>
                        <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:shadow-lg transition">
                            <h3 className="text-xl font-semibold mb-3 text-gray-900">24/7 Support</h3>
                            <p className="text-gray-600 text-sm">Dedicated team available around the clock to ensure seamless operations and success.</p>
                        </div>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
`;
    fs.writeFileSync(path.join(pagesDir, `${p.name}.jsx`), content);
    console.log(`Created ${p.name}.jsx`);
});

console.log('All pages generated successfully!');