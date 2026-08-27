const clinicContent = {
  clinic: {
    name: 'Imtiaz Dental Care Clinic',
    tagline: 'Dental Clinic',
    description: 'Imtiaz Dental Care Clinic offers professional family dentistry, cosmetic treatments, preventive care, and smile restoration in a modern, patient-first environment.',
    phone: '+923023714441',
    email: 'beastbro935@gmail.com',
    address: 'Adda, Swat Deolai, 19070',
    city: 'Swat',
    hours: {
      weekdays: 'Saturday to Thursday: 9:00 AM to 8:00 PM',
      saturday: 'Saturday to Thursday: 9:00 AM to 8:00 PM',
    },
    copyright: '© 2026 Imtiaz Dental Care Clinic. All rights reserved.',
    socialLinks: [
      { label: 'Instagram', url: 'https://www.instagram.com', icon: 'bi-instagram' },
      { label: 'Facebook', url: 'https://www.facebook.com', icon: 'bi-facebook' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com', icon: 'bi-linkedin' },
    ],
    mapEmbedUrl: 'https://www.google.com/maps?q=Adda%20Swat%20Deolai%2019070&z=14&output=embed',
  },

  hero: {
    eyebrow: 'Precision dental care',
    title: 'Smile. Reimagined.',
    description:
      'Thoughtful dentistry designed for confident living, advanced aesthetic outcomes, and a calmer patient experience from first consultation to final reveal.',
    primaryButton: 'Book Appointment',
    secondaryButton: 'Explore Care',
    image: 'assets/images/hero.jpg',
    fallbackImage: 'assets/images/hero.svg',
  },

  about: {
    eyebrow: 'About the clinic',
    heading: 'A calmer, more precise approach to modern dental care.',
    story:
      'White Pearl Dental was built around one idea: exceptional care should feel elevated, reassuring, and deeply personal from the very first visit.',
    extra:
      'We combine advanced diagnostics, minimally invasive techniques, and tailored treatment planning to help every patient feel informed, comfortable, and genuinely cared for.',
    missionTitle: 'Our mission',
    missionDescription:
      'To shape healthier, more confident smiles through thoughtful technology, transparent care, and a luxury-level patient experience.',
    certifications: [
      'Advanced restorative and cosmetic treatment planning',
      'Comfort-first clinical protocols and gentle patient experience',
      'Recognized for family, aesthetic, and preventive dental excellence',
    ],
  },

  doctor: {
    name: 'Dr. Imtiaz Ali',
    credentials: 'BDS · Cosmetic & Restorative Dentistry',
    role: 'Lead Dentist',
    description:
      'Dr. Imtiaz Ali focuses on modern, minimally invasive care that balances aesthetics, comfort, and durability.',
    experience: '12 years in clinical practice',
    specialization: 'Focused on smile design',
    image: 'assets/images/doctor.jpg',
    fallbackImage: 'assets/images/doctor.svg',
  },

  stats: [
    { value: 500, suffix: '+', label: 'Patients' },
    { value: 15, suffix: '+', label: 'Years Experience' },
    { value: 98, suffix: '%', label: 'Satisfaction' },
    { value: 12, suffix: '', label: 'Specialists' },
  ],

  services: [
    {
      title: 'General Cleaning',
      description: 'Preventive hygiene appointments to keep your teeth bright, healthy, and free of buildup.',
      icon: 'bi-stars',
      link: '#contact',
    },
    {
      title: 'Teeth Whitening',
      description: 'Professional whitening treatments designed to brighten your smile safely and noticeably.',
      icon: 'bi-sun',
      link: '#contact',
    },
    {
      title: 'Braces & Aligners',
      description: 'Custom orthodontic solutions that improve alignment while supporting long-term oral health.',
      icon: 'bi-capsule',
      link: '#contact',
    },
    {
      title: 'Root Canal',
      description: 'Comfort-focused therapy aimed at relieving pain and restoring healthy function with precision.',
      icon: 'bi-bandaid',
      link: '#contact',
    },
    {
      title: 'Dental Implants',
      description: 'Stable, natural-looking replacement solutions that help restore confidence and bite strength.',
      icon: 'bi-clipboard2-plus',
      link: '#contact',
    },
    {
      title: 'Cosmetic Dentistry',
      description: 'Smile enhancements such as veneers and bonding to refine shape, color, and overall appearance.',
      icon: 'bi-heart-pulse',
      link: '#contact',
    },
  ],

  gallery: [
    {
      beforeImage: 'assets/images/gallery/case-1-after.jpeg',
      afterImage: 'assets/images/gallery/case-1-before.jpeg',
      fallbackImage: 'assets/images/gallery/fallback-case.svg',
      beforeLabel: 'Before',
      afterLabel: 'After',
      alt: 'Dental smile transformation before and after treatment',
    },
    {
      beforeImage: 'assets/images/gallery/case-2-after.jpeg',
      afterImage: 'assets/images/gallery/case-2-before.jpeg',
      fallbackImage: 'assets/images/gallery/fallback-case.svg',
      beforeLabel: 'Before',
      afterLabel: 'After',
      alt: 'Teeth whitening result before and after treatment',
    },
    {
      beforeImage: 'assets/images/gallery/case-3-after.jpeg',
      afterImage: 'assets/images/gallery/case-3-before.jpeg',
      fallbackImage: 'assets/images/gallery/fallback-case.svg',
      beforeLabel: 'Before',
      afterLabel: 'After',
      alt: 'Dental alignment improvement before and after treatment',
    },
  ],

  testimonials: [
    {
      name: 'Sarah L.',
      treatment: 'Teeth Whitening',
      quote: 'The whole visit felt calm and professional. My whitening treatment was easy and the results were beautiful.',
      rating: 5,
    },
    {
      name: 'Daniel M.',
      treatment: 'Root Canal',
      quote: 'They explained every step clearly and made my root canal experience feel manageable and stress-free.',
      rating: 5,
    },
    {
      name: 'Rachel T.',
      treatment: 'Braces & Aligners',
      quote: 'My daughter’s aligner treatment was handled with such care. The clinic feels warm and highly professional.',
      rating: 5,
    },
    {
      name: 'Marcus P.',
      treatment: 'Dental Implants',
      quote: 'The dental implant process was explained with patience and reassurance from start to finish.',
      rating: 5,
    },
    {
      name: 'Priya S.',
      treatment: 'General Cleaning',
      quote: 'A spotless clinic, kind staff, and treatment plans that actually feel personal. I always leave confident.',
      rating: 5,
    },
    {
      name: 'Monica V.',
      treatment: 'Cosmetic Dentistry',
      quote: 'My smile makeover was carefully designed around my goals, and the final result exceeded my expectations.',
      rating: 5,
    },
  ],

  pricing: [
    {
      name: 'Basic',
      price: 5000,
      currency: 'PKR',
      period: '/visit',
      features: ['Routine checkup', 'Professional cleaning', 'Digital exam review', 'Care guidance'],
      featured: false,
      buttonLabel: 'Choose Basic',
    },
    {
      name: 'Standard',
      price: 17000,
      currency: 'PKR',
      period: '/visit',
      features: ['Everything in Basic', 'Whitening consultation', 'Fluoride treatment', 'Priority booking'],
      featured: true,
      badge: 'Most Popular',
      buttonLabel: 'Choose Standard',
    },
    {
      name: 'Premium',
      price: 30000,
      currency: 'PKR',
      period: '/visit',
      features: ['Everything in Standard', 'Smile design consult', 'Custom cosmetic planning', 'Follow-up care support'],
      featured: false,
      buttonLabel: 'Choose Premium',
    },
  ],

  faq: [
    {
      question: 'How often should I schedule a cleaning?',
      answer: 'Most patients benefit from a checkup and cleaning every six months. We may recommend more frequent visits depending on gum health and risk factors.',
      open: true,
    },
    {
      question: 'Do you accept new patients?',
      answer: 'Yes. Our clinic welcomes new patients for preventive, restorative, and cosmetic dentistry with flexible appointment scheduling.',
      open: false,
    },
    {
      question: 'Is whitening treatment safe?',
      answer: 'Professional whitening is safe when performed under dental supervision. We assess enamel condition and sensitivity before recommending a plan.',
      open: false,
    },
    {
      question: 'How long does an aligner treatment take?',
      answer: 'Treatment length varies by case complexity, though many patients complete aligner therapy in several months to a year.',
      open: false,
    },
    {
      question: 'What should I do in a dental emergency?',
      answer: 'Call the clinic as soon as possible and, if needed, use gauze, a cold compress, and avoid placing aspirin directly on the gums.',
      open: false,
    },
    {
      question: 'Do you provide cosmetic consultations?',
      answer: 'Yes. We offer personalized cosmetic consultations to review whitening, veneers, bonding, and smile design treatments.',
      open: false,
    },
  ],
};

window.clinicContent = clinicContent;
