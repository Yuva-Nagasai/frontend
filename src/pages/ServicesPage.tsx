import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  Code,
  Cloud,
  Zap,
  Shield,
  Database,
  Brain,
  Megaphone,
  Youtube,
  BookOpen,
  Wrench,
  TrendingUp,
  Workflow,
  ArrowRight,
  Check,
  ChevronDown,
  MessageSquare,
  ShoppingCart,
  GraduationCap,
  Globe,
  Film,
  Calendar,
  DollarSign,
  Lock,
  Users,
  Building2,
  Package,
  Utensils,
  Pill,
  Briefcase,
  Calculator,
  CreditCard,
  Dumbbell,
  Scale,
  CalendarClock,
  Stethoscope,
  Building2 as Hospital,
  Truck,
  Car,
  Home,
  Building,
  Wrench as WrenchIcon,
  Scissors,
  Sparkles as SparklesIcon,
  Shirt,
  Camera,
  Music,
  Video,
  Image,
  FileText,
  Newspaper,
  Heart,
  Church,
  PartyPopper,
  HeartHandshake,
  Network,
  MessageCircle,
  Play,
  CarFront,
  Bus,
  Plane,
  MapPin,
  Briefcase as BriefcaseBusiness,
  Handshake,
  Gift,
  Coins,
  HeartPulse,
  Wallet,
  Repeat,
  Smartphone,
  TrendingUp as TrendingUpIcon,
  FileCheck,
  FolderOpen,
  QrCode,
  ParkingCircle,
  UserCheck,
  Bot,
  Phone,
  Mail,
  Ticket,
  MessageCircleMore,
  Store,
  FileSearch,
  BarChart3,
  Palette,
  Mic,
  Film as FilmIcon,
} from 'lucide-react';
import AIChat from '../components/AIChat';
import { motion } from 'framer-motion';

interface ServiceData {
  id: string;
  title: string;
  icon: any;
  description: string;
  features: string[];
  category: string;
  gradient: string;
  image: string;
}

// Helper function to get a default image URL
const getServiceImage = (index: number) => {
  const images = [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920&q=80',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1920&q=80',
    'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1920&q=80',
    'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1920&q=80',
  ];
  return images[index % images.length];
};

const serviceCategories = [
  { label: 'All', value: 'all' },
  { label: 'Business & CRM Solutions', value: 'business-crm' },
  { label: 'Marketplace & E-Commerce', value: 'marketplace-ecommerce' },
  { label: 'Education & Learning', value: 'education-learning' },
  { label: 'SAAS Products', value: 'saas-products' },
  { label: 'Portal & CMS Solutions', value: 'portal-cms' },
  { label: 'Creative & Media', value: 'creative-media' },
  { label: 'Booking & Service Websites', value: 'booking-services' },
  { label: 'Finance & Business Tools', value: 'finance-tools' },
  { label: 'Security & Utility Systems', value: 'security-utility' },
  { label: 'AI & Automation Services', value: 'ai-automation' },
];

// Normalize matching between filter chips and service categories
const categoryMatch = (serviceCategory: string, selected: string) => {
  if (selected === 'all') return true;
  // Direct category matching for new services
  return serviceCategory === selected;
};

