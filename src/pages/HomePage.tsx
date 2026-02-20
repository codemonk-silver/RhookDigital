import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, BarChart3, Users, Target, Zap, CheckCircle2, 
  Play, ChevronDown, TrendingUp, Award, Globe, Shield,
  Sparkles, ArrowUpRight, MousePointer2, Layers, LineChart,
  Mail, Phone, MapPin, Clock, Star, Quote, Menu, X
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { INITIAL_SERVICES } from '../data/services';
import { INITIAL_CASE_STUDIES } from '../data/caseStudies';
import type { Service, CaseStudy } from '../types';

// Animation hook
const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.disconnect();
      }
    }, { threshold: 0.1, ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isIntersecting] as const;
};

// Animated Section Component
const AnimatedSection: React.FC<{ 
  children: React.ReactNode; 
  className?: string; 
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}> = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const [ref, isVisible] = useIntersectionObserver();

  const directionClasses = {
    up: 'translate-y-12',
    down: '-translate-y-12',
    left: 'translate-x-12',
    right: '-translate-x-12'
  };

  return (
    <div 
      ref={ref}
      className={`transition-all duration-1000 ease-out ${className} ${
        isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${directionClasses[direction]}`
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Floating Element with Mouse Parallax
const FloatingElement: React.FC<{ 
  children: React.ReactNode; 
  className?: string;
  intensity?: number;
}> = ({ children, className = '', intensity = 20 }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!elementRef.current) return;
      const rect = elementRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const x = (e.clientX - centerX) / intensity;
      const y = (e.clientY - centerY) / intensity;
      setPosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [intensity]);

  return (
    <div 
      ref={elementRef}
      className={`transition-transform duration-200 ease-out ${className}`}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
    >
      {children}
    </div>
  );
};

// Counter Animation
const AnimatedCounter: React.FC<{ end: number; suffix?: string; prefix?: string }> = ({ 
  end, suffix = '', prefix = '' 
}) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useIntersectionObserver();

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number;
    const duration = 2000;
    
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isVisible, end]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
};

