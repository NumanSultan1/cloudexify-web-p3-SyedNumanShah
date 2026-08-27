const escapeHtml = (value = '') => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/\"/g, '&quot;')
  .replace(/'/g, '&#039;');

document.addEventListener('DOMContentLoaded', () => {
  const content = (window.loadContent ? window.loadContent() : (window.clinicContent || {}));
  window.clinicContent = content;

  const renderClinicInfo = () => {
    const clinic = content.clinic || {};
    const hero = content.hero || {};
    const doctor = content.doctor || {};
    const about = content.about || {};
    const gallery = content.gallery || [];
    const testimonials = content.testimonials || [];
    const pricing = content.pricing || [];
    const faq = content.faq || [];

    const brandName = document.getElementById('brandName');
    const brandTag = document.getElementById('brandTag');
    const footerBrandName = document.getElementById('footerBrandName');
    const footerBrandTag = document.getElementById('footerBrandTag');

    if (brandName) brandName.textContent = clinic.name || 'White Pearl';
    if (brandTag) brandTag.textContent = clinic.tagline || 'Dental Clinic';
    if (footerBrandName) footerBrandName.textContent = clinic.name || 'White Pearl';
    if (footerBrandTag) footerBrandTag.textContent = clinic.tagline || 'Dental Clinic';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', clinic.description || 'White Pearl Dental Clinic offers professional family dentistry, cosmetic treatments, preventive care, and smile restoration in a modern, patient-first environment.');
    }

    const heroEyebrow = document.getElementById('heroEyebrow');
    const heroTitle = document.getElementById('heroTitle');
    const heroDescription = document.getElementById('heroDescription');
    const heroPrimaryButton = document.getElementById('heroPrimaryButton');
    const heroSecondaryButton = document.getElementById('heroSecondaryButton');

    if (heroEyebrow) heroEyebrow.textContent = hero.eyebrow || 'Modern Family Dentistry';
    if (heroTitle) heroTitle.textContent = hero.title || 'Smiles designed for comfort, confidence, and lasting health.';
    if (heroDescription) heroDescription.textContent = hero.description || '';
    if (heroPrimaryButton) heroPrimaryButton.textContent = hero.primaryButton || 'Book Appointment';
    if (heroSecondaryButton) heroSecondaryButton.textContent = hero.secondaryButton || 'View Services';

    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
      const heroImage = hero.image || 'assets/images/hero.svg';
      heroSection.style.backgroundImage = `linear-gradient(90deg, rgba(11, 28, 42, 0.75), rgba(11, 28, 42, 0.5)), url('${heroImage}')`;
    }

    const aboutEyebrow = document.getElementById('aboutEyebrow');
    const aboutHeading = document.getElementById('aboutHeading');
    const aboutStory = document.getElementById('aboutStory');
    const aboutExtra = document.getElementById('aboutExtra');
    const missionTitle = document.getElementById('missionTitle');
    const missionDescription = document.getElementById('missionDescription');
    const certList = document.getElementById('certList');

    if (aboutEyebrow) aboutEyebrow.textContent = about.eyebrow || 'About Our Clinic';
    if (aboutHeading) aboutHeading.textContent = about.heading || 'Thoughtful dentistry built on trust and personalized care.';
    if (aboutStory) aboutStory.textContent = about.story || '';
    if (aboutExtra) aboutExtra.textContent = about.extra || '';
    if (missionTitle) missionTitle.textContent = about.missionTitle || 'Our mission';
    if (missionDescription) missionDescription.textContent = about.missionDescription || '';

    if (certList) {
      certList.innerHTML = (about.certifications || []).map((item) => `
        <li><i class="bi bi-check-circle-fill"></i> ${item}</li>
      `).join('');
    }

    const doctorImage = document.getElementById('doctorImage');
    if (doctorImage) {
      const doctorSrc = doctor.image || 'assets/images/doctor.svg';
      doctorImage.src = doctorSrc;
      doctorImage.alt = `${doctor.name || 'Doctor'} portrait`;
      doctorImage.onerror = () => {
        doctorImage.src = doctor.fallbackImage || 'assets/images/fallback-doctor.svg';
      };
    }

    const doctorName = document.getElementById('doctorName');
    const doctorCredentials = document.getElementById('doctorCredentials');
    const doctorRole = document.getElementById('doctorRole');
    const doctorDescription = document.getElementById('doctorDescription');
    const doctorExperience = document.getElementById('doctorExperience');
    const doctorSpecialization = document.getElementById('doctorSpecialization');

    if (doctorName) doctorName.textContent = doctor.name || 'Dr. Amelia Hart';
    if (doctorCredentials) doctorCredentials.textContent = doctor.credentials || 'DDS, MSD · Cosmetic & Restorative Dentistry';
    if (doctorRole) doctorRole.textContent = doctor.role || 'Lead Dentist';
    if (doctorDescription) doctorDescription.textContent = doctor.description || '';
    if (doctorExperience) doctorExperience.innerHTML = `<i class="bi bi-award"></i> ${doctor.experience || '12 years in clinical practice'}`;
    if (doctorSpecialization) doctorSpecialization.innerHTML = `<i class="bi bi-heart-pulse"></i> ${doctor.specialization || 'Focused on smile design'}`;

    const servicesList = document.getElementById('servicesList');
    if (servicesList) {
      servicesList.innerHTML = (content.services || []).map((service) => `
        <div class="col-md-6 col-lg-4">
          <article class="service-card h-100">
            <div class="icon-wrap"><i class="bi ${escapeHtml(service.icon || 'bi-stars')}"></i></div>
            <h3>${escapeHtml(service.title || 'Service')}</h3>
            <p>${escapeHtml(service.description || '')}</p>
            <a href="${escapeHtml(service.link || '#contact')}">${escapeHtml(service.linkText || 'Learn More')}</a>
          </article>
        </div>
      `).join('');
    }

    const statsList = document.getElementById('statsList');
    if (statsList) {
      statsList.innerHTML = (content.stats || []).map((stat) => `
        <div class="col-6 col-lg-3">
          <div class="stat-item">
            <span class="stat-number" data-target="${stat.value || 0}" data-suffix="${stat.suffix || ''}">0</span>
            <span class="stat-label">${stat.label || ''}</span>
          </div>
        </div>
      `).join('');
    }

    const galleryGrid = document.getElementById('galleryGrid');
    if (galleryGrid) {
      galleryGrid.innerHTML = (gallery || []).map((item) => {
        const beforeSrc = item.beforeImage || item.image || item.fallbackImage || 'assets/images/gallery/fallback-case.svg';
        const afterSrc = item.afterImage || item.image || item.fallbackImage || 'assets/images/gallery/fallback-case.svg';
        return `
          <div class="col-md-6 col-lg-4">
            <div class="compare-card" data-position="58" data-image="${escapeHtml(beforeSrc)}" data-before-image="${escapeHtml(beforeSrc)}" data-after-image="${escapeHtml(afterSrc)}" aria-label="Before and after treatment comparison">
              <div class="compare-layer compare-before">
                <img src="${escapeHtml(beforeSrc)}" alt="${escapeHtml(item.alt || 'Dental treatment result before')}" onerror="this.onerror=null;this.src='${escapeHtml(item.fallbackImage || 'assets/images/gallery/fallback-case.svg')}';" />
              </div>
              <div class="compare-layer compare-after" style="width: 58%;">
                <img src="${escapeHtml(afterSrc)}" alt="${escapeHtml(item.alt || 'Dental treatment result after')}" onerror="this.onerror=null;this.src='${escapeHtml(item.fallbackImage || 'assets/images/gallery/fallback-case.svg')}';" />
              </div>
              <div class="compare-divider" style="left: 58%;"></div>
              <div class="compare-handle" style="left: 58%;"></div>
              <div class="gallery-overlay">
                <span class="before-tag">${escapeHtml(item.beforeLabel || 'Before')}</span>
                <span class="after-tag">${escapeHtml(item.afterLabel || 'After')}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    const testimonialsGrid = document.getElementById('testimonialsGrid');
    if (testimonialsGrid) {
      testimonialsGrid.innerHTML = (testimonials || []).map((testimonial) => {
        const stars = Array.from({ length: 5 }, () => `<i class="bi bi-star-fill"></i>`).join('');
        return `
          <div class="col-md-6 col-xl-4">
            <article class="testimonial-card">
              <div class="rating">${stars}</div>
              <p>“${escapeHtml(testimonial.quote || '')}”</p>
              <div class="patient-meta">
                <strong>${escapeHtml(testimonial.name || 'Patient')}</strong>
                <span>${escapeHtml(testimonial.treatment || '')}</span>
              </div>
            </article>
          </div>
        `;
      }).join('');
    }

    const pricingGrid = document.getElementById('pricingGrid');
    if (pricingGrid) {
      pricingGrid.innerHTML = (pricing || []).map((plan) => {
        const priceValue = plan.price || 0;
        const priceText = `${escapeHtml(plan.currency || 'PKR')} ${Number(priceValue).toLocaleString('en-PK')}`;
        const featureList = (plan.features || []).map((feature) => `<li>${escapeHtml(feature)}</li>`).join('');
        const featuredClass = plan.featured ? 'featured' : '';
        const buttonClass = plan.featured ? 'btn btn-primary w-100' : 'btn btn-outline-primary w-100';
        const badge = plan.featured && plan.badge ? `<span class="popular-badge">${escapeHtml(plan.badge)}</span>` : '';

        return `
          <div class="col-md-6 col-lg-4">
            <div class="pricing-card h-100 ${featuredClass}">
              ${badge}
              <div class="plan-header">
                <h3>${escapeHtml(plan.name || 'Plan')}</h3>
                <div class="price">${priceText}<span>${escapeHtml(plan.period || '/visit')}</span></div>
              </div>
              <ul>${featureList}</ul>
              <button type="button" class="${buttonClass}" data-bs-toggle="modal" data-bs-target="#appointmentModal">${escapeHtml(plan.buttonLabel || 'Choose Plan')}</button>
            </div>
          </div>
        `;
      }).join('');
    }

    const faqAccordion = document.getElementById('faqAccordion');
    if (faqAccordion) {
      faqAccordion.innerHTML = (faq || []).map((item, index) => {
        const isOpen = item.open ? 'show' : '';
        const isCollapsed = item.open ? '' : 'collapsed';
        const expanded = item.open ? 'true' : 'false';
        const targetId = `faq-${index + 1}`;
        return `
          <div class="accordion-item">
            <h3 class="accordion-header">
              <button class="accordion-button ${isCollapsed}" type="button" data-bs-toggle="collapse" data-bs-target="#${targetId}" aria-expanded="${expanded}" aria-controls="${targetId}">
                ${escapeHtml(item.question || 'Question')}
              </button>
            </h3>
            <div id="${targetId}" class="accordion-collapse collapse ${isOpen}" data-bs-parent="#faqAccordion">
              <div class="accordion-body">${escapeHtml(item.answer || '')}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    const contactClinicName = document.getElementById('contactClinicName');
    const contactAddress = document.getElementById('contactAddress');
    const contactCity = document.getElementById('contactCity');
    const contactPhone = document.getElementById('contactPhone');
    const contactEmail = document.getElementById('contactEmail');
    const hoursWeekdays = document.getElementById('hoursWeekdays');
    const hoursSaturday = document.getElementById('hoursSaturday');
    const mapFrame = document.getElementById('mapFrame');
    const footerCopyright = document.getElementById('footerCopyright');
    const footerNav = document.getElementById('footerNav');
    const socialLinks = document.getElementById('socialLinks');

    if (contactClinicName) contactClinicName.textContent = clinic.name || 'Imtiaz Dental Care Clinic';

    const setIconText = (element, iconClass, text) => {
      if (!element) return;
      element.innerHTML = '';
      const icon = document.createElement('i');
      icon.className = iconClass;
      const payload = document.createElement('span');
      payload.textContent = text;
      element.appendChild(icon);
      element.appendChild(document.createTextNode(' '));
      element.appendChild(payload);
    };

    if (contactAddress) setIconText(contactAddress, 'bi bi-geo-alt-fill', clinic.address || '245 Harbor Avenue, Suite 210, Seattle, WA 98101');
    if (contactCity) setIconText(contactCity, 'bi bi-geo-alt-fill', clinic.city || 'Seattle');
    if (contactPhone) setIconText(contactPhone, 'bi bi-telephone-fill', clinic.phone || '(206) 555-0148');
    if (contactEmail) setIconText(contactEmail, 'bi bi-envelope-fill', clinic.email || 'hello@whitepearldental.com');
    if (hoursWeekdays) hoursWeekdays.textContent = clinic.hours?.weekdays || 'Mon–Fri: 8:00 AM – 6:00 PM';
    if (hoursSaturday) hoursSaturday.textContent = clinic.hours?.saturday || 'Saturday: 9:00 AM – 2:00 PM';
    if (mapFrame) mapFrame.src = clinic.mapEmbedUrl || 'https://www.google.com/maps?q=Seattle%20WA&z=12&output=embed';
    if (footerCopyright) footerCopyright.textContent = clinic.copyright || '© 2026 White Pearl Dental Clinic. All rights reserved.';
    if (footerNav) {
      footerNav.innerHTML = [
        ['Home', '#home'],
        ['Services', '#services'],
        ['About', '#about'],
        ['Pricing', '#pricing'],
      ].map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join('');
    }
    if (socialLinks) {
      socialLinks.innerHTML = '';
      (clinic.socialLinks || []).forEach((link) => {
        const anchor = document.createElement('a');
        anchor.href = link.url || '#';
        anchor.target = '_blank';
        anchor.rel = 'noreferrer noopener';
        anchor.setAttribute('aria-label', link.label || 'Social media');
        const icon = document.createElement('i');
        icon.className = `bi ${link.icon || 'bi-link-45deg'}`;
        anchor.appendChild(icon);
        socialLinks.appendChild(anchor);
      });
    }
  };

  renderClinicInfo();

  const heroVisual = document.querySelector('.hero-visual');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroVisual && !reducedMotion && !window.matchMedia('(pointer: coarse)').matches) {
    const handlePointerMove = (event) => {
      const rect = heroVisual.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 18;
      const rotateX = -y * 18;
      heroVisual.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    };

    heroVisual.addEventListener('pointermove', handlePointerMove);
    heroVisual.addEventListener('pointerleave', () => {
      heroVisual.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  }

  document.querySelectorAll('.compare-card').forEach((card) => {
    if (reducedMotion) return;
    const beforeAfter = card.querySelector('.compare-after');
    const divider = card.querySelector('.compare-divider');
    const handle = card.querySelector('.compare-handle');
    if (!beforeAfter || !divider || !handle) return;

    const updatePosition = (clientX) => {
      const rect = card.getBoundingClientRect();
      const normalized = Math.min(Math.max((clientX - rect.left) / rect.width, 0.08), 0.92);
      const position = normalized * 100;
      beforeAfter.style.width = `${position}%`;
      divider.style.left = `${position}%`;
      handle.style.left = `${position}%`;
      card.dataset.position = String(position);
    };

    card.addEventListener('pointerdown', (event) => {
      const move = (moveEvent) => updatePosition(moveEvent.clientX);
      const stop = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', stop);
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', stop);
      updatePosition(event.clientX);
    });
  });

  const navLinks = document.querySelectorAll('.nav-link');
  const navCollapse = document.getElementById('mainNav');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
        bsCollapse.hide();
      }
    });
  });

  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.dataset.target || 0);
        const suffix = element.dataset.suffix || '';
        const duration = 1300;
        const start = performance.now();

        const animate = (timestamp) => {
          const progress = Math.min((timestamp - start) / duration, 1);
          const currentValue = Math.ceil(target * progress);
          element.textContent = `${currentValue}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
        observer.unobserve(element);
      });
    },
    {
      threshold: 0.45,
    }
  );

  statNumbers.forEach((item) => statObserver.observe(item));

  const form = document.getElementById('appointmentForm');
  const formSuccess = document.getElementById('formSuccess');
  const modalElement = document.getElementById('appointmentModal');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const fields = {
        patientName: document.getElementById('patientName'),
        patientPhone: document.getElementById('patientPhone'),
        patientEmail: document.getElementById('patientEmail'),
        preferredDate: document.getElementById('preferredDate'),
        preferredTime: document.getElementById('preferredTime'),
        serviceType: document.getElementById('serviceType'),
      };

      let isValid = true;

      Object.entries(fields).forEach(([key, field]) => {
        const value = field.value.trim();
        field.classList.remove('is-invalid');
        const existingFeedback = field.parentElement.querySelector('.invalid-feedback');
        if (existingFeedback) existingFeedback.remove();

        if (!value) {
          field.classList.add('is-invalid');
          const feedback = document.createElement('div');
          feedback.className = 'invalid-feedback';
          feedback.textContent = 'This field is required.';
          field.parentElement.appendChild(feedback);
          isValid = false;
          return;
        }

        if (key === 'patientPhone') {
          const phonePattern = /^[0-9()+\-\s]{7,20}$/;
          if (!phonePattern.test(value)) {
            field.classList.add('is-invalid');
            const feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            feedback.textContent = 'Please enter a valid phone number.';
            field.parentElement.appendChild(feedback);
            isValid = false;
          }
        }

        if (key === 'preferredDate') {
          const selectedDate = new Date(value + 'T00:00:00');
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (selectedDate < today) {
            field.classList.add('is-invalid');
            const feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            feedback.textContent = 'Please select a future date.';
            field.parentElement.appendChild(feedback);
            isValid = false;
          }
        }

        if (key === 'patientEmail') {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) {
            field.classList.add('is-invalid');
            const feedback = document.createElement('div');
            feedback.className = 'invalid-feedback';
            feedback.textContent = 'Please enter a valid email address.';
            field.parentElement.appendChild(feedback);
            isValid = false;
          }
        }
      });

      if (!isValid) {
        if (formSuccess) {
          formSuccess.classList.remove('visible');
        }
        return;
      }

      if (formSuccess) {
        formSuccess.classList.add('visible');
      }

      form.reset();

      setTimeout(() => {
        if (modalElement) {
          const modal = bootstrap.Modal.getInstance(modalElement);
          if (modal) {
            modal.hide();
          }
        }
        if (formSuccess) {
          formSuccess.classList.remove('visible');
        }
      }, 1800);
    });
  }
});
