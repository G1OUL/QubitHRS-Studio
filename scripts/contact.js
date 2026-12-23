/**
 * QUBITHRS TECHNOLOGY SOLUTIONS Platform - Contact & Lead Handling
 */

(function () {
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const serviceSelect = document.getElementById('contact-service-type');
    const phoneInput = document.getElementById('contact-phone');
    const timelineSelect = document.getElementById('contact-timeline');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('contact-submit-btn');
    const fallback = document.getElementById('contact-fallback');

    // Check URL parameters for service or industry prefill on page load
    const urlParams = new URLSearchParams(window.location.search);
    const serviceParam = urlParams.get('service');
    const industryParam = urlParams.get('industry');
    const timeline = urlParams.get('timeline');
    const timelineParam = new Map([
      ['ASAP (1-2 Weeks)', 'Immediate / High Priority'],
      ['Standard (1-2 Months)', '1 - 2 Months'],
      ['Flexible / Let’s Discuss', 'Flexible / Exploring']
    ]).get(timeline) || timeline;
    const scopeParam = urlParams.get('scope');

    if (timelineParam && timelineSelect) {
      for (let i = 0; i < timelineSelect.options.length; i++) {
        if (timelineSelect.options[i].value === timelineParam || timelineSelect.options[i].text.toLowerCase().includes(timelineParam.toLowerCase())) {
          timelineSelect.selectedIndex = i;
          break;
        }
      }
    }

    if (scopeParam && messageInput && !messageInput.value) {
      messageInput.value = `Configured Project Scope:\n${String(scopeParam).slice(0, 800).replace(/ \| /g, '\n')}`;
    }

    if (serviceParam) {
      const serviceMap = {
        'data-analytics': 'Data Analytics & Business Intelligence',
        'ai-automation': 'AI & Intelligent Automation',
        'software-web': 'Software & Custom Web Development',
        'cloud-devops': 'Cloud & DevOps Engineering',
        'cybersecurity-defense': 'Cybersecurity & Digital Defense',
        // Legacy fallbacks
        'saas-cloud': 'Cloud & DevOps Engineering',
        'mobile-apps': 'Software & Custom Web Development',
        'api-integration': 'Software & Custom Web Development'
      };
      const hasOwn = Object.prototype.hasOwnProperty;
      const mappedService = hasOwn.call(serviceMap, serviceParam)
        ? serviceMap[serviceParam]
        : String(serviceParam).slice(0, 80);
      if (serviceSelect) {
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].value === mappedService || serviceSelect.options[i].text.toLowerCase().includes(serviceParam.toLowerCase())) {
            serviceSelect.selectedIndex = i;
            break;
          }
        }
      }
      if (messageInput && !messageInput.value) {
        messageInput.value = `Hi QUBITHRS, we are inquiring about your ${mappedService} engineering services and sprint deliverables.`;
      }
    }

    if (industryParam && messageInput && !serviceParam) {
      const industryNames = {
        fintech: 'FinTech & Banking',
        healthcare: 'Healthcare & MedTech',
        ecommerce: 'E-Commerce & D2C',
        proptech: 'PropTech & Real Estate',
        logistics: 'Logistics & Supply Chain',
        edtech: 'EdTech & Learning'
      };
      const hasOwnInd = Object.prototype.hasOwnProperty;
      const industry = window.PORTFOLIO_DATA?.industries?.find(item => item.id === industryParam);
      const indName = industry?.badge || (hasOwnInd.call(industryNames, industryParam)
        ? industryNames[industryParam]
        : String(industryParam).slice(0, 80));
      if (!messageInput.value) {
        messageInput.value = `Hi QUBITHRS, I’d like to discuss a project in ${indName}.`;
      }
      if (serviceSelect) {
        serviceSelect.value = industryParam === 'saas' ? 'Cloud & DevOps Engineering' : 'Software & Custom Web Development';
      }
    }

    function readFields() {
      return {
        name: nameInput ? nameInput.value.trim() : '',
        email: emailInput ? emailInput.value.trim() : '',
        phone: phoneInput ? phoneInput.value.trim() : '',
        timeline: timelineSelect ? timelineSelect.value : '',
        service: serviceSelect ? serviceSelect.value : '',
        message: messageInput ? messageInput.value.trim() : ''
      };
    }

    fallback?.querySelector('a').addEventListener('click', () => {
      const payload = readFields();
      const subject = encodeURIComponent(`[Project Inquiry] ${payload.service || 'General'} - ${payload.name}`);
      const body = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'N/A'}\nTimeline: ${payload.timeline || 'N/A'}\nService: ${payload.service || 'General'}\n\n${payload.message}`
      );
      fallback.querySelector('a').href = `mailto:qubithrs@gmail.com?subject=${subject}&body=${body}`;
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (submitBtn.disabled) return;
      if (fallback) fallback.hidden = true;

      const payload = readFields();
      if (!payload.name || !payload.email || !payload.message) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(payload.email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending Inquiry...</span>';

      const submitToFormSubmit = async () => {
        const fsRes = await fetch('https://formsubmit.co/ajax/qubithrs@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            _subject: `New QUBITHRS Project Inquiry from ${payload.name}`,
            _template: 'table',
            _captcha: 'false',
            name: payload.name,
            email: payload.email,
            phone: payload.phone || 'Not Provided',
            service: payload.service || 'Not Specified',
            timeline: payload.timeline || 'Not Specified',
            message: payload.message
          })
        });
        const fsData = await fsRes.json().catch(() => ({}));
        if (!fsRes.ok || (fsData.success !== true && fsData.success !== 'true')) {
          throw new Error(fsData.message || 'Email relay submission failed');
        }
        return fsData;
      };

      try {
        const endpoint = window.QUBITHRS_CONTACT_ENDPOINT || '/api/contact';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!window.QUBITHRS_CONTACT_ENDPOINT && (res.status === 404 || res.status === 405)) {
          await submitToFormSubmit();
          showToast('Thank you. Your inquiry has been received. Our solutions team will respond within 24 hours.', 'success');
          form.reset();
          return;
        }
        const result = await res.json().catch(() => ({}));
        if (!res.ok || !result.ok) {
          throw new Error(result.error || 'Unable to send inquiry right now.');
        }
        // Best-effort email notification alongside local API persistence
        if (!window.QUBITHRS_CONTACT_ENDPOINT) {
          submitToFormSubmit().catch(() => {});
        }
        const reference = result.id ? ` (${result.id})` : '';
        showToast(`Inquiry received${reference}. Our solutions team will respond within 24 hours.`, 'success');
        form.reset();
      } catch (err) {
        if (fallback) fallback.hidden = false;
        showToast(err instanceof TypeError ? 'Connection failed. Try again or send by email.' :
          err.message || 'Unable to send inquiry. Please email qubithrs@gmail.com.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }
    });
  }

  let hideToast;
  function showToast(message, type = 'success') {
    clearTimeout(hideToast);
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    const isSuccess = type === 'success';
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: ${isSuccess ? '#002784' : '#7F1D1D'};
      color: #FFFFFF;
      border: 1px solid ${isSuccess ? '#10B981' : '#EF4444'};
      border-radius: 12px;
      padding: 16px 24px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
      font-size: 0.95rem;
      font-weight: 500;
      z-index: 9999;
      max-width: min(400px, calc(100vw - 48px));
      overflow-wrap: anywhere;
      display: flex;
      align-items: center;
      gap: 12px;
      transform: translateY(100px);
      opacity: 0;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    `;

    toast.innerHTML = `
      <span>${isSuccess ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>' : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>'}</span>
      <span class="toast-msg"></span>
    `;
    toast.querySelector('.toast-msg').textContent = message;

    // Trigger animation
    requestAnimationFrame(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    });

    hideToast = setTimeout(() => {
      toast.style.transform = 'translateY(100px)';
      toast.style.opacity = '0';
    }, 4500);
  }

  window.showToast = showToast;
  document.addEventListener('DOMContentLoaded', initContactForm);
})();