// Generate all 104 services organized by category
const generateServices = (): ServiceData[] => {
  const gradients = [
    'from-blue-500 to-cyan-600',
    'from-purple-500 to-indigo-600',
    'from-emerald-500 to-teal-600',
    'from-amber-500 to-orange-600',
    'from-violet-500 to-purple-600',
    'from-pink-500 to-rose-600',
    'from-red-500 to-pink-600',
    'from-green-500 to-emerald-600',
    'from-slate-500 to-gray-600',
    'from-cyan-500 to-blue-600',
  ];

  let serviceIndex = 0;
  const allServices: ServiceData[] = [];

  // A) Business & CRM Solutions (1-25)
  const businessCRMServices = [
    { title: 'WhatsApp CRM System', icon: MessageSquare, desc: 'Complete CRM solution integrated with WhatsApp for seamless customer communication and management.', features: ['WhatsApp Integration', 'Contact Management', 'Message Automation', 'Analytics Dashboard'] },
    { title: 'Multi-Account WhatsApp CRM', icon: MessageSquare, desc: 'Manage multiple WhatsApp accounts from a single CRM platform with advanced team collaboration.', features: ['Multi-Account Support', 'Team Management', 'Unified Dashboard', 'Bulk Messaging'] },
    { title: 'Sales & Inventory Management System', icon: Package, desc: 'Comprehensive system for managing sales, inventory, and stock levels in real-time.', features: ['Sales Tracking', 'Inventory Control', 'Stock Alerts', 'Sales Reports'] },
    { title: 'POS Billing Software', icon: Calculator, desc: 'Point of Sale billing software for quick and accurate transaction processing.', features: ['Quick Billing', 'Receipt Generation', 'Payment Options', 'Transaction History'] },
    { title: 'Retail POS System', icon: Store, desc: 'Complete retail POS solution for stores with inventory and customer management.', features: ['Retail Billing', 'Inventory Sync', 'Customer Database', 'Sales Analytics'] },
    { title: 'Restaurant POS System', icon: Utensils, desc: 'Specialized POS system for restaurants with table management and menu handling.', features: ['Table Management', 'Menu Management', 'Order Processing', 'Kitchen Display'] },
    { title: 'Pharmacy Billing & POS System', icon: Pill, desc: 'Pharmacy-specific POS with medicine inventory and prescription management.', features: ['Medicine Billing', 'Prescription Tracking', 'Expiry Alerts', 'Stock Management'] },
    { title: 'HRMS – Human Resource Management System', icon: Briefcase, desc: 'Complete HR management solution for employee data, attendance, and payroll.', features: ['Employee Management', 'Attendance Tracking', 'Leave Management', 'Payroll Processing'] },
    { title: 'Payroll Management System', icon: CreditCard, desc: 'Automated payroll processing system with tax calculations and salary management.', features: ['Salary Processing', 'Tax Calculation', 'Payslip Generation', 'Compliance Reports'] },
    { title: 'Loan Management System', icon: Coins, desc: 'Complete loan lifecycle management from application to repayment tracking.', features: ['Loan Application', 'Approval Workflow', 'Payment Tracking', 'Default Management'] },
    { title: 'Gym Membership Management System', icon: Dumbbell, desc: 'Gym and fitness center management with membership and attendance tracking.', features: ['Membership Plans', 'Attendance Tracking', 'Payment Processing', 'Member Portal'] },
    { title: 'Advocate / Lawyer Case Management System', icon: Scale, desc: 'Case management system for law firms with document and client management.', features: ['Case Tracking', 'Client Management', 'Document Storage', 'Court Calendar'] },
    { title: 'Appointment Booking System', icon: CalendarClock, desc: 'Online appointment booking system for businesses and service providers.', features: ['Online Booking', 'Calendar Management', 'Reminder Notifications', 'Customer Portal'] },
    { title: 'Clinic Management System', icon: Stethoscope, desc: 'Complete clinic management with patient records and appointment scheduling.', features: ['Patient Records', 'Appointment Scheduling', 'Prescription Management', 'Billing System'] },
    { title: 'Hospital Management System', icon: Hospital, desc: 'Comprehensive hospital management with departments, staff, and patient care.', features: ['Department Management', 'Patient Registration', 'Bed Management', 'Billing System'] },
    { title: 'Courier & Logistics Management System', icon: Truck, desc: 'End-to-end courier and logistics management with tracking and delivery.', features: ['Shipment Tracking', 'Route Optimization', 'Delivery Management', 'Customer Notifications'] },
    { title: 'Fleet Management System', icon: Car, desc: 'Vehicle fleet management with tracking, maintenance, and driver management.', features: ['Vehicle Tracking', 'Maintenance Scheduling', 'Driver Management', 'Fuel Management'] },
    { title: 'Property / Tenant Management System', icon: Home, desc: 'Property and tenant management with rent collection and maintenance tracking.', features: ['Property Listing', 'Tenant Management', 'Rent Collection', 'Maintenance Requests'] },
    { title: 'Apartment Management System', icon: Building, desc: 'Complete apartment complex management with residents and facilities.', features: ['Resident Management', 'Maintenance Requests', 'Billing & Payments', 'Amenity Booking'] },
    { title: 'Garage Management System', icon: WrenchIcon, desc: 'Automotive garage management with service booking and billing.', features: ['Service Booking', 'Vehicle History', 'Parts Inventory', 'Billing System'] },
    { title: 'Car Wash Management System', icon: CarFront, desc: 'Car wash business management with service packages and customer tracking.', features: ['Service Packages', 'Customer Management', 'Payment Processing', 'Loyalty Programs'] },
    { title: 'Tailor Shop Management System', icon: Scissors, desc: 'Tailoring business management with order tracking and measurements.', features: ['Order Management', 'Measurement Tracking', 'Delivery Scheduling', 'Payment Processing'] },
    { title: 'Salon & Spa Management Software', icon: SparklesIcon, desc: 'Salon and spa management with appointment booking and service management.', features: ['Appointment Booking', 'Service Management', 'Staff Scheduling', 'Customer Database'] },
    { title: 'Laundry Shop Management System', icon: Shirt, desc: 'Laundry business management with order tracking and delivery.', features: ['Order Management', 'Pickup & Delivery', 'Payment Processing', 'Customer Notifications'] },
    { title: 'Restaurant & Table Booking System', icon: Utensils, desc: 'Restaurant table reservation system with real-time availability.', features: ['Table Reservation', 'Menu Display', 'Order Management', 'Customer Reviews'] },
  ];

  businessCRMServices.forEach((service, idx) => {
    allServices.push({
      id: `business-crm-${idx + 1}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'business-crm',
      gradient: gradients[0],
      image: getServiceImage(serviceIndex++),
    });
  });

  // B) Marketplace & E-Commerce (26-44)
  const marketplaceServices = [
    { title: 'Single Vendor E-commerce Website', icon: ShoppingCart, desc: 'Complete e-commerce platform for single vendor with product management and checkout.', features: ['Product Catalog', 'Shopping Cart', 'Payment Gateway', 'Order Management'] },
    { title: 'Multi Vendor Marketplace (Amazon-style)', icon: Store, desc: 'Multi-vendor marketplace platform where multiple sellers can list and sell products.', features: ['Vendor Registration', 'Commission Management', 'Multi-Seller Support', 'Unified Checkout'] },
    { title: 'Classifieds Website (OLX-style)', icon: FileText, desc: 'Classified ads platform for buying and selling products and services.', features: ['Ad Posting', 'Search & Filters', 'User Profiles', 'Messaging System'] },
    { title: 'Grocery E-commerce Website', icon: ShoppingCart, desc: 'Online grocery store with delivery scheduling and fresh produce management.', features: ['Product Categories', 'Delivery Scheduling', 'Subscription Orders', 'Fresh Produce Tracking'] },
    { title: 'Pharmacy E-commerce Website', icon: Pill, desc: 'Online pharmacy with prescription upload and medicine delivery.', features: ['Medicine Catalog', 'Prescription Upload', 'Delivery Tracking', 'Health Tips'] },
    { title: 'On-Demand Services Website (UrbanClap Concept)', icon: Calendar, desc: 'Platform connecting customers with service providers for on-demand services.', features: ['Service Booking', 'Provider Matching', 'Real-time Tracking', 'Rating System'] },
    { title: 'Car Rental Website', icon: Car, desc: 'Car rental platform with booking, availability, and payment management.', features: ['Vehicle Listing', 'Booking System', 'Payment Processing', 'Rental History'] },
    { title: 'Hotel Booking Website', icon: Building, desc: 'Hotel reservation platform with room availability and booking management.', features: ['Room Listing', 'Availability Calendar', 'Booking System', 'Review System'] },
    { title: 'Bus Booking Website', icon: Bus, desc: 'Bus ticket booking platform with route and seat selection.', features: ['Route Management', 'Seat Selection', 'Ticket Booking', 'Mobile Tickets'] },
    { title: 'Tour & Travel Booking Portal', icon: Plane, desc: 'Complete travel booking platform for tours, flights, and hotels.', features: ['Package Tours', 'Flight Booking', 'Hotel Integration', 'Travel Itinerary'] },
    { title: 'Real Estate Listing Portal', icon: MapPin, desc: 'Real estate platform for property listings and agent management.', features: ['Property Listings', 'Search & Filters', 'Agent Profiles', 'Virtual Tours'] },
    { title: 'Job Portal System', icon: BriefcaseBusiness, desc: 'Job portal connecting employers with job seekers.', features: ['Job Posting', 'Resume Upload', 'Application Tracking', 'Employer Dashboard'] },
    { title: 'Freelancers Marketplace (Fiverr-style)', icon: Handshake, desc: 'Freelance marketplace connecting clients with freelancers.', features: ['Gig Listings', 'Order Management', 'Payment Escrow', 'Rating System'] },
    { title: 'Digital Product Marketplace', icon: Gift, desc: 'Marketplace for selling and buying digital products and downloads.', features: ['Product Upload', 'Digital Delivery', 'License Management', 'Affiliate System'] },
    { title: 'Crowdfunding Website', icon: HeartHandshake, desc: 'Crowdfunding platform for raising funds for projects and causes.', features: ['Campaign Creation', 'Payment Processing', 'Progress Tracking', 'Backer Rewards'] },
    { title: 'Money Transfer Website (PayPal Concept)', icon: Wallet, desc: 'Online money transfer and payment processing platform.', features: ['Account Creation', 'Money Transfer', 'Payment Gateway', 'Transaction History'] },
    { title: 'Dating Website System', icon: Heart, desc: 'Dating platform with matching algorithms and messaging.', features: ['Profile Creation', 'Matching Algorithm', 'Messaging System', 'Privacy Controls'] },
    { title: 'OTT Streaming Platform', icon: Play, desc: 'Video streaming platform with subscription and content management.', features: ['Video Library', 'Subscription Plans', 'Streaming Player', 'User Profiles'] },
    { title: 'Car Listing Portal', icon: CarFront, desc: 'Platform for listing and selling cars with detailed specifications.', features: ['Car Listings', 'Search Filters', 'Image Gallery', 'Contact System'] },
  ];

  marketplaceServices.forEach((service, idx) => {
    allServices.push({
      id: `marketplace-ecommerce-${idx + 26}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'marketplace-ecommerce',
      gradient: gradients[1],
      image: getServiceImage(serviceIndex++),
    });
  });

  // C) Education & Learning (45-50)
  const educationServices = [
    { title: 'Online Learning Management System (LMS)', icon: GraduationCap, desc: 'Complete LMS platform for online courses and student management.', features: ['Course Creation', 'Student Enrollment', 'Progress Tracking', 'Certificates'] },
    { title: 'School Management System', icon: Building2, desc: 'Comprehensive school management with students, teachers, and administration.', features: ['Student Management', 'Teacher Portal', 'Attendance System', 'Grade Management'] },
    { title: 'Library Management System', icon: BookOpen, desc: 'Library management with book cataloging and member management.', features: ['Book Catalog', 'Member Management', 'Issue & Return', 'Fine Calculation'] },
    { title: 'Online Exam Portal', icon: FileCheck, desc: 'Online examination system with question banks and automated grading.', features: ['Question Bank', 'Exam Creation', 'Auto Grading', 'Result Management'] },
    { title: 'Coaching Institute Management System', icon: Users, desc: 'Coaching center management with batch and fee management.', features: ['Batch Management', 'Fee Collection', 'Attendance Tracking', 'Performance Reports'] },
    { title: 'Course Selling Website', icon: GraduationCap, desc: 'Platform for selling online courses with payment and access control.', features: ['Course Marketplace', 'Payment Integration', 'Access Control', 'Student Dashboard'] },
  ];

  educationServices.forEach((service, idx) => {
    allServices.push({
      id: `education-learning-${idx + 45}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'education-learning',
      gradient: gradients[2],
      image: getServiceImage(serviceIndex++),
    });
  });

  // D) SAAS Products (51-57)
  const saasServices = [
    { title: 'Email & SMS Marketing SaaS', icon: Mail, desc: 'Cloud-based email and SMS marketing platform with automation.', features: ['Email Campaigns', 'SMS Marketing', 'Automation Workflows', 'Analytics Dashboard'] },
    { title: 'WhatsApp Marketing SaaS', icon: MessageSquare, desc: 'WhatsApp marketing platform with bulk messaging and automation.', features: ['Bulk Messaging', 'Template Management', 'Contact Management', 'Delivery Reports'] },
    { title: 'CRM SaaS Platform', icon: Briefcase, desc: 'Cloud-based CRM for customer relationship management.', features: ['Contact Management', 'Sales Pipeline', 'Task Management', 'Reports & Analytics'] },
    { title: 'Project Management SaaS', icon: Workflow, desc: 'Project management platform with team collaboration tools.', features: ['Task Management', 'Team Collaboration', 'Time Tracking', 'Project Reports'] },
    { title: 'Invoice & Billing SaaS', icon: FileText, desc: 'Online invoicing and billing platform for businesses.', features: ['Invoice Creation', 'Payment Tracking', 'Recurring Billing', 'Financial Reports'] },
    { title: 'Ticketing & Helpdesk SaaS', icon: Ticket, desc: 'Customer support ticketing system with helpdesk features.', features: ['Ticket Management', 'Knowledge Base', 'Live Chat', 'SLA Tracking'] },
    { title: 'Chatbot Automation SaaS', icon: Bot, desc: 'AI-powered chatbot platform for customer support automation.', features: ['Bot Builder', 'AI Training', 'Multi-Channel Support', 'Analytics'] },
  ];

  saasServices.forEach((service, idx) => {
    allServices.push({
      id: `saas-products-${idx + 51}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'saas-products',
      gradient: gradients[3],
      image: getServiceImage(serviceIndex++),
    });
  });

  // E) Portal & CMS Solutions (58-67)
  const portalCMSServices = [
    { title: 'News Portal / Magazine Website', icon: Newspaper, desc: 'News and magazine website with article management and categories.', features: ['Article Management', 'Category System', 'Author Profiles', 'Comment System'] },
    { title: 'Blogging / Personal Portfolio Website', icon: FileText, desc: 'Personal blog and portfolio website with content management.', features: ['Blog Posts', 'Portfolio Gallery', 'Contact Form', 'SEO Optimization'] },
    { title: 'Corporate Business Website', icon: Building2, desc: 'Professional corporate website with company information and services.', features: ['Company Pages', 'Service Showcase', 'Team Profiles', 'Contact System'] },
    { title: 'NGO / Charity Website', icon: Heart, desc: 'Website for NGOs and charities with donation and volunteer management.', features: ['Donation System', 'Volunteer Registration', 'Event Management', 'Impact Stories'] },
    { title: 'Multipurpose CMS Website', icon: Globe, desc: 'Flexible CMS platform for any type of website or business.', features: ['Content Management', 'Custom Pages', 'Media Library', 'User Management'] },
    { title: 'Church / Temple Website', icon: Church, desc: 'Religious organization website with events and donations.', features: ['Event Calendar', 'Donation System', 'Sermon Library', 'Member Directory'] },
    { title: 'Event Management Website', icon: PartyPopper, desc: 'Event management platform with ticketing and registration.', features: ['Event Creation', 'Ticket Sales', 'Registration System', 'Event Calendar'] },
    { title: 'Matrimonial Website', icon: HeartPulse, desc: 'Matrimonial platform for matchmaking and profile management.', features: ['Profile Creation', 'Search & Filters', 'Messaging System', 'Privacy Controls'] },
    { title: 'Social Networking Website', icon: Network, desc: 'Social networking platform with profiles and connections.', features: ['User Profiles', 'Friend Connections', 'News Feed', 'Messaging'] },
    { title: 'Chat Rooms / Private Chat Portal', icon: MessageCircle, desc: 'Chat platform with rooms and private messaging.', features: ['Chat Rooms', 'Private Messaging', 'File Sharing', 'User Management'] },
  ];

  portalCMSServices.forEach((service, idx) => {
    allServices.push({
      id: `portal-cms-${idx + 58}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'portal-cms',
      gradient: gradients[4],
      image: getServiceImage(serviceIndex++),
    });
  });

  // F) Creative & Media (68-73)
  const creativeMediaServices = [
    { title: 'Video Hosting & Streaming Platform', icon: Video, desc: 'Video hosting platform with streaming and player customization.', features: ['Video Upload', 'Streaming Player', 'Playlist Management', 'Analytics'] },
    { title: 'Music Streaming System', icon: Music, desc: 'Music streaming platform with playlists and recommendations.', features: ['Music Library', 'Playlist Creation', 'Streaming Player', 'User Profiles'] },
    { title: 'Photography Portfolio Website', icon: Camera, desc: 'Portfolio website for photographers with gallery and client management.', features: ['Photo Gallery', 'Portfolio Showcase', 'Client Galleries', 'Booking System'] },
    { title: 'Wedding Website Templates', icon: Heart, desc: 'Wedding website templates with RSVP and event details.', features: ['Event Details', 'RSVP System', 'Photo Gallery', 'Guest Messages'] },
    { title: 'Media Agency Website', icon: FilmIcon, desc: 'Media agency website showcasing services and portfolio.', features: ['Service Showcase', 'Portfolio Gallery', 'Client Testimonials', 'Contact System'] },
    { title: 'Film / Artist Booking Portal', icon: Mic, desc: 'Platform for booking films, artists, and entertainment services.', features: ['Artist Profiles', 'Booking System', 'Calendar Management', 'Payment Processing'] },
  ];

  creativeMediaServices.forEach((service, idx) => {
    allServices.push({
      id: `creative-media-${idx + 68}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'creative-media',
      gradient: gradients[5],
      image: getServiceImage(serviceIndex++),
    });
  });

  // G) Booking & Service Websites (74-79)
  const bookingServices = [
    { title: 'Doctor Appointment Portal', icon: Stethoscope, desc: 'Online doctor appointment booking system with availability management.', features: ['Appointment Booking', 'Doctor Profiles', 'Availability Calendar', 'Prescription Access'] },
    { title: 'Beauty Parlour Booking Website', icon: SparklesIcon, desc: 'Beauty salon booking platform with service selection.', features: ['Service Selection', 'Appointment Booking', 'Staff Selection', 'Loyalty Programs'] },
    { title: 'Home Services Booking Website', icon: Home, desc: 'Platform for booking home services like cleaning and repairs.', features: ['Service Categories', 'Provider Matching', 'Booking System', 'Rating System'] },
    { title: 'Car & Bike Service Booking Website', icon: Car, desc: 'Automotive service booking with service packages.', features: ['Service Packages', 'Booking System', 'Vehicle History', 'Service Reminders'] },
    { title: 'Fitness Trainer Booking System', icon: Dumbbell, desc: 'Platform for booking personal fitness trainers and sessions.', features: ['Trainer Profiles', 'Session Booking', 'Payment Processing', 'Progress Tracking'] },
    { title: 'Tutor Booking Platform', icon: BookOpen, desc: 'Online tutoring platform connecting students with tutors.', features: ['Tutor Profiles', 'Subject Selection', 'Session Booking', 'Virtual Classroom'] },
  ];

  bookingServices.forEach((service, idx) => {
    allServices.push({
      id: `booking-services-${idx + 74}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'booking-services',
      gradient: gradients[6],
      image: getServiceImage(serviceIndex++),
    });
  });

  // H) Finance & Business Tools (80-88)
  const financeServices = [
    { title: 'Accounting & GST Billing Software', icon: Calculator, desc: 'Complete accounting software with GST compliance and billing.', features: ['GST Billing', 'Accounting Ledger', 'Tax Reports', 'Invoice Management'] },
    { title: 'Inventory & Stock Control System', icon: Package, desc: 'Inventory management system with stock tracking and alerts.', features: ['Stock Tracking', 'Low Stock Alerts', 'Purchase Orders', 'Stock Reports'] },
    { title: 'Vendor & Supplier Management System', icon: Truck, desc: 'Vendor and supplier management with purchase and payment tracking.', features: ['Vendor Database', 'Purchase Orders', 'Payment Tracking', 'Performance Reports'] },
    { title: 'Asset Management Software', icon: Building2, desc: 'Asset tracking and management system with depreciation calculation.', features: ['Asset Register', 'Depreciation Calculation', 'Maintenance Tracking', 'Asset Reports'] },
    { title: 'Wallet / Payment Gateway Integration', icon: Wallet, desc: 'Digital wallet system with payment gateway integration.', features: ['Wallet Creation', 'Payment Processing', 'Transaction History', 'Refund Management'] },
    { title: 'Subscription Management System', icon: Repeat, desc: 'Subscription billing and management system for recurring payments.', features: ['Subscription Plans', 'Recurring Billing', 'Renewal Management', 'Cancellation Handling'] },
    { title: 'Recharging Portal (Prepaid Services)', icon: Smartphone, desc: 'Prepaid service recharge platform for mobile, DTH, and utilities.', features: ['Service Selection', 'Recharge Processing', 'Transaction History', 'Promo Codes'] },
    { title: 'Mutual Fund Advisory Website', icon: TrendingUpIcon, desc: 'Mutual fund platform with investment advisory and tracking.', features: ['Fund Comparison', 'Investment Tracking', 'Advisory Services', 'Portfolio Analysis'] },
    { title: 'Insurance Agent CRM Portal', icon: Shield, desc: 'CRM portal for insurance agents with policy and client management.', features: ['Client Management', 'Policy Tracking', 'Commission Management', 'Renewal Alerts'] },
  ];

  financeServices.forEach((service, idx) => {
    allServices.push({
      id: `finance-tools-${idx + 80}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'finance-tools',
      gradient: gradients[7],
      image: getServiceImage(serviceIndex++),
    });
  });

  // I) Security & Utility Systems (89-95)
  const securityServices = [
    { title: 'Website Firewall & Anti-Spam Software', icon: Shield, desc: 'Website security with firewall protection and spam filtering.', features: ['Firewall Protection', 'Spam Filtering', 'DDoS Protection', 'Security Monitoring'] },
    { title: 'Multi-factor Authentication System', icon: Lock, desc: 'Multi-factor authentication system for enhanced security.', features: ['2FA Support', 'OTP Generation', 'Biometric Auth', 'Device Management'] },
    { title: 'Admin Dashboard Template', icon: BarChart3, desc: 'Customizable admin dashboard template with analytics and management tools.', features: ['Dashboard Widgets', 'Analytics Charts', 'User Management', 'Customizable Layout'] },
    { title: 'File Management System', icon: FolderOpen, desc: 'Cloud-based file management system with organization and sharing.', features: ['File Upload', 'Folder Organization', 'File Sharing', 'Version Control'] },
    { title: 'QR Code-Based Attendance System', icon: QrCode, desc: 'QR code-based attendance tracking system for employees and students.', features: ['QR Code Generation', 'Attendance Scanning', 'Reports Generation', 'Export Options'] },
    { title: 'Parking Management System', icon: ParkingCircle, desc: 'Parking lot management with space tracking and payment.', features: ['Space Management', 'Booking System', 'Payment Processing', 'Revenue Reports'] },
    { title: 'Visitor Management System', icon: UserCheck, desc: 'Visitor registration and management system with check-in/out.', features: ['Visitor Registration', 'Check-in/out', 'Badge Printing', 'Visitor Reports'] },
  ];

  securityServices.forEach((service, idx) => {
    allServices.push({
      id: `security-utility-${idx + 89}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'security-utility',
      gradient: gradients[8],
      image: getServiceImage(serviceIndex++),
    });
  });

  // J) AI & Automation Services (96-104)
  const aiServices = [
    { title: 'AI Lead Generation System', icon: Brain, desc: 'AI-powered lead generation system with automated prospecting.', features: ['Lead Scoring', 'Automated Prospecting', 'Data Enrichment', 'CRM Integration'] },
    { title: 'AI Follow-Up Automation System', icon: Workflow, desc: 'Automated follow-up system using AI for customer engagement.', features: ['Email Automation', 'Follow-up Sequences', 'Response Analysis', 'Engagement Tracking'] },
    { title: 'AI IVR Telecalling System', icon: Phone, desc: 'AI-powered IVR system for automated telecalling and customer support.', features: ['Voice Recognition', 'Call Routing', 'Automated Responses', 'Call Analytics'] },
    { title: 'AI Chatbot for Sales & Support', icon: Bot, desc: 'AI chatbot for automated sales and customer support interactions.', features: ['Natural Language Processing', 'Multi-channel Support', 'Lead Qualification', 'Ticket Creation'] },
    { title: 'AI Business Dashboard & Workflow System', icon: BarChart3, desc: 'AI-powered business dashboard with intelligent workflow automation.', features: ['Smart Analytics', 'Workflow Automation', 'Predictive Insights', 'Custom Dashboards'] },
    { title: 'AI WhatsApp Automation', icon: MessageCircleMore, desc: 'AI-powered WhatsApp automation for customer engagement and support.', features: ['Automated Messaging', 'Chatbot Integration', 'Template Management', 'Analytics'] },
    { title: 'AI-Powered E-commerce Tools', icon: ShoppingCart, desc: 'AI tools for e-commerce including recommendations and pricing.', features: ['Product Recommendations', 'Price Optimization', 'Inventory Forecasting', 'Customer Insights'] },
    { title: 'AI Content Generation Tool', icon: FileSearch, desc: 'AI-powered content generation for blogs, social media, and marketing.', features: ['Content Writing', 'SEO Optimization', 'Multi-format Support', 'Content Templates'] },
    { title: 'AI Social Media Marketing System', icon: Megaphone, desc: 'AI-driven social media marketing with automated posting and analytics.', features: ['Content Scheduling', 'Hashtag Suggestions', 'Engagement Analysis', 'Multi-platform Support'] },
  ];

  aiServices.forEach((service, idx) => {
    allServices.push({
      id: `ai-automation-${idx + 96}`,
      title: service.title,
      icon: service.icon,
      description: service.desc,
      features: service.features,
      category: 'ai-automation',
      gradient: gradients[9],
      image: getServiceImage(serviceIndex++),
    });
  });

  return allServices;
};

const services: ServiceData[] = generateServices();


const orbitingIcons = [
  { icon: Code, delay: 0, color: '#06B6D4' },
  { icon: Cloud, delay: 0.5, color: '#8B5CF6' },
  { icon: Shield, delay: 1, color: '#10B981' },
  { icon: Brain, delay: 1.5, color: '#14B8A6' },
  { icon: TrendingUp, delay: 2, color: '#3B82F6' },
  { icon: Megaphone, delay: 2.5, color: '#EF4444' },
  { icon: Workflow, delay: 3, color: '#10B981' },
  { icon: Zap, delay: 3.5, color: '#F59E0B' },
];

const FloatingParticle = ({ delay, size, left, duration, theme }: { delay: number; size: number; left: string; duration: number; theme: string }) => (
  <motion.div
    className={`absolute rounded-full ${theme === 'dark' ? 'bg-green-400/30' : 'bg-red-500/30'}`}
    style={{ width: size * 2, height: size * 2, left }}
    initial={{ y: '100vh', opacity: 0 }}
    animate={{ 
      y: '-100vh', 
      opacity: [0, 1, 1, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: 'linear',
    }}
  />
);

const OrbitingIcon = ({ icon: Icon, index, total, color, isMobile }: { icon: any; index: number; total: number; color: string; isMobile: boolean }) => {
  const angle = (index / total) * 360;
  const radius = isMobile ? 140 : 220;
  const boxSize = isMobile ? 60 : 88;
  const iconSize = isMobile ? 30 : 44;
  
  return (
    <motion.div
      className="absolute"
      style={{
        width: boxSize,
        height: boxSize,
      }}
      animate={{
        rotate: [angle, angle + 360],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <motion.div
        className="absolute rounded-xl shadow-lg flex items-center justify-center backdrop-blur-sm"
        style={{
          width: boxSize,
          height: boxSize,
          left: radius,
          top: -boxSize / 2,
          backgroundColor: `${color}20`,
          border: `1px solid ${color}40`,
        }}
        animate={{
          rotate: [-angle, -angle - 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          rotate: {
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          },
          scale: {
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        whileHover={{ scale: 1.3 }}
      >
        <Icon size={iconSize} style={{ color }} />
      </motion.div>
    </motion.div>
  );
};

const ServiceCard = ({ service, index, theme }: { service: ServiceData; index: number; theme: string }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/50 border border-cyan-500/20'
          : 'bg-white shadow-xl border border-gray-200'
      }`}
      onClick={() => navigate(`/services/${service.id}`)}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

      <div className="relative">
        <div className="h-56 w-full overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
      </div>
      
      <div className="relative p-6 flex-1 flex flex-col">
        <h3 className={`text-xl font-bold mb-3 font-orbitron ${
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        }`}>
          {service.title}
        </h3>

        <p className={`text-sm mb-4 leading-relaxed min-h-[60px] ${
          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {service.description}
        </p>

        <div className="space-y-2 mb-5">
          {service.features.slice(0, 3).map((feature, idx) => (
            <motion.div
              key={idx}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + idx * 0.1 }}
            >
              <div className={`w-5 h-5 rounded-full flex items-center justify-center bg-gradient-to-br ${service.gradient}`}>
                <Check size={12} className="text-white" />
              </div>
              <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                {feature}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          role="button"
          className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full text-white bg-gradient-to-r ${service.gradient} shadow-md transition-all duration-300 self-center ${
            theme === 'dark' ? 'hover:shadow-electric-green/30' : 'hover:shadow-accent-red/30'
          }`}
          whileHover={{ x: 5, scale: 1.02 }}
        >
          <span>Learn More</span>
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </motion.div>
      </div>

      <motion.div
        className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient}`}
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
        style={{ transformOrigin: 'left' }}
      />
    </motion.div>
  );
};

const ServicesPage = () => {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const heroRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    setIsVisible(true);
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (cat) {
      setSelectedCategory(cat);
      setTimeout(() => {
        const el = document.getElementById('services-grid');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  const filteredServices = services.filter((service) =>
    categoryMatch(service.category, selectedCategory)
  );

  const particles = Array.from({ length: 30 }, () => ({
    delay: Math.random() * 10,
    size: Math.random() * 4 + 2,
    left: `${Math.random() * 100}%`,
    duration: Math.random() * 10 + 15,
  }));

  return (
    <div className={`relative min-h-screen ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-gray-50'}`}>
      <Header />

      <motion.section
        ref={heroRef}
        className="relative min-h-screen overflow-hidden"
      >
        <div className={`absolute inset-0 ${
          theme === 'dark'
            ? 'bg-gradient-to-b from-[#0a0a1a] via-[#0d1525] to-[#0a0a0f]'
            : 'bg-gradient-to-b from-gray-100 via-gray-50 to-white'
        }`} />

        {particles.map((p, i) => (
          <FloatingParticle key={i} {...p} theme={theme} />
        ))}

        <div className="absolute inset-0">
          {[...Array(100)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute w-1 h-1 rounded-full ${theme === 'dark' ? 'bg-green-400' : 'bg-red-500'}`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                opacity: theme === 'dark' ? Math.random() * 0.5 + 0.2 : Math.random() * 0.4 + 0.2,
              }}
              animate={{
                opacity: theme === 'dark' ? [0.2, 0.8, 0.2] : [0.2, 0.6, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

      <div className="relative z-10 container mx-auto px-6 pt-20 lg:pt-20 pb-20">
          <motion.div
          className="text-center mb-24 mt-4 lg:mt-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className={`text-5xl md:text-7xl font-bold font-orbitron mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            }`}>
              <span className="inline">Our </span>
              <motion.span
                className={`inline ${theme === 'dark' ? 'text-electric-green' : 'text-accent-red'}`}
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Services
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className={`text-base sm:text-lg lg:text-xl font-exo max-w-3xl mx-auto ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}
            >
              Explore the services that deliver these innovative solutions for your business.
            </motion.p>
          </motion.div>

          <div className={`relative flex justify-center items-center py-8 sm:py-16 ${isMobile ? 'min-h-[360px]' : 'min-h-[400px]'}`}>
            <div className={`relative flex items-center justify-center ${isMobile ? 'w-[320px] h-[320px]' : 'w-[400px] h-[400px]'}`}>
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-10"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
              >
                <motion.img 
                  src="/Nano-flows-icon.png" 
                  alt="NanoFlows" 
                  className={`h-auto ${isMobile ? 'w-40 mt-4' : 'w-56 -mt-2'}`}
                  animate={{ 
                    scale: [1, 1.1, 1],
                    filter: ['drop-shadow(0 0 25px rgba(0,217,255,0.6))', 'drop-shadow(0 0 50px rgba(0,217,255,0.9))', 'drop-shadow(0 0 25px rgba(0,217,255,0.6))']
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>

              <div className={`absolute inset-0 flex items-center justify-center pointer-events-none ${isMobile ? 'mt-2' : 'mt-2'}`}>
                {orbitingIcons.map((item, index) => (
                  <OrbitingIcon
                    key={index}
                    icon={item.icon}
                    index={index}
                    total={orbitingIcons.length}
                    color={item.color}
                    isMobile={isMobile}
                  />
                ))}
              </div>
            </div>
          </div>

          <motion.div
            className="flex justify-center mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.button
              onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium ${
                theme === 'dark'
                  ? 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30'
                  : 'bg-cyan-100 text-cyan-600 hover:bg-cyan-200'
              } transition-colors`}
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span>Explore Services</span>
              <ChevronDown size={20} />
            </motion.button>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 200"
            className="w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={theme === 'dark' ? '#0d9488' : '#14b8a6'} />
                <stop offset="50%" stopColor={theme === 'dark' ? '#0891b2' : '#06b6d4'} />
                <stop offset="100%" stopColor={theme === 'dark' ? '#0d9488' : '#14b8a6'} />
              </linearGradient>
            </defs>
            <motion.path
              d="M0,100 C360,180 720,20 1080,100 C1260,140 1380,120 1440,100 L1440,200 L0,200 Z"
              fill="url(#curveGradient)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
            />
            <motion.path
              d="M0,120 C360,200 720,40 1080,120 C1260,160 1380,140 1440,120 L1440,200 L0,200 Z"
              fill={theme === 'dark' ? '#0a0a0f' : '#f9fafb'}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: 0.7 }}
            />
          </svg>
        </div>
      </motion.section>

      <section id="services-grid" className={`py-20 ${theme === 'dark' ? 'bg-[#0a0a0f]' : 'bg-gray-50'}`}>
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center gap-3 mb-10 justify-center">
            {serviceCategories.map((cat) => {
              const isActive = selectedCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-sm font-semibold transition-all border ${
                    isActive
                      ? theme === 'dark'
                        ? 'bg-electric-blue text-black border-electric-blue shadow-lg shadow-electric-blue/30'
                        : 'bg-accent-red text-white border-accent-red shadow-lg shadow-accent-red/25'
                      : theme === 'dark'
                      ? 'border-gray-700 text-gray-200 hover:border-electric-blue hover:text-electric-blue'
                      : 'border-gray-300 text-gray-700 hover:border-accent-red hover:text-accent-red'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {filteredServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                theme={theme}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <section className={`py-20 ${theme === 'dark' ? 'bg-gradient-to-b from-[#0a0a0f] to-[#0d1525]' : 'bg-gradient-to-b from-gray-50 to-white'}`}>
        <div className="container mx-auto px-6">
          <motion.div
            className={`relative rounded-3xl overflow-hidden ${
              theme === 'dark'
                ? 'bg-gradient-to-r from-cyan-900/30 to-teal-900/30 border border-cyan-500/20'
                : 'bg-gradient-to-r from-cyan-50 to-teal-50 border border-cyan-200'
            }`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 overflow-hidden">
              {theme === 'dark' && [...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -30, 0],
                    opacity: [0.3, 0.8, 0.3],
                  }}
                  transition={{
                    duration: Math.random() * 3 + 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>

            <div className="relative z-10 p-10 md:p-16 text-center">
              <motion.h2
                className={`text-3xl md:text-4xl font-bold font-orbitron mb-4 ${
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Ready to Transform Your Business?
              </motion.h2>
              <motion.p
                className={`text-lg mb-8 max-w-2xl mx-auto ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                Let&apos;s discuss how our services can help you achieve your goals. Get a free consultation today.
              </motion.p>
              <motion.a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-600 hover:to-teal-600 transition-all shadow-lg shadow-cyan-500/25"
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,217,255,0.3)' }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <span>Get Started</span>
                <ArrowRight size={20} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <AIChat />
    </div>
  );
};

export default ServicesPage;
