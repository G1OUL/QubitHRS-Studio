/**
 * QUBITHRS TECHNOLOGY SOLUTIONS - Interactive Project & Service Configurator
 */
(function () {
  function initScopeConfigurator() {
    const root = document.getElementById('scope-configurator');
    if (!root) return;

    const selected = {
      services: new Set(['software-web']),
      industry: 'Startups & SaaS',
      deliverables: new Set(['Custom Web App / SaaS', 'API & ERP Integration']),
      timeline: 'Flexible / Let’s Discuss',
    };

    const serviceBtns = root.querySelectorAll('[data-scope-service]');
    const industryBtns = root.querySelectorAll('[data-scope-industry]');
    const deliverableBtns = root.querySelectorAll('[data-scope-deliverable]');
    const timelineBtns = root.querySelectorAll('[data-scope-timeline]');
    const requested = new URLSearchParams(window.location.search).get('service');
    if (Array.from(serviceBtns).some(btn => btn.dataset.scopeService === requested)) {
      selected.services = new Set([requested]);
      if (requested !== 'software-web') selected.deliverables.clear();
    }

    const summaryServices = document.getElementById('summary-services');
    const summaryIndustry = document.getElementById('summary-industry');
    const summaryDeliverables = document.getElementById('summary-deliverables');
    const summaryTimeline = document.getElementById('summary-timeline');
    const continueBtn = document.getElementById('scope-continue-btn');

    function syncUI() {
      serviceBtns.forEach(btn => {
        const val = btn.getAttribute('data-scope-service');
        btn.classList.toggle('active', selected.services.has(val));
        btn.setAttribute('aria-pressed', selected.services.has(val) ? 'true' : 'false');
      });

      industryBtns.forEach(btn => {
        const val = btn.getAttribute('data-scope-industry');
        btn.classList.toggle('active', selected.industry === val);
        btn.setAttribute('aria-pressed', selected.industry === val ? 'true' : 'false');
      });

      deliverableBtns.forEach(btn => {
        const val = btn.getAttribute('data-scope-deliverable');
        btn.classList.toggle('active', selected.deliverables.has(val));
        btn.setAttribute('aria-pressed', selected.deliverables.has(val) ? 'true' : 'false');
      });

      timelineBtns.forEach(btn => {
        const val = btn.getAttribute('data-scope-timeline');
        btn.classList.toggle('active', selected.timeline === val);
        btn.setAttribute('aria-pressed', selected.timeline === val ? 'true' : 'false');
      });

      const serviceLabels = Array.from(serviceBtns)
        .filter(b => selected.services.has(b.getAttribute('data-scope-service')))
        .map(b => b.getAttribute('data-service-label') || b.textContent.trim());

      if (summaryServices) {
        summaryServices.textContent = serviceLabels.length ? serviceLabels.join(', ') : 'Select at least one service';
      }
      if (summaryIndustry) {
        summaryIndustry.textContent = selected.industry;
      }
      if (summaryDeliverables) {
        summaryDeliverables.textContent = selected.deliverables.size
          ? Array.from(selected.deliverables).join(', ')
          : 'No specific deliverables checked';
      }
      if (summaryTimeline) {
        summaryTimeline.textContent = selected.timeline;
      }

      if (continueBtn) {
        const primaryService = Array.from(selected.services)[0] || 'software-web';
        const scopeSummary = [
          `Services: ${serviceLabels.join(', ') || 'Custom Inquiry'}`,
          `Industry: ${selected.industry}`,
          `Deliverables: ${Array.from(selected.deliverables).join(', ') || 'To be scoped'}`,
          `Timeline: ${selected.timeline}`,
        ].join(' | ');

        const params = new URLSearchParams({
          service: primaryService,
          industry: selected.industry,
          timeline: selected.timeline,
          scope: scopeSummary,
        });
        continueBtn.setAttribute('href', `contact.html?${params.toString()}`);
      }
    }

    serviceBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-scope-service');
        if (selected.services.has(val) && selected.services.size > 1) {
          selected.services.delete(val);
        } else {
          selected.services.add(val);
        }
        syncUI();
      });
    });

    industryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        selected.industry = btn.getAttribute('data-scope-industry');
        syncUI();
      });
    });

    deliverableBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute('data-scope-deliverable');
        if (selected.deliverables.has(val)) {
          selected.deliverables.delete(val);
        } else {
          selected.deliverables.add(val);
        }
        syncUI();
      });
    });

    timelineBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        selected.timeline = btn.getAttribute('data-scope-timeline');
        syncUI();
      });
    });

    syncUI();
  }

  document.addEventListener('DOMContentLoaded', initScopeConfigurator);
})();
