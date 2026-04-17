/* ============================================
   LocalBizNetwork — App Logic
   ============================================ */

(function () {
  'use strict';

  // ==================== DATA ====================

  const SERVICE_CATEGORIES = [
    { name: 'Restaurants & Food', icon: '🍕', count: 1240 },
    { name: 'Beauty Salon', icon: '💇', count: 980 },
    { name: 'Plumber', icon: '🔧', count: 870 },
    { name: 'Electrician', icon: '⚡', count: 810 },
    { name: 'Photography', icon: '📸', count: 760 },
    { name: 'Accountant / CPA', icon: '📊', count: 720 },
    { name: 'Cleaning Services', icon: '🧹', count: 690 },
    { name: 'Landscaping', icon: '🌿', count: 650 },
    { name: 'Auto Repair', icon: '🚗', count: 620 },
    { name: 'Tutoring & Education', icon: '📚', count: 580 },
    { name: 'Personal Trainer', icon: '💪', count: 540 },
    { name: 'Carpentry', icon: '🪚', count: 510 },
    { name: 'Legal Services', icon: '⚖️', count: 490 },
    { name: 'Caterer', icon: '🍽️', count: 470 },
    { name: 'Marketing', icon: '📣', count: 450 },
    { name: 'Real Estate', icon: '🏠', count: 430 },
    { name: 'Pet Services', icon: '🐕', count: 410 },
    { name: 'IT Consulting', icon: '💻', count: 390 },
  ];

  const ALL_SERVICES = [
    'Accommodations / Bed & Breakfast', 'Accountants/CPA', 'Advertising', 'Agriculture',
    'Ambulance Services', 'Animals/Pets', 'Antique Shops', 'Appliance Repair', 'Art Galleries',
    'Artificial Intelligence', 'Attorney / Legal Services', 'Audio-Video Production',
    'Auto Sales & Repair', 'Bakery', 'Bank', 'Beauty Salon', 'Boating/Marina',
    'Books & Audio Books', 'Business Consultant', 'Business Marketing', 'Camping',
    'Car Rental', 'Carpentry', 'Carpet Cleaning', 'Caterer', 'Chamber of Commerce',
    'Childcare', 'Church', 'Cleaning Services', 'Coaching', 'Computer Consultant',
    'Computer Networking', 'Computer Software', 'Construction', 'Cosmetics', 'Credit Card Services',
    'Dance Instructor', 'Dentist', 'Digital Marketing', 'Doctor', 'Driving School',
    'Electrician', 'Electronics Repair', 'Emergency Services', 'Employment Agency',
    'Entertainment', 'Event Planner', 'Excavation', 'Exterminator', 'Fashion Designer',
    'Financial Advisor', 'Fitness Center', 'Flooring', 'Florist', 'Food Truck',
    'Funeral Home', 'Furniture', 'Graphic Designer', 'Grocery Store', 'Gym',
    'Hair Stylist', 'Handyman', 'Hardware Store', 'Health & Wellness', 'Heating & Cooling (HVAC)',
    'Home Inspector', 'Home Staging', 'Hospital', 'Hotel', 'House Painter',
    'Insurance Agent', 'Interior Designer', 'IT Consulting', 'Janitorial Services',
    'Jewelry Store', 'Junk Removal', 'Landscaping', 'Laundromat', 'Lawn Care',
    'Limousine Service', 'Locksmith', 'Marketing Agency', 'Massage Therapist',
    'Mechanic', 'Medical Equipment', 'Mortgage Broker', 'Moving Company', 'Music Lessons',
    'Nail Salon', 'Notary Public', 'Nursery / Garden Center', 'Nutritionist',
    'Office Supplies', 'Optometrist', 'Painting', 'Party Supplies', 'Pawn Shop',
    'Personal Trainer', 'Pest Control', 'Pet Grooming', 'Pharmacy', 'Photographer',
    'Physical Therapist', 'Pizza', 'Plumber', 'Podiatrist', 'Pool Services',
    'Pressure Washing', 'Printing Services', 'Private Investigator', 'Property Management',
    'Psychiatrist', 'Real Estate Agent', 'Recycling', 'Restaurant', 'Roofing',
    'Security Services', 'Senior Care', 'Sewing / Alterations', 'Sign Company',
    'Snow Removal', 'Solar Energy', 'Spa', 'Storage', 'Tailor',
    'Tattoo Parlor', 'Tax Preparation', 'Towing', 'Translation Services', 'Travel Agent',
    'Tree Service', 'Trucking', 'Tutoring', 'Upholstery', 'Urgent Care',
    'Veterinarian', 'Video Production', 'Waste Management', 'Web Designer',
    'Wedding Planner', 'Window Cleaning', 'Yoga Instructor',
  ];

  const US_STATES = [
    { abbr: 'AL', name: 'Alabama', count: 312 }, { abbr: 'AK', name: 'Alaska', count: 45 },
    { abbr: 'AZ', name: 'Arizona', count: 420 }, { abbr: 'AR', name: 'Arkansas', count: 198 },
    { abbr: 'CA', name: 'California', count: 1850 }, { abbr: 'CO', name: 'Colorado', count: 510 },
    { abbr: 'CT', name: 'Connecticut', count: 275 }, { abbr: 'DE', name: 'Delaware', count: 82 },
    { abbr: 'FL', name: 'Florida', count: 1420 }, { abbr: 'GA', name: 'Georgia', count: 680 },
    { abbr: 'HI', name: 'Hawaii', count: 95 }, { abbr: 'ID', name: 'Idaho', count: 128 },
    { abbr: 'IL', name: 'Illinois', count: 890 }, { abbr: 'IN', name: 'Indiana', count: 415 },
    { abbr: 'IA', name: 'Iowa', count: 220 }, { abbr: 'KS', name: 'Kansas', count: 195 },
    { abbr: 'KY', name: 'Kentucky', count: 285 }, { abbr: 'LA', name: 'Louisiana', count: 340 },
    { abbr: 'ME', name: 'Maine', count: 110 }, { abbr: 'MD', name: 'Maryland', count: 380 },
    { abbr: 'MA', name: 'Massachusetts', count: 520 }, { abbr: 'MI', name: 'Michigan', count: 620 },
    { abbr: 'MN', name: 'Minnesota', count: 380 }, { abbr: 'MS', name: 'Mississippi', count: 185 },
    { abbr: 'MO', name: 'Missouri', count: 410 }, { abbr: 'MT', name: 'Montana', count: 75 },
    { abbr: 'NE', name: 'Nebraska', count: 135 }, { abbr: 'NV', name: 'Nevada', count: 280 },
    { abbr: 'NH', name: 'New Hampshire', count: 95 }, { abbr: 'NJ', name: 'New Jersey', count: 620 },
    { abbr: 'NM', name: 'New Mexico', count: 145 }, { abbr: 'NY', name: 'New York', count: 1580 },
    { abbr: 'NC', name: 'North Carolina', count: 680 }, { abbr: 'ND', name: 'North Dakota', count: 52 },
    { abbr: 'OH', name: 'Ohio', count: 720 }, { abbr: 'OK', name: 'Oklahoma', count: 265 },
    { abbr: 'OR', name: 'Oregon', count: 350 }, { abbr: 'PA', name: 'Pennsylvania', count: 810 },
    { abbr: 'RI', name: 'Rhode Island', count: 68 }, { abbr: 'SC', name: 'South Carolina', count: 340 },
    { abbr: 'SD', name: 'South Dakota', count: 58 }, { abbr: 'TN', name: 'Tennessee', count: 480 },
    { abbr: 'TX', name: 'Texas', count: 1920 }, { abbr: 'UT', name: 'Utah', count: 230 },
    { abbr: 'VT', name: 'Vermont', count: 55 }, { abbr: 'VA', name: 'Virginia', count: 580 },
    { abbr: 'WA', name: 'Washington', count: 540 }, { abbr: 'WV', name: 'West Virginia', count: 112 },
    { abbr: 'WI', name: 'Wisconsin', count: 370 }, { abbr: 'WY', name: 'Wyoming', count: 38 },
  ];

  const SAMPLE_CITIES = [
    'New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Phoenix, AZ',
    'Philadelphia, PA', 'San Antonio, TX', 'San Diego, CA', 'Dallas, TX', 'San Jose, CA',
    'Austin, TX', 'Jacksonville, FL', 'Fort Worth, TX', 'Columbus, OH', 'Charlotte, NC',
    'Indianapolis, IN', 'San Francisco, CA', 'Seattle, WA', 'Denver, CO', 'Nashville, TN',
    'Oklahoma City, OK', 'El Paso, TX', 'Washington, DC', 'Boston, MA', 'Las Vegas, NV',
    'Portland, OR', 'Memphis, TN', 'Louisville, KY', 'Baltimore, MD', 'Milwaukee, WI',
    'Albuquerque, NM', 'Tucson, AZ', 'Fresno, CA', 'Mesa, AZ', 'Sacramento, CA',
    'Atlanta, GA', 'Kansas City, MO', 'Omaha, NE', 'Colorado Springs, CO', 'Raleigh, NC',
    'Long Beach, CA', 'Virginia Beach, VA', 'Miami, FL', 'Oakland, CA', 'Minneapolis, MN',
    'Tampa, FL', 'Tulsa, OK', 'Arlington, TX', 'New Orleans, LA', 'Cleveland, OH',
    'Honolulu, HI', 'Anaheim, CA', 'Lexington, KY', 'Stockton, CA', 'Bakersfield, CA',
    'Pittsburgh, PA', 'Anchorage, AK', 'Cincinnati, OH', 'Orlando, FL', 'Detroit, MI',
  ];

  const FEATURED_LISTINGS = [
    {
      name: 'Sunny Side Bakery & Café',
      category: 'Bakery',
      city: 'Austin, TX',
      rating: 4.9,
      reviews: 127,
      description: 'Artisan pastries, fresh bread, and locally-roasted coffee in the heart of East Austin.',
      icon: '🥐',
      featured: true,
    },
    {
      name: 'ProFix Plumbing Solutions',
      category: 'Plumber',
      city: 'Denver, CO',
      rating: 4.8,
      reviews: 89,
      description: 'Licensed plumbers serving the greater Denver area. 24/7 emergency service available.',
      icon: '🔧',
      featured: true,
    },
    {
      name: 'Glow Beauty Studio',
      category: 'Beauty Salon',
      city: 'Miami, FL',
      rating: 4.9,
      reviews: 215,
      description: 'Full-service beauty salon specializing in cuts, color, skincare, and bridal packages.',
      icon: '💇‍♀️',
      featured: true,
    },
    {
      name: 'Sharp Lens Photography',
      category: 'Photography',
      city: 'Portland, OR',
      rating: 5.0,
      reviews: 64,
      description: 'Wedding, portrait, and commercial photography with a natural, editorial style.',
      icon: '📸',
      featured: false,
    },
    {
      name: 'GreenScape Landscaping',
      category: 'Landscaping',
      city: 'Charlotte, NC',
      rating: 4.7,
      reviews: 156,
      description: 'Residential and commercial landscaping, lawn care, and outdoor living spaces.',
      icon: '🌿',
      featured: true,
    },
    {
      name: 'TrueBooks Accounting',
      category: 'Accountant / CPA',
      city: 'Chicago, IL',
      rating: 4.8,
      reviews: 73,
      description: 'Small business accounting, tax prep, and bookkeeping for solopreneurs.',
      icon: '📊',
      featured: false,
    },
    {
      name: 'Spark Electric Co.',
      category: 'Electrician',
      city: 'San Diego, CA',
      rating: 4.6,
      reviews: 98,
      description: 'Residential electrical services, panel upgrades, EV charger installation.',
      icon: '⚡',
      featured: true,
    },
    {
      name: 'FreshStart Cleaning',
      category: 'Cleaning Services',
      city: 'Nashville, TN',
      rating: 4.9,
      reviews: 182,
      description: 'Eco-friendly residential and office cleaning with flexible scheduling.',
      icon: '🧹',
      featured: false,
    },
  ];

  const RECENT_BUSINESSES = [
    { name: 'Apex Fitness Studio', category: 'Gym', city: 'Seattle, WA', icon: '💪', time: '2 hours ago' },
    { name: 'Little Paws Grooming', category: 'Pet Grooming', city: 'Raleigh, NC', icon: '🐕', time: '5 hours ago' },
    { name: 'Rivera Tax Services', category: 'Tax Prep', city: 'Houston, TX', icon: '📋', time: '8 hours ago' },
    { name: 'Blue Mountain HVAC', category: 'Heating & Cooling', city: 'Denver, CO', icon: '❄️', time: '12 hours ago' },
    { name: 'The Creative Loft', category: 'Art Galleries', city: 'Brooklyn, NY', icon: '🎨', time: '1 day ago' },
    { name: 'WiseOwl Tutoring', category: 'Tutoring', city: 'Boston, MA', icon: '📚', time: '1 day ago' },
  ];

  const TESTIMONIALS = [
    {
      quote: 'LocalBizNetwork helped me get found by customers in my own neighborhood. Within the first month of my featured listing, I got 12 new clients. Best $99 I ever spent on marketing.',
      author: 'Maria Gonzales',
      role: 'Owner, Glow Beauty Studio — Miami, FL',
    },
    {
      quote: 'As a solopreneur, I can\'t afford to compete on Yelp or Google Ads. LBN levels the playing field. My profile page actually ranks on the first page of Google for "plumber in Denver."',
      author: 'James Mitchell',
      role: 'Owner, ProFix Plumbing — Denver, CO',
    },
    {
      quote: 'I was skeptical at first, but the SEO blog articles they write for premium members are genuinely good. They understand small business and the content actually drives traffic.',
      author: 'Sarah Chen',
      role: 'Owner, TrueBooks Accounting — Chicago, IL',
    },
    {
      quote: 'The support team is incredible — actual humans who respond within hours. They even helped me optimize my listing photos. You don\'t get that kind of service from the big platforms.',
      author: 'David Okafor',
      role: 'Owner, Sharp Lens Photography — Portland, OR',
    },
  ];

  // ==================== DOM REFS ====================

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ==================== HEADER ====================

  const header = $('#siteHeader');
  const mobileToggle = $('#mobileMenuToggle');
  const mobileNav = $('#mobileNav');
  const moreBtn = $('#moreMenuBtn');
  const moreMenu = $('#moreMenu');

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 20);
    lastScroll = y;
  }, { passive: true });

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    mobileNav.classList.toggle('active');
  });

  moreBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    moreMenu.classList.toggle('active');
    moreBtn.setAttribute('aria-expanded', moreMenu.classList.contains('active'));
  });

  document.addEventListener('click', () => {
    moreMenu.classList.remove('active');
    moreBtn.setAttribute('aria-expanded', 'false');
  });

  // Close mobile nav on link click
  $$('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      mobileNav.classList.remove('active');
    });
  });

  // ==================== SEARCH AUTOCOMPLETE ====================

  const serviceInput = $('#serviceInput');
  const serviceDropdown = $('#serviceDropdown');
  const locationInput = $('#locationInput');
  const locationDropdown = $('#locationDropdown');
  const geolocateBtn = $('#geolocateBtn');
  const searchBtn = $('#searchBtn');

  function createAutocomplete(input, dropdown, dataSource, iconSvg) {
    let highlightedIdx = -1;

    function render(items) {
      if (!items.length) {
        dropdown.classList.remove('active');
        return;
      }
      dropdown.innerHTML = items.map((item, i) => {
        const text = typeof item === 'string' ? item : item.name || item;
        return `<div class="autocomplete-item${i === highlightedIdx ? ' highlighted' : ''}" data-value="${text}">
          <span class="autocomplete-item-icon">${iconSvg}</span>
          <span>${highlightMatch(text, input.value)}</span>
        </div>`;
      }).join('');
      dropdown.classList.add('active');

      dropdown.querySelectorAll('.autocomplete-item').forEach(el => {
        el.addEventListener('mousedown', (e) => {
          e.preventDefault();
          input.value = el.dataset.value;
          dropdown.classList.remove('active');
        });
      });
    }

    function highlightMatch(text, query) {
      if (!query) return text;
      const idx = text.toLowerCase().indexOf(query.toLowerCase());
      if (idx === -1) return text;
      return text.slice(0, idx) + '<span class="match">' + text.slice(idx, idx + query.length) + '</span>' + text.slice(idx + query.length);
    }

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      highlightedIdx = -1;
      if (q.length < 1) { dropdown.classList.remove('active'); return; }
      const filtered = dataSource.filter(item => {
        const name = typeof item === 'string' ? item : item.name || '';
        return name.toLowerCase().includes(q);
      }).slice(0, 8);
      render(filtered);
    });

    input.addEventListener('keydown', (e) => {
      const items = dropdown.querySelectorAll('.autocomplete-item');
      if (!items.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); highlightedIdx = Math.min(highlightedIdx + 1, items.length - 1); updateHighlight(items); }
      if (e.key === 'ArrowUp') { e.preventDefault(); highlightedIdx = Math.max(highlightedIdx - 1, 0); updateHighlight(items); }
      if (e.key === 'Enter' && highlightedIdx >= 0) { e.preventDefault(); input.value = items[highlightedIdx].dataset.value; dropdown.classList.remove('active'); }
      if (e.key === 'Escape') { dropdown.classList.remove('active'); }
    });

    function updateHighlight(items) {
      items.forEach((el, i) => el.classList.toggle('highlighted', i === highlightedIdx));
      if (items[highlightedIdx]) items[highlightedIdx].scrollIntoView({ block: 'nearest' });
    }

    input.addEventListener('blur', () => setTimeout(() => dropdown.classList.remove('active'), 200));
    input.addEventListener('focus', () => { if (input.value.trim().length >= 1) input.dispatchEvent(new Event('input')); });
  }

  const searchIcon = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="2"/><path d="M13.5 13.5L17 17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const pinIcon = '<svg width="16" height="16" viewBox="0 0 20 20" fill="none"><path d="M10 2C6.68 2 4 4.68 4 8C4 12.5 10 18 10 18S16 12.5 16 8C16 4.68 13.32 2 10 2Z" fill="currentColor" opacity="0.5"/></svg>';

  createAutocomplete(serviceInput, serviceDropdown, ALL_SERVICES, searchIcon);
  createAutocomplete(locationInput, locationDropdown, SAMPLE_CITIES, pinIcon);

  // Geolocation
  geolocateBtn.addEventListener('click', () => {
    if (!navigator.geolocation) return;
    geolocateBtn.classList.add('active');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const resp = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`);
          const data = await resp.json();
          const city = data.address.city || data.address.town || data.address.village || '';
          const state = data.address.state || '';
          locationInput.value = city && state ? `${city}, ${state}` : city || state;
        } catch {
          locationInput.value = 'Location detected';
        }
      },
      () => { geolocateBtn.classList.remove('active'); },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  });

  // Search button
  searchBtn.addEventListener('click', () => {
    const s = serviceInput.value.trim();
    const l = locationInput.value.trim();
    if (s || l) {
      const params = new URLSearchParams();
      if (s) params.set('q', s);
      if (l) params.set('location', l);
      window.location.href = `/search?${params.toString()}`;
    }
  });

  // Popular search tags
  $$('.search-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      serviceInput.value = tag.dataset.service;
      serviceInput.focus();
    });
  });

  // ==================== CATEGORIES ====================

  const categoryGrid = $('#categoryGrid');
  SERVICE_CATEGORIES.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'category-card fade-in-up';
    card.innerHTML = `
      <div class="category-icon">${cat.icon}</div>
      <div class="category-name">${cat.name}</div>
      <div class="category-count">${cat.count.toLocaleString()} listings</div>
    `;
    card.addEventListener('click', () => {
      serviceInput.value = cat.name;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => serviceInput.focus(), 500);
    });
    categoryGrid.appendChild(card);
  });

  // ==================== LISTINGS ====================

  const listingsGrid = $('#listingsGrid');

  function renderStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      html += i <= Math.round(rating)
        ? '<svg class="listing-star" width="14" height="14" viewBox="0 0 14 14"><path d="M7 1L8.8 4.6L12.8 5.2L9.9 8L10.6 12L7 10.2L3.4 12L4.1 8L1.2 5.2L5.2 4.6L7 1Z" fill="currentColor"/></svg>'
        : '<svg class="listing-star listing-star--empty" width="14" height="14" viewBox="0 0 14 14"><path d="M7 1L8.8 4.6L12.8 5.2L9.9 8L10.6 12L7 10.2L3.4 12L4.1 8L1.2 5.2L5.2 4.6L7 1Z" fill="currentColor"/></svg>';
    }
    return html;
  }

  FEATURED_LISTINGS.forEach(listing => {
    const card = document.createElement('div');
    card.className = 'listing-card fade-in-up';
    card.innerHTML = `
      <div class="listing-image-placeholder">${listing.icon}</div>
      <div class="listing-body">
        <div class="listing-badges">
          ${listing.featured ? '<span class="listing-badge listing-badge--featured">★ Featured</span>' : ''}
          <span class="listing-badge listing-badge--category">${listing.category}</span>
        </div>
        <h3 class="listing-title">${listing.name}</h3>
        <div class="listing-location">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none"><path d="M10 2C6.68 2 4 4.68 4 8C4 12.5 10 18 10 18S16 12.5 16 8C16 4.68 13.32 2 10 2Z" fill="currentColor"/></svg>
          ${listing.city}
        </div>
        <div class="listing-rating">
          <div class="listing-stars">${renderStars(listing.rating)}</div>
          <span class="listing-rating-text">${listing.rating} (${listing.reviews} reviews)</span>
        </div>
        <p class="listing-description">${listing.description}</p>
      </div>
      <a href="/listing/${listing.name.toLowerCase().replace(/\s+/g, '-')}" class="listing-cta">View Details →</a>
    `;
    listingsGrid.appendChild(card);
  });

  // ==================== STATE BROWSER ====================

  const stateGrid = $('#stateGrid');
  US_STATES.forEach(state => {
    const card = document.createElement('a');
    card.className = 'state-card fade-in-up';
    card.href = `/united-states/${state.name.toLowerCase().replace(/\s+/g, '-')}`;
    card.innerHTML = `
      <span>${state.name}</span>
      <span class="state-count">${state.count}</span>
    `;
    stateGrid.appendChild(card);
  });

  // ==================== RECENTLY ADDED ====================

  const recentFeed = $('#recentFeed');
  RECENT_BUSINESSES.forEach(biz => {
    const item = document.createElement('div');
    item.className = 'recent-item fade-in-up';
    item.innerHTML = `
      <div class="recent-avatar" style="background: var(--teal-50)">${biz.icon}</div>
      <div class="recent-info">
        <div class="recent-name">${biz.name}</div>
        <div class="recent-meta">${biz.category} · ${biz.city}</div>
      </div>
      <div class="recent-time">${biz.time}</div>
    `;
    recentFeed.appendChild(item);
  });

  // ==================== TESTIMONIALS ====================

  const track = $('#testimonialTrack');
  const dotsContainer = $('#testimonialDots');
  let currentTestimonial = 0;

  TESTIMONIALS.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML = `
      <div class="testimonial-quote">${t.quote}</div>
      <div class="testimonial-author">${t.author}</div>
      <div class="testimonial-role">${t.role}</div>
    `;
    track.appendChild(card);

    const dot = document.createElement('div');
    dot.className = `testimonial-dot${i === 0 ? ' active' : ''}`;
    dot.addEventListener('click', () => goToTestimonial(i));
    dotsContainer.appendChild(dot);
  });

  function goToTestimonial(idx) {
    currentTestimonial = idx;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dotsContainer.querySelectorAll('.testimonial-dot').forEach((d, i) => d.classList.toggle('active', i === idx));
  }

  $('#testimonialPrev').addEventListener('click', () => {
    goToTestimonial(currentTestimonial > 0 ? currentTestimonial - 1 : TESTIMONIALS.length - 1);
  });
  $('#testimonialNext').addEventListener('click', () => {
    goToTestimonial(currentTestimonial < TESTIMONIALS.length - 1 ? currentTestimonial + 1 : 0);
  });

  // Auto-advance every 6 seconds
  setInterval(() => {
    goToTestimonial(currentTestimonial < TESTIMONIALS.length - 1 ? currentTestimonial + 1 : 0);
  }, 6000);

  // ==================== ANIMATED COUNTERS ====================

  const counters = $$('.about-stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * eased).toLocaleString() + (target >= 1000 ? '+' : '');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  // ==================== SCROLL REVEAL ====================

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  function initReveal() {
    $$('.fade-in-up').forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 8, 5) * 0.07}s`;
      revealObserver.observe(el);
    });
  }
  initReveal();

  // ==================== VIEW ALL CATEGORIES ====================

  const viewAllBtn = $('#viewAllCategoriesBtn');
  let allCategoriesShown = false;

  viewAllBtn.addEventListener('click', () => {
    if (allCategoriesShown) return;
    allCategoriesShown = true;

    const extraCategories = [
      { name: 'Web Designer', icon: '🌐', count: 380 },
      { name: 'Dentist', icon: '🦷', count: 350 },
      { name: 'Event Planner', icon: '🎉', count: 340 },
      { name: 'Yoga Instructor', icon: '🧘', count: 320 },
      { name: 'Moving Company', icon: '📦', count: 310 },
      { name: 'Locksmith', icon: '🔑', count: 290 },
      { name: 'Roofing', icon: '🏗️', count: 280 },
      { name: 'Insurance Agent', icon: '🛡️', count: 270 },
      { name: 'Florist', icon: '💐', count: 260 },
      { name: 'HVAC', icon: '🌡️', count: 250 },
      { name: 'Music Lessons', icon: '🎵', count: 240 },
      { name: 'Tattoo Parlor', icon: '🎨', count: 220 },
    ];

    extraCategories.forEach(cat => {
      const card = document.createElement('div');
      card.className = 'category-card fade-in-up';
      card.innerHTML = `
        <div class="category-icon">${cat.icon}</div>
        <div class="category-name">${cat.name}</div>
        <div class="category-count">${cat.count.toLocaleString()} listings</div>
      `;
      card.addEventListener('click', () => {
        serviceInput.value = cat.name;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      categoryGrid.appendChild(card);
    });

    viewAllBtn.textContent = 'All Categories Shown';
    viewAllBtn.disabled = true;
    viewAllBtn.style.opacity = '0.5';

    setTimeout(initReveal, 50);
  });

})();
