// components/menuData.js
"use client";

const menuData = [
  {
    name: "Buy",
    path: "/buy",
    submenu: [
      {
        title: "Popular Choices",
        items: [
          { label: "Ready to Move", path: "/property" },
          { label: "Owner Properties", path: "/property" },
          { label: "Budget Homes", path: "/property" },
          { label: "Premium Homes", path: "/premium-home" },
        ],
      },
      {
        title: "Property Type",
        items: [
          { label: "Flats", path: "/property" },
          { label: "Villas", path: "/property" },
          { label: "Plots", path: "/property" },
        ],
      },
      {
        title: "Budget Range",
        items: [
          { label: "Under ₹50L", path: "/property" },
          { label: "₹50L–₹1Cr", path: "/property" },
          { label: "₹1Cr–₹1.5Cr", path: "/property" },
        ],
      },
      {
        title: "Explore",
        items: [
          { label: "Localities in Mumbai", path: "/localities" },
          { label: "Projects in Mumbai", path: "/project-in" },
          { label: "Find an Agent", path: "/agents" },
          { label: "Home Interiors in Mumbai", path: "/home-interiorproperty" },
          { label: "Home Interiors ", path: "/interior-home" },

        ],
      },
      // {
      //   title: "Buying Tools",
      //   items: [
      //     { label: "Localities in Indore", path: "/property" },
      //     { label: "Projects in Indore", path: "/projects" },
      //     { label: "Find an Agent", path: "/agents" },
      //     { label: "Home Interiors in Indore", path: "/" },

      //   ],
      // },

    ],
  },
  {
    name: "Rent",
    path: "/rent",
    submenu: [
      {
        title: "Popular Choices",
        items: [
          { label: "Owner Properties", path: "/property" },
          { label: "Verified Properties", path: "/property" },
          { label: "Furnished Homes", path: "/property" },
          { label: "Bachelor Friendly Homes", path: "/property" },
          { label: "Immediately Available", path: "/property" },
        ],
      },
      {
        title: "Property Types",
        items: [
          { label: "Flat for rent in Indore", path: "/property" },
          { label: "House for rent in Indore", path: "/property" },
          { label: "Villa for rent in Indore", path: "/property" },
          // { label: "PG in Indore", path: "/rent/pg-indore" },
          { label: "Office Space in Indore", path: "/property" },
          { label: "Commercial Space in Indore", path: "/property" },
          // { label: "Coliving Space in Indore", path: "/rent/coliving-indore" },
          // { label: "Student Hostels in Indore", path: "/rent/student-hostels-indore" },
        ],
      },
      {
        title: "Budget",
        items: [
          { label: "Under ₹10,000", path: "/property" },
          { label: "₹10,000 – ₹15,000", path: "/property" },
          { label: "₹15,000 – ₹25,000", path: "/property" },
          { label: "Above ₹25,000", path: "/property" },
        ],
      },
      {
        title: "Explore",
        items: [
          { label: "Localities", path: "/property" },
          { label: "Buy vs Rent", path: "/buy-vs-rent" },
          { label: "Find an Agent", path: "/agents" },
          { label: "Share Requirement", path: "/share-requirement" },
          { label: "Property Services", path: "/property-services" },
          // { label: "Rent Agreement", path: "/rent-agreement" },
        ],
      },
    ],
  },


  {
    name: "Sell",
    path: "/sell",
    submenu: [
      {
        title: "For Owner",
        items: [
          { label: "Post Property", badge: "FREE", path: "/sell/post-property" },
          { label: "My Dashboard", path: "/sell/owner-dashboard" },
          { label: "Sell / Rent Ad Packages", path: "/sell/ad-packages" },
          { label: "+91 9870 260 930", path: "tel:+919870260930" },
          { label: "Email Us", path: "mailto:support@example.com" },
        ],
      },
      {
        title: "For Agent & Builder",
        items: [
          { label: "My Dashboard", path: "/sell/agent-dashboard" },
          { label: "Developer Lounge", path: "/sell/developer-lounge" },
          { label: "Sales Enquiry", path: "/sell/sales-enquiry" },
          { label: "Ad Packages", path: "/sell/ad-packages-agent" },
          { label: "0120-5153525", path: "tel:01205153525" },
        ],
      },
      // {
      //   title: "Selling Tools",
      //   items: [
      //     { label: "Property Valuation", path: "/tools/property-valuation" },
      //     { label: "Find an Agent", path: "/agents" },
      //     { label: "Rates & Trends", path: "/rates-trends" },
      //     { label: "PropWorth", path: "/tools/propworth" },
      //     { label: "Digipin", path: "/tools/digipin" },
      //   ],
      // },
    ],
  },
  {
    name: "Our Projects",
    path: "/projects",
  },
  {
    name: "Home Loans",
    path: "/loan",
  },
  {
    name: "Home Interiors",
    path: "/home-interiors",
    submenu: [
      {
        title: "Explore our services",
        items: [
          {
            label: "Home Interior Design Services",
            path: "/home-interiors/design-services",
          },
        ],
      },
    ],
  }

];

export default menuData;
