/**
 * QUBITHRS TECHNOLOGY SOLUTIONS Platform - Project Detail Modal System
 */

(function () {
  let opener;
  let modalBackdrop = null;
  let modalContainer = null;

  function initModal() {
    modalBackdrop = document.getElementById('project-modal');
    modalContainer = document.getElementById('modal-content-container');
    
    if (!modalBackdrop) return;

    // Close on backdrop click
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeModal();
      }
    });

    // Close on ESC key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('active')) {
        closeModal();
      }
    });

    // Close button click listener
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHref(url) {
    const raw = String(url || '').trim();
    if (/^(https?:\/\/|#|\/)/i.test(raw)) return esc(raw);
    return '#';
  }

  function openProjectModal(projectId) {
    const project = window.PORTFOLIO_DATA.projects.find(p => p.id === projectId);
    if (!project || !modalContainer) return;

    const metricsHtml = project.metrics.map(m => `
      <div class="project-metric-item">
        <div class="project-metric-val">${esc(m.value)}</div>
        <div class="project-metric-lbl">${esc(m.label)}</div>
      </div>
    `).join('');

    const techHtml = project.techStack.map(t => `
      <span class="tech-pill">${esc(t)}</span>
    `).join('');

    const featuresHtml = project.caseStudy.keyFeatures.map(f => `
      <li style="display:flex; align-items:flex-start; gap:10px; margin-bottom:10px; font-size:0.95rem; color:var(--text-secondary);">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2" style="flex-shrink:0; margin-top:3px;"><polyline points="20 6 9 17 4 12"/></svg>
        <span>${esc(f)}</span>
      </li>
    `).join('');

    modalContainer.innerHTML = `
      <div style="margin-bottom: 24px;">
        <span class="badge badge-live" style="margin-bottom: 12px;">${esc(project.categoryLabel)}</span>
        <h2 style="font-size: clamp(1.8rem, 3vw, 2.4rem); margin-bottom: 8px;">${esc(project.title)}</h2>
        <p style="color: var(--accent-secondary); font-weight: 600; font-size: 0.95rem;">${esc(project.caseStudy.client)}</p>
      </div>

      <div style="border-radius: var(--radius-md); overflow: hidden; margin-bottom: 30px; border: 1px solid var(--border-medium); box-shadow: var(--shadow-md);">
        <img src="${esc(project.thumbnail)}" alt="${esc(project.title)}" style="width: 100%; aspect-ratio: 16/9; object-fit: cover;">
      </div>

      <div class="project-metrics-row" style="margin-bottom: 30px; padding: 18px 24px; background: rgba(16, 26, 48, 0.08); border-color: rgba(16, 26, 48, 0.25);">
        ${metricsHtml}
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-bottom: 32px;">
        <div style="background: rgba(15, 25, 48, 0.02); padding: 24px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: 1.1rem; color: #EF4444; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            The Challenge
          </h4>
          <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">${esc(project.caseStudy.challenge)}</p>
        </div>

        <div style="background: rgba(15, 25, 48, 0.02); padding: 24px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
          <h4 style="font-size: 1.1rem; color: #10B981; margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            The Solution
          </h4>
          <p style="font-size: 0.92rem; color: var(--text-secondary); line-height: 1.6;">${esc(project.caseStudy.solution)}</p>
        </div>
      </div>

      <div style="margin-bottom: 30px;">
        <h3 style="font-size: 1.25rem; margin-bottom: 14px;">Key Deliverables & Innovations</h3>
        <ul style="list-style: none;">
          ${featuresHtml}
        </ul>
      </div>

      <div style="background: rgba(0, 60, 210, 0.08); border: 1px solid rgba(0, 60, 210, 0.25); border-radius: var(--radius-md); padding: 20px; margin-bottom: 30px;">
        <h4 style="font-size: 1.05rem; color: var(--accent-secondary); margin-bottom: 6px;">Project Status &amp; Engineering Scope</h4>
        <p style="font-size: 0.92rem; color: var(--text-primary);">${esc(project.caseStudy.results)}</p>
      </div>

      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; padding-top: 20px; border-top: 1px solid var(--border-subtle);">
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          ${techHtml}
        </div>
        <div style="display: flex; gap: 12px;">
          ${project.liveUrl ? `
            <a href="${safeHref(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              <span>View Repository</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          ` : ''}
          <a href="contact.html" class="btn btn-secondary btn-sm modal-build-similar-btn">
            <span>Build Similar Project</span>
          </a>
        </div>
      </div>
    `;

    const buildSimilarBtn = modalContainer.querySelector('.modal-build-similar-btn');
    if (buildSimilarBtn) {
      buildSimilarBtn.addEventListener('click', closeModal);
    }

    opener = document.activeElement;
    modalBackdrop.classList.add('active');
    document.getElementById('modal-close-btn').focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
      opener?.focus({ preventScroll: true });
    }
  }

  window.openProjectModal = openProjectModal;
  window.closeModal = closeModal;

  document.addEventListener('DOMContentLoaded', initModal);
})();