// Service Card with Hover Effects
const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const icons: Record<string, React.ReactNode> = {
    'SEO': <Globe className="w-8 h-8" />,
    'Social Media': <Users className="w-8 h-8" />,
    'Paid Ads': <Target className="w-8 h-8" />,
    'Email Marketing': <Mail className="w-8 h-8" />,
    'Branding': <Layers className="w-8 h-8" />,
    'Analytics': <LineChart className="w-8 h-8" />
  };

  return (
    <Link 
      to={`/services/${service.id}`}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-500 ${
        isHovered ? 'shadow-2xl shadow-blue-500/10 -translate-y-2 border-blue-500/50' : 'shadow-lg'
      }`}>
        {/* Background Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 transition-opacity duration-500 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`} />
        
        {/* Number Badge */}
        <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sm font-bold text-slate-400 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:scale-110">
          0{index + 1}
        </div>

        {/* Icon */}
        <div className={`relative w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 ${
          isHovered ? 'bg-blue-600 text-white scale-110 rotate-3' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'
        }`}>
          {icons[service.category] || <Zap className="w-8 h-8" />}
          
          {/* Sparkle Effect */}
          <div className={`absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center transition-all duration-300 ${
            isHovered ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
          }`}>
            <Sparkles className="w-3 h-3 text-white" />
          </div>
        </div>

        {/* Content */}
        <h3 className="relative text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {service.title}
        </h3>
        <p className="relative text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
          {service.shortDescription}
        </p>

        {/* Tools */}
        <div className="relative flex flex-wrap gap-2 mb-6">
          {service.tools.slice(0, 3).map((tool, i) => (
            <span 
              key={tool} 
              className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-medium text-slate-600 dark:text-slate-400"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {tool}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="relative flex items-center gap-2 text-blue-600 font-semibold group-hover:gap-4 transition-all">
          <span>Learn More</span>
          <ArrowRight className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-2' : ''}`} />
        </div>
      </div>
    </Link>
  );
};

// Case Study Card
const FeaturedCaseStudy: React.FC<{ caseStudy: CaseStudy; reversed?: boolean }> = ({ caseStudy, reversed }) => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div 
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-[2.5rem] overflow-hidden bg-white dark:bg-slate-900 shadow-2xl ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      } transition-all duration-1000`}
    >
      {/* Image Side */}
      <div className={`relative h-80 lg:h-auto overflow-hidden ${reversed ? 'lg:order-2' : ''}`}>
        <img 
          src={caseStudy.clientLogo.replace('100/', '600/')} 
          alt={caseStudy.clientName}
          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-slate-900/80" />
        
        {/* Floating Stats */}
        <div className="absolute bottom-6 left-6 right-6 lg:bottom-auto lg:top-1/2 lg:-translate-y-1/2 lg:left-auto lg:right-6 flex flex-wrap gap-3">
          {caseStudy.results.map((result, idx) => (
            <div 
              key={idx}
              className="bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3 rounded-2xl shadow-lg transform hover:scale-105 transition-transform"
            >
              <div className="flex items-center gap-1 text-emerald-600 font-bold text-xl">
                <TrendingUp className="w-5 h-5" />
                {result.value}
              </div>
              <div className="text-xs text-slate-500 font-medium">{result.metric}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content Side */}
      <div className={`p-8 lg:p-12 flex flex-col justify-center ${reversed ? 'lg:order-1' : ''}`}>
        <div className="flex items-center gap-3 mb-6">
          <img src={caseStudy.clientLogo} alt="" className="w-12 h-12 rounded-xl shadow-lg" />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">{caseStudy.industry}</span>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{caseStudy.clientName}</h3>
          </div>
        </div>

        <blockquote className="relative mb-8">
          <Quote className="absolute -top-4 -left-2 w-8 h-8 text-blue-200 dark:text-blue-900" />
          <p className="text-lg text-slate-700 dark:text-slate-300 italic pl-6 border-l-2 border-blue-600">
            {caseStudy.testimonial.quote}
          </p>
        </blockquote>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
            {caseStudy.testimonial.author[0]}
          </div>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">{caseStudy.testimonial.author}</p>
            <p className="text-sm text-slate-500">{caseStudy.testimonial.role}</p>
          </div>
        </div>

        <Link 
          to={`/case-studies/${caseStudy.id}`}
          className="inline-flex items-center gap-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-full font-bold hover:shadow-xl hover:shadow-blue-500/20 transition-all hover:-translate-y-0.5 w-fit"
        >
          View Case Study <ArrowUpRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
};

// Process Step
const ProcessStep: React.FC<{ 
  step: number; 
  title: string; 
  description: string; 
  icon: React.ReactNode;
  delay: number;
}> = ({ step, title, description, icon, delay }) => {
  const [ref, isVisible] = useIntersectionObserver();

  return (
    <div 
      ref={ref}
      className={`relative group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} transition-all duration-700`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Connection Line */}
      {step < 3 && (
        <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-blue-300 transform -translate-x-8" />
      )}
      
      <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2">
        {/* Step Number */}
        <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-110 transition-transform">
          {step}
        </div>

        {/* Icon */}
        <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 mb-6 mt-4 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
          {icon}
        </div>

        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

// Testimonial Carousel
const TestimonialCarousel: React.FC = () => {
  const [active, setActive] = useState(0);
  const testimonials = [
    {
      quote: "Nexus Digital transformed our online presence completely. The ROI we've seen is beyond anything we expected.",
      author: "Sarah Chen",
      role: "CEO, TechFlow Solutions",
      image: "https://i.pravatar.cc/150?img=5",
      rating: 5
    },
    {
      quote: "Their data-driven approach helped us reduce acquisition costs by 60% while scaling revenue. Truly exceptional.",
      author: "Marcus Johnson",
      role: "CMO, Urban Retail",
      image: "https://i.pravatar.cc/150?img=11",
      rating: 5
    },
    {
      quote: "The team's expertise in paid media is unmatched. They became a true extension of our marketing department.",
      author: "Emily Rodriguez",
      role: "VP Marketing, HealthFirst",
      image: "https://i.pravatar.cc/150?img=9",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden">
        <div 
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {testimonials.map((t, i) => (
            <div key={i} className="w-full flex-shrink-0 px-4">
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-12 shadow-2xl text-center relative overflow-hidden">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                
                <div className="relative">
                  {/* Stars */}
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <p className="text-2xl md:text-3xl text-slate-800 dark:text-slate-200 font-medium leading-relaxed mb-8">
                    "{t.quote}"
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <img src={t.image} alt={t.author} className="w-16 h-16 rounded-full object-cover ring-4 ring-blue-100 dark:ring-blue-900" />
                    <div className="text-left">
                      <p className="font-bold text-slate-900 dark:text-white text-lg">{t.author}</p>
                      <p className="text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-3 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-3 rounded-full transition-all duration-300 ${
              active === i ? 'bg-blue-600 w-12' : 'bg-slate-300 dark:bg-slate-700 w-3 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

// Main HomePage Component
export const HomePage: React.FC = () => {
  const { services, caseStudies, addService, addCaseStudy } = useStore();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);

  // Initialize data
  useEffect(() => {
    if (services.length === 0) INITIAL_SERVICES.forEach(addService);
    if (caseStudies.length === 0) INITIAL_CASE_STUDIES.forEach(addCaseStudy);
  }, []);

  // Mouse tracking for hero
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left - rect.width / 2) / 50,
        y: (e.clientY - rect.top - rect.height / 2) / 50
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const featuredCaseStudies = caseStudies.filter(c => c.featured).slice(0, 2);

  const processSteps = [
    { 
      icon: <Target className="w-8 h-8" />, 
      title: 'Discover', 
      description: 'Deep dive into your business, market position, and growth opportunities through comprehensive analysis.' 
    },
    { 
      icon: <Layers className="w-8 h-8" />, 
      title: 'Strategize', 
      description: 'Develop customized marketing roadmap with clear KPIs, timelines, and budget allocation.' 
    },
    { 
      icon: <Zap className="w-8 h-8" />, 
      title: 'Execute', 
      description: 'Implement campaigns with precision, leveraging cutting-edge tools and creative excellence.' 
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 overflow-x-hidden">
      {/* Hero Section - Immersive with Parallax */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900"
      >
        {/* Animated Background Layers */}
        <div className="absolute inset-0">
          {/* Gradient Orbs */}
          <div 
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/30 rounded-full blur-[120px] animate-pulse"
            style={{ transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)` }}
          />
          <div 
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] animate-pulse delay-1000"
            style={{ transform: `translate(${-mousePos.x * 1.5}px, ${-mousePos.y * 1.5}px)` }}
          />
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[150px]"
          />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 pt-32 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white/90 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-medium tracking-wide">Now Accepting Q1 2024 Clients</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                We Scale Brands With{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                    Data-Driven
                  </span>
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-blue-500/50" viewBox="0 0 200 9" fill="none">
                    <path d="M2.00025 6.99997C25.7509 9.37499 85.626 -3.87499 198 3.49999" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                  </svg>
                </span>{' '}
                Marketing
              </h1>

              {/* Subheadline */}
              <p className="text-xl text-slate-300 max-w-xl leading-relaxed">
                Full-service digital agency helping B2B and B2C companies acquire customers, 
                build authority, and drive measurable revenue growth.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact"
                  className="group relative inline-flex items-center justify-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-full font-bold text-lg overflow-hidden transition-all hover:shadow-2xl hover:shadow-white/25 hover:-translate-y-1"
                >
                  <span className="relative z-10">Start Your Project</span>
                  <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                
                <Link 
                  to="/case-studies"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-semibold text-white border border-white/30 backdrop-blur-sm hover:bg-white/10 transition-all"
                >
                  <Play className="w-5 h-5" fill="currentColor" />
                  View Our Work
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map((i) => (
                    <img 
                      key={i}
                      src={`https://i.pravatar.cc/100?img=${i + 20}`}
                      alt=""
                      className="w-10 h-10 rounded-full border-2 border-slate-900"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                    <span className="text-white font-bold ml-2">4.9</span>
                  </div>
                  <p className="text-slate-400 text-sm">from 200+ reviews</p>
                </div>
              </div>
            </div>

            {/* Right Content - Floating Cards */}
            <div className="hidden lg:block relative h-[600px]">
              {/* Main Dashboard Card */}
              <FloatingElement className="absolute top-0 right-0 w-80" intensity={30}>
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-emerald-400" />
                      <span className="text-white font-semibold">Revenue Growth</span>
                    </div>
                    <span className="text-emerald-400 text-sm font-bold">+147%</span>
                  </div>
                  <div className="h-32 bg-gradient-to-t from-emerald-500/20 to-transparent rounded-xl relative overflow-hidden">
                    <svg className="absolute bottom-0 left-0 right-0 h-24 w-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                      <path d="M0,80 Q50,60 100,70 T200,40 T300,20 L300,100 L0,100 Z" fill="url(#gradient)" />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </FloatingElement>

              {/* Stats Card */}
              <FloatingElement className="absolute top-48 left-0 w-72" intensity={25}>
                <div className="bg-white rounded-3xl p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Target className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-slate-500 text-sm">Conversion Rate</p>
                      <p className="text-2xl font-bold text-slate-900">4.8%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                    <TrendingUp className="w-4 h-4" />
                    <span>+23% vs last month</span>
                  </div>
                </div>
              </FloatingElement>

              {/* Notification Card */}
              <FloatingElement className="absolute bottom-20 right-10 w-64" intensity={35}>
                <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-2xl flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Campaign Live</p>
                    <p className="text-slate-400 text-xs">2 minutes ago</p>
                  </div>
                </div>
              </FloatingElement>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* Logo Strip - Infinite Scroll */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <p className="text-center text-sm font-semibold text-slate-500 uppercase tracking-widest">
            Trusted by Industry Leaders
          </p>
        </div>
        
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-50 dark:from-slate-900 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-50 dark:from-slate-900 to-transparent z-10" />
          
          <div className="flex gap-16 animate-marquee">
            {[...Array(2)].map((_, setIndex) => (
              <React.Fragment key={setIndex}>
                {['TechFlow', 'UrbanRetail', 'HealthFirst', 'GreenLeaf', 'CloudNine', 'DataPro', 'InnovateCo', 'FutureLabs'].map((name, i) => (
                  <div key={`${setIndex}-${i}`} className="flex items-center gap-3 flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold ${
                      ['bg-blue-500', 'bg-emerald-500', 'bg-rose-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-cyan-500', 'bg-indigo-500'][i]
                    }`}>
                      {name[0]}
                    </div>
                    <span className="text-lg font-bold text-slate-700 dark:text-slate-300">{name}</span>
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - Counter Animation */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {[
                { value: 50, suffix: 'M+', prefix: '$', label: 'Revenue Generated' },
                { value: 150, suffix: '+', label: 'Brands Scaled' },
                { value: 98, suffix: '%', label: 'Client Retention' },
                { value: 4.9, suffix: 'x', label: 'Avg. ROAS' }
              ].map((stat, idx) => (
                <div key={idx} className="text-center group">
                  <div className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
                    {stat.prefix}<AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-slate-500 font-medium uppercase tracking-wider text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Section - Bento Grid */}
      <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 text-sm font-semibold mb-6">
                <Sparkles className="w-4 h-4" />
                Our Services
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
                Full-Funnel Marketing Solutions
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                From awareness to conversion, we optimize every touchpoint of your customer journey.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service, idx) => (
              <AnimatedSection key={service.id} delay={idx * 100}>
                <ServiceCard service={service} index={idx} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-800" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=2000')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-blue-300 font-semibold uppercase tracking-widest text-sm">Our Process</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
                How We Drive Results
              </h2>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                A proven methodology refined across 150+ client engagements.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processSteps.map((step, idx) => (
              <ProcessStep 
                key={idx}
                step={idx + 1}
                title={step.title}
                description={step.description}
                icon={step.icon}
                delay={idx * 150}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">Case Studies</span>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-4">
                  Proven Results
                </h2>
              </div>
              <Link 
                to="/case-studies"
                className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group"
              >
                View All Cases 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>

          <div className="space-y-12">
            {featuredCaseStudies.map((study, idx) => (
              <FeaturedCaseStudy 
                key={study.id} 
                caseStudy={study} 
                reversed={idx % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">Testimonials</span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-4">
                What Our Clients Say
              </h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <TestimonialCarousel />
          </AnimatedSection>
        </div>
      </section>

      {/* Why Choose Us - Feature Grid */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2.5rem] blur-2xl opacity-20" />
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                  alt="Team collaboration" 
                  className="relative rounded-[2rem] shadow-2xl"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                      <Award className="w-7 h-7 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-slate-900 dark:text-white">#1</p>
                      <p className="text-slate-500 text-sm">Marketing Agency 2023</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={200}>
              <span className="text-blue-600 font-semibold uppercase tracking-widest text-sm">Why Nexus</span>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-6">
                The Nexus Difference
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                We combine strategic thinking with creative execution to deliver measurable business outcomes.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <Shield className="w-6 h-6" />, title: 'Data-First Approach', desc: 'Every decision backed by analytics and market research' },
                  { icon: <Users className="w-6 h-6" />, title: 'Dedicated Team', desc: 'Senior strategists assigned to every account' },
                  { icon: <Clock className="w-6 h-6" />, title: 'Agile Execution', desc: 'Rapid testing and iteration for optimal results' },
                  { icon: <LineChart className="w-6 h-6" />, title: 'Transparent Reporting', desc: 'Real-time dashboards and monthly business reviews' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <AnimatedSection>
          <div className="max-w-5xl mx-auto relative">
            {/* Background Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-[2.5rem] blur opacity-30" />
            
            <div className="relative bg-slate-900 rounded-[2rem] p-12 md:p-20 text-center overflow-hidden">
              {/* Inner Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[size:40px_40px]" />
              </div>
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  Ready to Scale?
                </h2>
                <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                  Join 150+ brands that trust Nexus Digital to drive their growth. 
                  Your journey to marketing excellence starts here.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link 
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-10 py-5 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-white/25 hover:-translate-y-1 transition-all"
                  >
                    Get Free Consultation
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  
                  <a 
                    href="tel:+1234567890"
                    className="inline-flex items-center justify-center gap-2 text-white border border-white/30 px-10 py-5 rounded-full font-semibold hover:bg-white/10 transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    Call Us Now
                  </a>
                </div>

                <p className="text-slate-500 mt-8 text-sm">
                  Free 30-minute strategy session • No commitment required
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};