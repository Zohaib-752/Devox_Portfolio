export interface ProjectScreenshotObject {
  src: string;
  alt?: string;
  caption?: string;
}

export type ProjectScreenshotInput = string | ProjectScreenshotObject;

export interface ProjectScreenshot {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export type ProjectIconKey =
  | 'school'
  | 'shopping-bag'
  | 'receipt'
  | 'monitor'
  | 'laptop';

export interface Project {
  id: string;
  index: string;
  slug: string;
  title: string;
  category: string;
  architectureTitle: string;
  description: string;
  capabilities: string[];
  tags: string[];
  roleLabel: string;
  icon: ProjectIconKey;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  /**
   * Independent screenshot list for this project.
   *
   * Put your screenshot files inside `public/images/<slug>/`
   * and list their paths below in the order you want them displayed.
   *
   * You can add either plain path strings:
   *   '/images/acadify/01-dashboard.png',
   *   '/images/acadify/02-students.png',
   *
   * Or objects with optional captions:
   *   { src: '/images/acadify/01-dashboard.png', caption: 'Admin Dashboard' },
   *
   * The first item in the array is used as the project card cover screenshot.
   */
  screenshots: ProjectScreenshotInput[];
}

export const PROJECTS: Project[] = [
  {
    id: 'acadify',
    index: '#01',
    slug: 'acadify',
    title: 'Acadify',
    category: 'Education Management · Full Stack',
    architectureTitle: 'Full-Stack Development',
    description:
      'A full-stack academy management application with a responsive React frontend, Laravel API, and admin panel for managing courses and student-related data.',
    capabilities: [
      'Student records, course listings, and scheduling workflows',
      'Admin and staff access management',
      'Laravel REST API with MySQL database integration',
    ],
    tags: ['React', 'Laravel', 'REST API', 'Tailwind CSS', 'MySQL'],
    roleLabel: 'Full-Stack App',
    icon: 'school',
    screenshots: [
      {
        src: '/images/acadify/acadify-fullss.png',
        alt: 'Acadify Homepage',
        caption: 'Homepage — Overview',
      },
      {
        src: '/images/acadify/acadify-allcourses.png',
        alt: 'Acadify All Courses',
        caption: 'Course Catalog — All Courses',
      },
      {
        src: '/images/acadify/acadify-detailpage.png',
        alt: 'Acadify Detail Page',
        caption: 'Course Details — Overview',
      },
       {
        src: '/images/acadify/acadify-contactsec.png',
        alt: 'Acadify Contact Section',
        caption: 'Contact — Inquiry Section',
      },
      {
        src: '/images/acadify/acadify-dashboard.png',
        alt: 'Acadify Admin Panel Dashboard',
        caption: 'Admin Dashboard — Overview',
      },
      {
        src: '/images/acadify/acadify-cousrelist.png',
        alt: 'Acadify Course List',
        caption: 'Admin — Course List',
      },
      {
        src: '/images/acadify/acadify-createcourse.png',
        alt: 'Acadify Create Course',
        caption: 'Admin — Create Course',
      },
      
    ],
  },
  {
    id: 'nova-cart',
    index: '#02',
    slug: 'nova-cart',
    title: 'Nova Cart',
    category: 'Ecommerce · React Frontend',
    architectureTitle: 'Frontend Development',
    description:
      'A React ecommerce storefront with product search and filters, a persistent shopping cart, user account pages, and checkout screens.',
    capabilities: [
      'Product search and multi-criteria filtering',
      'Shopping cart saved in LocalStorage',
      'Reusable components and responsive layouts',
    ],
    tags: ['React', 'JavaScript', 'Context API', 'Tailwind CSS'],
    roleLabel: 'Storefront Architecture',
    icon: 'shopping-bag',
    screenshots: [
      {
        src: '/images/novacart/novacart-homepage.png',
        alt: 'NovaCart Homepage',
        caption: 'Homepage — Overview',
      },
       {
        src: '/images/novacart/novacart-allproductpage.png',
        alt: 'NovaCart All Products',
        caption: 'Product Catalog — Filters & Search',
      },
      {
       src: '/images/novacart/novacart-productdetailpage.png',
       alt: 'NovaCart Product Detail Page',
       caption: 'Product Details — Overview',
     },
       {
        src: '/images/novacart/novacart-cartpage.png',
        alt: 'NovaCart Cart Page',
        caption: 'Shopping Cart — Order Summary',
      },
      {
        src: '/images/novacart/novacart-checkoutpage.png',
        alt: 'NovaCart Checkout Page',
        caption: 'Checkout — Order Details',
      },
      {
        src: '/images/novacart/novacart-aboutpage.png',
        alt: 'NovaCart About Page',
        caption: 'About — Store Information',
      },
      {
        src: '/images/novacart/novacart-contactpage.png',
        alt: 'NovaCart Contact Page',
        caption: 'Contact — Inquiry Form',
      },  
      {
        src: '/images/novacart/novacart-profilepage.png',
        alt: 'NovaCart Profile Page',
        caption: 'Account — Profile',
      },  
       {
        src: '/images/novacart/novacart-loginpage.png',
        alt: 'NovaCart Login Page',
        caption: 'Account — Login',
      },
       {
        src: '/images/novacart/novacart-registerpage.png',
        alt: 'NovaCart Register Page',
        caption: 'Account — Registration',
      },

    ],
  },
  {
    id: 'upcube-pos',
    index: '#03',
    slug: 'upcube-pos',
    title: 'UpCube POS',
    category: 'Point of Sale · Laravel',
    architectureTitle: 'POS System Development',
    description:
      'A Laravel-based point-of-sale and inventory management system for handling products, purchases, sales, invoices, customers, suppliers, and reports.',
    capabilities: [
      'Barcode-assisted product lookup and checkout',
      'Stock tracking and low-stock monitoring',
      'Printable invoices and sales reports',
    ],
    tags: ['Laravel', 'PHP', 'Livewire', 'MySQL', 'REST APIs'],
    roleLabel: 'Retail Engine',
    icon: 'receipt',
    screenshots: [
      {
        src: '/images/upcube-pos/upcube-dashboardlight.png',
        alt: 'UpCube POS Light Dashboard',
        caption: 'Dashboard — Light Mode',
      },
      {
        src: '/images/upcube-pos/upcube-dashboarddark.png',
        alt: 'UpCube POS Dark Dashboard',
        caption: 'Dashboard — Dark Mode',
      },
      {
        src: '/images/upcube-pos/upcube-invoicecreate.png',
        alt: 'UpCube POS Create Invoice',
        caption: 'Invoices — Create Invoice',
      },
      {
        src: '/images/upcube-pos/upcube-invoiceall.png',
        alt: 'UpCube POS All Invoices',
        caption: 'Invoices — All Records',
      },
      {
        src: '/images/upcube-pos/upcube-invouceprint.png',
        alt: 'UpCube POS Invoice Print',
        caption: 'Invoice — Print Layout',
      },
      {
        src: '/images/upcube-pos/upcube-invoicereportprint.png',
        alt: 'UpCube POS Invoice Report Print',
        caption: 'Reports — Print Layout',
      },
      {
        src: '/images/upcube-pos/upcube-productall.png',
        alt: 'UpCube POS All Products',
        caption: 'Inventory — Products',
      },
      {
        src: '/images/upcube-pos/upcube-categoryall.png',
        alt: 'UpCube POS All Categories',
        caption: 'Inventory — Categories',
      },
      {
        src: '/images/upcube-pos/upcube-unitall.png',
        alt: 'UpCube POS All Units',
        caption: 'Inventory — Units',
      },
      {
        src: '/images/upcube-pos/upcube-purchaseall.png',
        alt: 'UpCube POS All Purchases',
        caption: 'Purchases — Records',
      },
      {
        src: '/images/upcube-pos/upcube-stockreportpdf.png',
        alt: 'UpCube POS Stock Report PDF',
        caption: 'Reports — Stock Report',
      },
      {
        src: '/images/upcube-pos/upcube-customerall.png',
        alt: 'UpCube POS All Customers',
        caption: 'Customers — Records',
      },
      {
        src: '/images/upcube-pos/upcube-creditwisecustomer.png',
        alt: 'UpCube POS Credit-Wise Customers',
        caption: 'Customers — Credit Report',
      },
      {
        src: '/images/upcube-pos/upcube-supplierall.png',
        alt: 'UpCube POS All Suppliers',
        caption: 'Suppliers — Records',
      },
    ],
  },
  {
    id: 'orvix-tech',
    index: '#04',
    slug: 'orvix-tech',
    title: 'Orvix Tech',
    category: 'Business Website · WordPress',
    architectureTitle: 'WordPress Development',
    description:
      'A WordPress business and ecommerce website built with Elementor and WooCommerce, featuring responsive page layouts, product listings, category pages, and a shopping experience.',
    capabilities: [
      'Custom page sections and reusable layouts',
      'WooCommerce product and shop integration',
      'Responsive layouts tested across screen sizes',
    ],
    tags: ['WordPress', 'Elementor', 'WooCommerce', 'PHP', 'CSS'],
    roleLabel: 'Corporate CMS',
    icon: 'monitor',
    screenshots: [
      {
        src: '/images/orvix-tech/orvix-homepage.png',
        alt: 'Orvix Tech Homepage',
        caption: 'Homepage — Hero & Overview',
      },
      {
        src: '/images/orvix-tech/orvix-homepage-full.png',
        alt: 'Orvix Tech Full Homepage',
        caption: 'Homepage — Full Page',
      },
      {
        src: '/images/orvix-tech/orvix-shop.png',
        alt: 'Orvix Tech Shop Catalog',
        caption: 'Shop — Product Catalog',
      },
      {
        src: '/images/orvix-tech/orvix-watches-category.png',
        alt: 'Orvix Tech Watches Category',
        caption: 'Category — Smart Watches',
      },
      {
        src: '/images/orvix-tech/orvix-product-detail.png',
        alt: 'Orvix Tech Product Detail Page',
        caption: 'Product Details — Rockerz 370',
      },
      {
        src: '/images/orvix-tech/orvix-cart.png',
        alt: 'Orvix Tech Shopping Cart',
        caption: 'Shopping Cart — Overview',
      },
      {
        src: '/images/orvix-tech/orvix-blog.png',
        alt: 'Orvix Tech Blog Archive',
        caption: 'Blog — Articles',
      },
      {
        src: '/images/orvix-tech/orvix-contact.png',
        alt: 'Orvix Tech Contact Page',
        caption: 'Contact — Support Form',
      },
    ],
  },
 {
  id: 'laptopgateway',
  index: '#05',
  slug: 'laptopgateway',
  title: 'LaptopGateway',
  category: 'Laptop Directory · WordPress',
  architectureTitle: 'Custom Data & Filtering',
  description:
    'A laptop directory built with WordPress custom post types and Advanced Custom Fields, featuring structured specifications, brand listings, and laptop comparison pages.',
  capabilities: [
    'Laptop specifications managed with ACF fields',
    'Side-by-side laptop specification comparison',
    'Brand archives powered by taxonomy queries',
    'Custom post types for structured laptop data',
    ],
  tags: ['WordPress Custom Theme', 'ACF', 'Custom Post Types', 'PHP', 'MySQL'],
  roleLabel: 'Data Index',
  icon: 'laptop',
  screenshots: [
    {
      src: '/images/laptopgateway/laptopgateway-homepage.png',
      alt: 'LaptopGateway Homepage Hero',
      caption: 'Homepage — Featured & Trending Laptops',
    },
    {
      src: '/images/laptopgateway/laptopgateway-homepage-full.png',
      alt: 'LaptopGateway Full Homepage',
      caption: 'Homepage — Full Page',
    },
    {
      src: '/images/laptopgateway/laptopgateway-hp-category.png',
      alt: 'LaptopGateway HP Brand Category',
      caption: 'Brand Archive — HP Laptops',
    },
    {
      src: '/images/laptopgateway/laptopgateway-laptop-detail.png',
      alt: 'LaptopGateway Laptop Detail Page',
      caption: 'Laptop Details — Lenovo LOQ Specifications',
    },
    {
      src: '/images/laptopgateway/laptopgateway-our-mission.png',
      alt: 'LaptopGateway Our Mission Page',
      caption: 'Our Mission — About the Project',
    },
    {
      src: '/images/laptopgateway/laptopgateway-support.png',
      alt: 'LaptopGateway Support Page',
      caption: 'Support — Help & Information',
    },
    {
      src: '/images/laptopgateway/laptopgateway-contact.png',
      alt: 'LaptopGateway Contact Us Page',
      caption: 'Contact — Inquiry Form',
    },
  ],
 }]

export function normalizeProjectScreenshots(project: Project): ProjectScreenshot[] {
  return project.screenshots.map((entry, idx) => {
    if (typeof entry === 'string') {
      return {
        id: `${project.slug}-${idx}`,
        src: entry,
        alt: `${project.title} screenshot ${idx + 1}`,
      };
    }

    return {
      id: `${project.slug}-${idx}`,
      src: entry.src,
      alt: entry.alt ?? `${project.title} screenshot ${idx + 1}`,
      caption: entry.caption,
    };
  });
}