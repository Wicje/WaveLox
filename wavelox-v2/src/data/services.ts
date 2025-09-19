export interface ServiceType {
  id: number;
  title: string;
  description: string;
  price: number;
}

export const servicesData: ServiceType[] = [
  {
    id: 1,
    title: 'Landing Page',
    description: 'Get a high quality landing page for your product.',
    price: 1999,
  },
  // Add more services
];
