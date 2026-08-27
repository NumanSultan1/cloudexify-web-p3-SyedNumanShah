(function () {
  const MAX_FAQ_ITEMS = 8;
  const MIN_FAQ_ITEMS = 6;
  const IMAGE_MAX_SIZE = 2 * 1024 * 1024;
  const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function showNotice(message, type = 'success') {
    const target = document.getElementById('editorNotice');
    if (!target) return;

    target.textContent = message;
    target.className = `editor-notice ${type}`;
    target.hidden = false;

    clearTimeout(window.editorNoticeTimer);
    window.editorNoticeTimer = setTimeout(() => {
      target.hidden = true;
    }, 3000);
  }

  function getContent() {
    return window.loadContent ? window.loadContent() : (window.clinicContent || {});
  }

  function setValue(id, value) {
    const element = document.getElementById(id);
    if (element) {
      element.value = value ?? '';
    }
  }

  function readFormValue(id) {
    const element = document.getElementById(id);
    return element ? element.value.trim() : '';
  }

  function validateImageFile(file) {
    if (!file) {
      throw new Error('Please choose an image file.');
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      throw new Error('Only JPG, JPEG, PNG, and WEBP files are allowed.');
    }

    if (file.size > IMAGE_MAX_SIZE) {
      throw new Error('Image is too large. Please upload a file smaller than 2MB.');
    }
  }

  async function compressImage(file) {
    validateImageFile(file);

    const sourceUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error('Unable to read the selected image.'));
      reader.readAsDataURL(file);
    });

    const image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('The selected file is not a valid image.'));
      img.src = sourceUrl;
    });

    const maxDimension = 1600;
    const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));

    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    const quality = file.type === 'image/png' ? 0.9 : 0.8;
    const mimeType = file.type === 'image/png' ? 'image/png' : file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';

    return canvas.toDataURL(mimeType, quality);
  }

  function normalizeMapUrl(rawValue) {
    const value = (rawValue || '').trim();
    if (!value) return '';

    try {
      const parsed = new URL(value);
      const hostname = parsed.hostname.toLowerCase();
      const isGoogleMaps = hostname === 'maps.google.com' || hostname === 'www.google.com' || hostname.endsWith('.google.com');

      if (!isGoogleMaps) {
        return value;
      }

      if (parsed.protocol !== 'https:') {
        throw new Error('Google Maps URLs must use HTTPS.');
      }

      const query = parsed.searchParams.get('q') || parsed.searchParams.get('query') || parsed.searchParams.get('place');
      if (query) {
        return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
      }

      return value;
    } catch (error) {
      return value;
    }
  }

  function renderGeneral(content) {
    setValue('clinicName', content.clinic?.name || 'White Pearl');
    setValue('clinicTagline', content.clinic?.tagline || 'Dental Clinic');
    setValue('clinicDescription', content.clinic?.description || '');
    setValue('clinicPhone', content.clinic?.phone || '(206) 555-0148');
    setValue('clinicEmail', content.clinic?.email || 'hello@whitepearldental.com');
  }

  function renderHero(content) {
    setValue('heroTitle', content.hero?.title || 'Smile. Reimagined.');
    setValue('heroDescription', content.hero?.description || '');
    setValue('ctaPrimary', content.hero?.primaryButton || 'Book Appointment');
    setValue('ctaSecondary', content.hero?.secondaryButton || 'Explore Care');

    const imagePreview = document.getElementById('heroPreview');
    const heroImage = content.hero?.image || 'assets/images/hero.jpg';
    if (imagePreview) {
      imagePreview.src = heroImage;
      imagePreview.alt = 'Hero preview';
    }
  }

  function renderDoctor(content) {
    setValue('doctorName', content.doctor?.name || 'Dr. Amelia Hart');
    setValue('doctorSpecialty', content.doctor?.credentials || 'DDS, MSD · Cosmetic & Restorative Dentistry');
    setValue('doctorBiography', content.doctor?.description || '');
    setValue('doctorQualifications', content.doctor?.qualifications || 'DDS, MSD');
    setValue('doctorExperience', content.doctor?.experience || '12 years in clinical practice');
    setValue('doctorCertifications', content.doctor?.certifications || 'Advanced restorative and cosmetic treatment planning');
    setValue('doctorAwards', content.doctor?.awards || 'Excellence in patient-centered care');

    const preview = document.getElementById('doctorPreview');
    const doctorImage = content.doctor?.image || 'assets/images/doctor.jpg';
    if (preview) {
      preview.src = doctorImage;
      preview.alt = 'Doctor preview';
    }
  }

  function renderServices(content) {
    const container = document.getElementById('servicesEditorList');
    if (!container) return;

    const services = content.services || [];
    container.innerHTML = services.map((service, index) => `
      <div class="editor-card" data-service-card>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Title</label>
            <input class="form-control" data-service-field="title" data-index="${index}" value="${escapeHtml(service.title || '')}" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Icon</label>
            <input class="form-control" data-service-field="icon" data-index="${index}" value="${escapeHtml(service.icon || '')}" />
          </div>
          <div class="col-12">
            <label class="form-label">Description</label>
            <textarea class="form-control" data-service-field="description" data-index="${index}" rows="3">${escapeHtml(service.description || '')}</textarea>
          </div>
          <div class="col-12">
            <label class="form-label">Learn More Text</label>
            <input class="form-control" data-service-field="linkText" data-index="${index}" value="${escapeHtml(service.linkText || 'Learn More')}" />
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderGallery(content) {
    const galleryList = document.getElementById('galleryList');
    if (!galleryList) return;

    const gallery = content.gallery || [];
    galleryList.innerHTML = gallery.map((item, index) => `
      <div class="editor-image-card">
        <div class="editor-image-preview-wrap">
          <img src="${escapeHtml(item.image || 'assets/images/gallery/fallback-case.svg')}" alt="${escapeHtml(item.alt || 'Gallery preview')}" />
        </div>
        <div class="mb-2">
          <label class="form-label">Title</label>
          <input class="form-control" data-gallery-field="title" data-index="${index}" value="${escapeHtml(item.title || item.alt || '')}" />
        </div>
        <div class="mb-2">
          <label class="form-label">Before Label</label>
          <input class="form-control" data-gallery-field="beforeLabel" data-index="${index}" value="${escapeHtml(item.beforeLabel || 'Before')}" />
        </div>
        <div class="mb-2">
          <label class="form-label">After Label</label>
          <input class="form-control" data-gallery-field="afterLabel" data-index="${index}" value="${escapeHtml(item.afterLabel || 'After')}" />
        </div>
        <div class="editor-image-actions">
          <button type="button" class="btn btn-sm btn-outline-primary" data-action="replace-gallery" data-index="${index}">Replace</button>
          <button type="button" class="btn btn-sm btn-outline-danger" data-action="remove-gallery" data-index="${index}">Remove</button>
        </div>
      </div>
    `).join('');
  }

  function renderTestimonials(content) {
    const container = document.getElementById('testimonialsEditorList');
    if (!container) return;

    const testimonials = content.testimonials || [];
    container.innerHTML = testimonials.map((testimonial, index) => `
      <div class="editor-card" data-testimonial-card>
        <div class="row g-3">
          <div class="col-md-4">
            <label class="form-label">Patient Name</label>
            <input class="form-control" data-testimonial-field="name" data-index="${index}" value="${escapeHtml(testimonial.name || '')}" />
          </div>
          <div class="col-md-4">
            <label class="form-label">Treatment</label>
            <input class="form-control" data-testimonial-field="treatment" data-index="${index}" value="${escapeHtml(testimonial.treatment || '')}" />
          </div>
          <div class="col-md-4">
            <label class="form-label">Rating</label>
            <input class="form-control" type="number" min="1" max="5" data-testimonial-field="rating" data-index="${index}" value="${escapeHtml(testimonial.rating || 5)}" />
          </div>
          <div class="col-12">
            <label class="form-label">Testimonial</label>
            <textarea class="form-control" data-testimonial-field="quote" data-index="${index}" rows="3">${escapeHtml(testimonial.quote || '')}</textarea>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderPricing(content) {
    const container = document.getElementById('pricingEditorList');
    if (!container) return;

    const pricing = content.pricing || [];
    container.innerHTML = pricing.map((plan, index) => `
      <div class="editor-card" data-pricing-card>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label">Plan Name</label>
            <input class="form-control" data-pricing-field="name" data-index="${index}" value="${escapeHtml(plan.name || '')}" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Price</label>
            <input class="form-control" type="number" min="0" data-pricing-field="price" data-index="${index}" value="${escapeHtml(plan.price || 0)}" />
          </div>
          <div class="col-md-6">
            <label class="form-label">CTA</label>
            <input class="form-control" data-pricing-field="buttonLabel" data-index="${index}" value="${escapeHtml(plan.buttonLabel || '')}" />
          </div>
          <div class="col-md-6">
            <label class="form-label">Recommended</label>
            <select class="form-select" data-pricing-field="featured" data-index="${index}">
              <option value="false" ${plan.featured ? '' : 'selected'}>No</option>
              <option value="true" ${plan.featured ? 'selected' : ''}>Yes</option>
            </select>
          </div>
          <div class="col-12">
            <label class="form-label">Features</label>
            <textarea class="form-control" data-pricing-field="features" data-index="${index}" rows="3">${escapeHtml((plan.features || []).join('\n'))}</textarea>
          </div>
        </div>
      </div>
    `).join('');
  }

  function renderFaq(content) {
    const container = document.getElementById('faqEditorList');
    if (!container) return;

    const faq = content.faq || [];
    container.innerHTML = faq.map((item, index) => `
      <div class="editor-card" data-faq-card data-index="${index}">
        <div class="row g-3">
          <div class="col-12">
            <label class="form-label">Question</label>
            <input class="form-control" data-faq-field="question" data-index="${index}" value="${escapeHtml(item.question || '')}" />
          </div>
          <div class="col-12">
            <label class="form-label">Answer</label>
            <textarea class="form-control" data-faq-field="answer" data-index="${index}" rows="3">${escapeHtml(item.answer || '')}</textarea>
          </div>
        </div>
        <div class="editor-card-actions mt-3">
          <button type="button" class="btn btn-sm btn-outline-danger" data-action="remove-faq" data-index="${index}">Delete</button>
        </div>
      </div>
    `).join('');
  }

  function renderContact(content) {
    setValue('clinicAddress', content.clinic?.address || '245 Harbor Avenue, Suite 210, Seattle, WA 98101');
    setValue('clinicCity', content.clinic?.city || 'Seattle');
    setValue('clinicPhoneContact', content.clinic?.phone || '(206) 555-0148');
    setValue('clinicEmailContact', content.clinic?.email || 'hello@whitepearldental.com');
    setValue('clinicHours', content.clinic?.hours?.weekdays || 'Mon–Fri: 8:00 AM – 6:00 PM');
    setValue('mapsEmbedUrl', content.clinic?.mapEmbedUrl || 'https://www.google.com/maps?q=Seattle%20WA&z=12&output=embed');
  }

  function renderSocial(content) {
    const socialLinks = content.clinic?.socialLinks || [];
    const map = Object.fromEntries(socialLinks.map((link) => [String(link.label || '').toLowerCase(), link.url || '']));

    setValue('facebookUrl', map.facebook || 'https://www.facebook.com');
    setValue('instagramUrl', map.instagram || 'https://www.instagram.com');
    setValue('whatsappUrl', map.whatsapp || 'https://wa.me/12065550148');
    setValue('linkedinUrl', map.linkedin || 'https://www.linkedin.com');
  }

  function renderAll() {
    const content = getContent();
    renderGeneral(content);
    renderHero(content);
    renderDoctor(content);
    renderServices(content);
    renderGallery(content);
    renderTestimonials(content);
    renderPricing(content);
    renderFaq(content);
    renderContact(content);
    renderSocial(content);
  }

  function collectServices() {
    const cards = document.querySelectorAll('[data-service-card]');
    return Array.from(cards).map((card) => {
      const title = card.querySelector('[data-service-field="title"]').value.trim() || 'Service';
      const description = card.querySelector('[data-service-field="description"]').value.trim() || '';
      const icon = card.querySelector('[data-service-field="icon"]').value.trim() || 'bi-stars';
      const linkText = card.querySelector('[data-service-field="linkText"]').value.trim() || 'Learn More';
      return { title, description, icon, linkText, link: '#contact' };
    });
  }

  function collectGallery() {
    const items = [];
    const cards = document.querySelectorAll('#galleryList .editor-image-card');
    cards.forEach((card, index) => {
      const title = card.querySelector('[data-gallery-field="title"]').value.trim();
      const beforeLabel = card.querySelector('[data-gallery-field="beforeLabel"]').value.trim() || 'Before';
      const afterLabel = card.querySelector('[data-gallery-field="afterLabel"]').value.trim() || 'After';

      const beforeImage = card.dataset.beforeImage || card.dataset.image || 'assets/images/gallery/fallback-case.svg';
      const afterImage = card.dataset.afterImage || beforeImage;
      items.push({
        beforeImage,
        afterImage,
        image: beforeImage,
        title,
        alt: title || `Dental transformation ${index + 1}`,
        beforeLabel,
        afterLabel,
      });
    });
    return items;
  }

  function collectTestimonials() {
    const cards = document.querySelectorAll('[data-testimonial-card]');
    return Array.from(cards).map((card) => {
      const name = card.querySelector('[data-testimonial-field="name"]').value.trim() || 'Patient';
      const treatment = card.querySelector('[data-testimonial-field="treatment"]').value.trim() || 'Treatment';
      const rating = Number(card.querySelector('[data-testimonial-field="rating"]').value || 5);
      const quote = card.querySelector('[data-testimonial-field="quote"]').value.trim() || '';
      return { name, treatment, rating: Math.min(5, Math.max(1, rating)), quote };
    });
  }

  function collectPricing() {
    const cards = document.querySelectorAll('[data-pricing-card]');
    return Array.from(cards).map((card) => {
      const name = card.querySelector('[data-pricing-field="name"]').value.trim() || 'Plan';
      const price = Number(card.querySelector('[data-pricing-field="price"]').value || 0);
      const featureField = card.querySelector('[data-pricing-field="features"]').value;
      const buttonLabel = card.querySelector('[data-pricing-field="buttonLabel"]').value.trim() || 'Choose Plan';
      const featuredValue = card.querySelector('[data-pricing-field="featured"]').value === 'true';
      const features = featureField.split(/\n|,/) .map((item) => item.trim()).filter(Boolean);

      return {
        name,
        price,
        currency: 'PKR',
        period: '/visit',
        features,
        featured: featuredValue,
        badge: featuredValue ? 'Most Popular' : '',
        buttonLabel,
      };
    });
  }

  function collectFaq() {
    const faq = Array.from(document.querySelectorAll('[data-faq-card]')).map((card) => {
      const question = card.querySelector('[data-faq-field="question"]').value.trim();
      const answer = card.querySelector('[data-faq-field="answer"]').value.trim();
      return { question, answer, open: false };
    }).filter((item) => item.question || item.answer);

    return faq;
  }

  function getSocialLinkMap() {
    const socialLinks = [];
    const items = [
      { key: 'facebook', label: 'Facebook', value: readFormValue('facebookUrl') },
      { key: 'instagram', label: 'Instagram', value: readFormValue('instagramUrl') },
      { key: 'whatsapp', label: 'WhatsApp', value: readFormValue('whatsappUrl') },
      { key: 'linkedin', label: 'LinkedIn', value: readFormValue('linkedinUrl') },
    ];

    items.forEach((entry) => {
      if (entry.value && /^https?:\/\//i.test(entry.value)) {
        socialLinks.push({ label: entry.label, url: entry.value, icon: entry.key === 'facebook' ? 'bi-facebook' : entry.key === 'instagram' ? 'bi-instagram' : entry.key === 'whatsapp' ? 'bi-whatsapp' : 'bi-linkedin' });
      }
    });

    return socialLinks;
  }

  function collectEditorData() {
    const current = getContent();
    const clinicName = readFormValue('clinicName') || 'White Pearl';
    const clinicTagline = readFormValue('clinicTagline') || 'Dental Clinic';
    const mapUrl = normalizeMapUrl(readFormValue('mapsEmbedUrl'));

    const next = {
      ...current,
      clinic: {
        ...(current.clinic || {}),
        name: clinicName,
        tagline: clinicTagline,
        description: readFormValue('clinicDescription') || current.clinic?.description || '',
        phone: readFormValue('clinicPhone') || '(206) 555-0148',
        email: readFormValue('clinicEmail') || 'hello@whitepearldental.com',
        address: readFormValue('clinicAddress') || '245 Harbor Avenue, Suite 210, Seattle, WA 98101',
        city: readFormValue('clinicCity') || 'Seattle',
        hours: {
          ...(current.clinic?.hours || {}),
          weekdays: readFormValue('clinicHours') || 'Mon–Fri: 8:00 AM – 6:00 PM',
          saturday: current.clinic?.hours?.saturday || 'Saturday: 9:00 AM – 2:00 PM',
        },
        mapEmbedUrl: mapUrl,
        socialLinks: getSocialLinkMap(),
      },
      hero: {
        ...(current.hero || {}),
        title: readFormValue('heroTitle') || 'Smile. Reimagined.',
        description: readFormValue('heroDescription') || '',
        primaryButton: readFormValue('ctaPrimary') || 'Book Appointment',
        secondaryButton: readFormValue('ctaSecondary') || 'Explore Care',
        image: current.hero?.image || 'assets/images/hero.jpg',
      },
      doctor: {
        ...(current.doctor || {}),
        name: readFormValue('doctorName') || 'Dr. Amelia Hart',
        credentials: readFormValue('doctorSpecialty') || 'DDS, MSD · Cosmetic & Restorative Dentistry',
        description: readFormValue('doctorBiography') || '',
        qualifications: readFormValue('doctorQualifications') || 'DDS, MSD',
        experience: readFormValue('doctorExperience') || '12 years in clinical practice',
        certifications: readFormValue('doctorCertifications') || 'Advanced restorative and cosmetic treatment planning',
        awards: readFormValue('doctorAwards') || 'Excellence in patient-centered care',
        image: current.doctor?.image || 'assets/images/doctor.jpg',
      },
      services: collectServices(),
      gallery: collectGallery(),
      testimonials: collectTestimonials(),
      pricing: collectPricing(),
      faq: collectFaq(),
    };

    return next;
  }

  function validateContent(content) {
    const errors = [];

    if (!content.clinic?.name) {
      errors.push('Clinic name is required.');
    }

    if (!content.hero?.title) {
      errors.push('Hero headline is required.');
    }

    if (content.faq.length < MIN_FAQ_ITEMS || content.faq.length > MAX_FAQ_ITEMS) {
      errors.push(`FAQ count must stay between ${MIN_FAQ_ITEMS} and ${MAX_FAQ_ITEMS}.`);
    }

    if (content.faq.some((item) => !item.question || !item.answer)) {
      errors.push('FAQ items cannot be empty.');
    }

    if (content.pricing.some((plan) => !plan.name || Number(plan.price) <= 0)) {
      errors.push('Each pricing plan needs a valid name and price.');
    }

    if (content.clinic?.mapEmbedUrl && !/^https:\/\//i.test(content.clinic.mapEmbedUrl)) {
      errors.push('Google Maps URL must start with https://');
    }

    if (content.clinic?.socialLinks && content.clinic.socialLinks.some((link) => link.url && !/^https?:\/\//i.test(link.url))) {
      errors.push('Social links must begin with http:// or https://');
    }

    return errors;
  }

  function saveContentFromEditor() {
    const next = collectEditorData();
    const errors = validateContent(next);

    if (errors.length > 0) {
      showNotice(errors.join(' '), 'error');
      return;
    }

    window.saveContent(next);
    showNotice('Changes saved successfully.');
  }

  function resetAllChanges() {
    if (!window.confirm('Are you sure you want to restore the original clinic content?')) {
      return;
    }

    window.resetContent();
    localStorage.removeItem('whitePearlClinicOverrides');
    window.location.reload();
  }

  async function handleFileUpload(event, targetKey, previewId) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    try {
      const compressed = await compressImage(file);
      const content = getContent();
      if (targetKey === 'hero.image') {
        content.hero = { ...(content.hero || {}), image: compressed };
      } else if (targetKey === 'doctor.image') {
        content.doctor = { ...(content.doctor || {}), image: compressed };
      } else if (targetKey === 'gallery') {
        const index = Number(event.target.dataset.index || 0);
        const gallery = content.gallery || [];
        gallery[index] = { ...(gallery[index] || {}), image: compressed };
        content.gallery = gallery;
      }

      window.saveContent(content);
      renderAll();
      showNotice('Image updated successfully.');
    } catch (error) {
      showNotice(error.message || 'Image upload failed.', 'error');
    }

    event.target.value = '';
  }

  function bindEventHandlers() {
    document.getElementById('saveChanges').addEventListener('click', saveContentFromEditor);
    document.getElementById('resetDefaults').addEventListener('click', resetAllChanges);
    document.getElementById('previewWebsite').addEventListener('click', () => window.open('index.html', '_blank'));
    document.getElementById('viewPublicWebsite').addEventListener('click', () => window.open('index.html', '_blank'));

    document.getElementById('heroRemoveCustomImage').addEventListener('click', () => {
      const content = getContent();
      content.hero = { ...(content.hero || {}), image: 'assets/images/hero.jpg' };
      window.saveContent(content);
      renderAll();
      showNotice('Default hero image restored.');
    });

    document.getElementById('doctorResetPhoto').addEventListener('click', () => {
      const content = getContent();
      content.doctor = { ...(content.doctor || {}), image: 'assets/images/doctor.jpg' };
      window.saveContent(content);
      renderAll();
      showNotice('Doctor image reset to default.');
    });

    document.getElementById('addFaqButton').addEventListener('click', () => {
      const content = getContent();
      const faq = content.faq || [];
      if (faq.length >= MAX_FAQ_ITEMS) {
        showNotice(`You can keep up to ${MAX_FAQ_ITEMS} FAQs.`, 'error');
        return;
      }
      faq.push({ question: '', answer: '', open: false });
      content.faq = faq;
      window.saveContent(content);
      renderFaq(content);
      showNotice('New FAQ item added.');
    });

    document.getElementById('heroUpload').addEventListener('change', (event) => handleFileUpload(event, 'hero.image', 'heroPreview'));
    document.getElementById('doctorUpload').addEventListener('change', (event) => handleFileUpload(event, 'doctor.image', 'doctorPreview'));

    document.addEventListener('click', (event) => {
      const action = event.target.dataset.action;
      if (action === 'remove-gallery') {
        const index = Number(event.target.dataset.index || 0);
        const content = getContent();
        const gallery = (content.gallery || []).filter((_, itemIndex) => itemIndex !== index);
        content.gallery = gallery;
        window.saveContent(content);
        renderGallery(content);
        showNotice('Gallery item removed.');
      }

      if (action === 'add-gallery-item') {
        const content = getContent();
        const gallery = content.gallery || [];
        gallery.push({
          image: 'assets/images/gallery/fallback-case.svg',
          title: `Case ${gallery.length + 1}`,
          alt: `Dental treatment ${gallery.length + 1}`,
          beforeLabel: 'Before',
          afterLabel: 'After',
        });
        content.gallery = gallery;
        window.saveContent(content);
        renderGallery(content);
      }

      if (action === 'remove-faq') {
        const index = Number(event.target.dataset.index || 0);
        const content = getContent();
        const faq = (content.faq || []).filter((_, itemIndex) => itemIndex !== index);
        if (faq.length < MIN_FAQ_ITEMS) {
          showNotice(`The project requires at least ${MIN_FAQ_ITEMS} FAQs.`, 'error');
          return;
        }
        content.faq = faq;
        window.saveContent(content);
        renderFaq(content);
        showNotice('FAQ item deleted.');
      }

      if (action === 'replace-gallery') {
        const index = Number(event.target.dataset.index || 0);
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/jpeg,image/png,image/webp';
        input.dataset.index = String(index);
        input.addEventListener('change', async (fileEvent) => {
          const file = fileEvent.target.files && fileEvent.target.files[0];
          if (!file) return;
          try {
            const compressed = await compressImage(file);
            const content = getContent();
            const gallery = content.gallery || [];
            gallery[index] = { ...(gallery[index] || {}), image: compressed };
            content.gallery = gallery;
            window.saveContent(content);
            renderGallery(content);
            showNotice('Gallery image replaced.');
          } catch (error) {
            showNotice(error.message || 'Gallery image update failed.', 'error');
          }
        });
        input.click();
      }
    });

    document.getElementById('addGalleryButton').addEventListener('click', () => {
      const content = getContent();
      const gallery = content.gallery || [];
      gallery.push({
        image: 'assets/images/gallery/fallback-case.svg',
        title: `New Case ${gallery.length + 1}`,
        alt: `New case ${gallery.length + 1}`,
        beforeLabel: 'Before',
        afterLabel: 'After',
      });
      content.gallery = gallery;
      window.saveContent(content);
      renderGallery(content);
    });
  }

  function init() {
    renderAll();
    bindEventHandlers();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
