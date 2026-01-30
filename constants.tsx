
import React from 'react';
import { 
  Globe, 
  Truck, 
  Settings, 
  Building2, 
  Cpu, 
  HeartPulse, 
  Zap, 
  HardHat, 
  Droplets, 
  Plane,
  Car,
  TrainFront,
  Hammer,
  Wrench,
  Shield,
  Sun,
  Target,
  Factory,
  Box,
  Settings2,
  Recycle,
  FlaskConical,
  Waves,
  Pickaxe,
  Wind,
  Network,
  ClipboardList,
  Thermometer,
  Stethoscope,
  Component
} from 'lucide-react';

export const SERVICES = [
  {
    id: 'procurement-sourcing',
    title: 'Procurement & Sourcing',
    description: 'Specialized global sourcing and RFQ management to streamline your supply chain.',
    icon: <Globe className="w-8 h-8" />,
    features: ['Global Sourcing', 'RFQ Management', 'Supplier Aggregation']
  },
  {
    id: 'psp',
    title: 'Procurement Service Provider (PSP)',
    description: 'End-to-end strategic sourcing and spend analysis to optimize corporate expenditure.',
    icon: <Settings className="w-8 h-8" />,
    features: ['Strategic Sourcing', 'Spend Analysis', 'Supplier Negotiation']
  },
  {
    id: 'logistics',
    title: 'Freight & Logistics',
    description: 'Comprehensive transport solutions across ocean, air, and land for global reach.',
    icon: <Truck className="w-8 h-8" />,
    features: ['Ocean Freight', 'Air Freight', 'Land Transport']
  }
];

export const INDUSTRIES = [
  { id: 'automotive', name: 'Automotive', icon: <Cpu /> },
  { id: 'mining', name: 'Mining', icon: <HardHat /> },
  { id: 'oil-gas', name: 'Oil & Gas', icon: <Zap /> },
  { id: 'energy', name: 'Energy & Utilities', icon: <Zap /> },
  { id: 'healthcare', name: 'Healthcare', icon: <HeartPulse /> },
  { id: 'manufacturing', name: 'Manufacturing', icon: <Settings /> },
  { id: 'logistics', name: 'Logistics', icon: <Plane /> },
  { id: 'water', name: 'Water Treatment', icon: <Droplets /> },
  { id: 'gov', name: 'Government & Municipal', icon: <Building2 /> },
];

export const CAPABILITIES = [
  { label: '20,000+', value: 'Vendors', description: 'Access to a vast global network' },
  { label: '15+', value: 'Years', description: 'Trusted industry experience since 2008' },
  { label: '50+', value: 'Countries', description: 'Global reach and delivery capability' },
  { label: '100%', value: 'Compliance', description: 'Strict adherence to global standards' },
];

export const PRODUCT_CATEGORIES = [
  { id: 'auto', name: 'Automotive Fleet & Parts', icon: <Car />, category: 'Transport' },
  { id: 'heavy', name: 'Heavy Duty Machinery & Equipment', icon: <Truck />, category: 'Industrial' },
  { id: 'rolling', name: 'Rolling Stock', icon: <TrainFront />, category: 'Transport' },
  { id: 'build', name: 'Building & Construction Materials', icon: <Hammer />, category: 'Construction' },
  { id: 'mro', name: 'Maintenance, Repair & Operating Supplies', icon: <Wrench />, category: 'Industrial' },
  { id: 'safety', name: 'Safety & Security Equipment', icon: <Shield />, category: 'Industrial' },
  { id: 'clean-energy', name: 'Clean Energy Technologies', icon: <Sun />, category: 'Energy' },
  { id: 'sensor', name: 'Sensor, Transducers & Detectors', icon: <Target />, category: 'Electronics' },
  { id: 'manufacturing', name: 'Manufacturing & Process Equipment', icon: <Factory />, category: 'Industrial' },
  { id: 'electrical', name: 'Electrical & Electronic', icon: <Zap />, category: 'Electronics' },
  { id: 'specialised', name: 'Specialised Industrial Products', icon: <Component />, category: 'Industrial' },
  { id: 'material-handling', name: 'Material Handling & Packaging Systems', icon: <Box />, category: 'Logistics' },
  { id: 'electro-mech', name: 'Electro-Mechanical Systems', icon: <Settings2 />, category: 'Engineering' },
  { id: 'waste', name: 'Waste Management Solutions', icon: <Recycle />, category: 'Environment' },
  { id: 'chemicals', name: 'Materials and Chemicals', icon: <FlaskConical />, category: 'Scientific' },
  { id: 'flow-control', name: 'Flow Control & Fluid Transfer', icon: <Droplets />, category: 'Industrial' },
  { id: 'water-treat', name: 'Water Treatment Solutions', icon: <Waves />, category: 'Environment' },
  { id: 'mining', name: 'Mining Equipment', icon: <Pickaxe />, category: 'Industrial' },
  { id: 'pneumatic', name: 'Fluid and Pneumatic Power', icon: <Wind />, category: 'Industrial' },
  { id: 'network', name: 'Networks & Communication Equipment', icon: <Network />, category: 'Technology' },
  { id: 'operating-supplies', name: 'Operating Supplies & Equipment', icon: <ClipboardList />, category: 'Industrial' },
  { id: 'hvac', name: 'HVAC & Refrigeration', icon: <Thermometer />, category: 'Industrial' },
  { id: 'medical', name: 'Pharmaceutical & Medical Equipment', icon: <Stethoscope />, category: 'Healthcare' },
];

export const PRODUCTS = [
  { id: '1', name: 'Heavy Machinery', category: 'Industrial', image: 'https://picsum.photos/seed/machinery/600/400' },
  { id: '2', name: 'IT & Networking', category: 'Technology', image: 'https://picsum.photos/seed/tech/600/400' },
  { id: '3', name: 'Construction Steel', category: 'Construction', image: 'https://picsum.photos/seed/steel/600/400' },
  { id: '4', name: 'Medical Equipment', category: 'Healthcare', image: 'https://picsum.photos/seed/medical/600/400' },
  { id: '5', name: 'Solar Panels', category: 'Energy', image: 'https://picsum.photos/seed/solar/600/400' },
  { id: '6', name: 'Drilling Tools', category: 'Mining', image: 'https://picsum.photos/seed/mining/600/400' },
];
