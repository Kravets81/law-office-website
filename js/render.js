// Content Renderer

class ContentRenderer {
    constructor() {
        this.data = data; // From data.js
    }

    renderServices() {
        const servicesGrid = document.getElementById('servicesGrid');
        if (!servicesGrid) return;

        const servicesHTML = this.data.services.map((service, index) => `
            <div class="service-card animate-on-scroll fade-in-up" style="animation-delay: ${index * 0.1}s">
                <div class="service-icon">
                    ${service.icon}
                </div>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-description">${service.description}</p>
            </div>
        `).join('');

        servicesGrid.innerHTML = servicesHTML;
    }

    renderCases() {
        const casesGrid = document.getElementById('casesGrid');
        if (!casesGrid) return;

        const casesHTML = this.data.cases.map((caseItem, index) => `
            <div class="case-card animate-on-scroll fade-in-up" style="animation-delay: ${index * 0.1}s">
                <div class="case-category">${caseItem.category}</div>
                <h3 class="case-title">${caseItem.title}</h3>
                <p class="case-description">${caseItem.description}</p>
                <div class="case-result">
                    <div class="case-result-label">Результат</div>
                    <div class="case-result-text">${caseItem.result}</div>
                </div>
            </div>
        `).join('');

        casesGrid.innerHTML = casesHTML;
    }

    renderProcessSteps() {
        const processTimeline = document.getElementById('processTimeline');
        if (!processTimeline) return;

        const stepsHTML = this.data.processSteps.map((step, index) => `
            <div class="process-step animate-on-scroll fade-in-left" style="animation-delay: ${index * 0.1}s">
                <div class="process-number">${step.number}</div>
                <h3 class="process-title">${step.title}</h3>
                <p class="process-description">${step.description}</p>
            </div>
        `).join('');

        processTimeline.innerHTML = stepsHTML;
    }

    renderContactItems() {
        const contactItems = document.getElementById('contactItems');
        if (!contactItems) return;

        const itemsHTML = this.data.contactInfo.map((item, index) => `
            <div class="contact-item">
                <div class="contact-icon">
                    ${item.icon}
                </div>
                <div>
                    <div class="contact-label">${item.label}</div>
                    <div class="contact-value">${item.value}</div>
                </div>
            </div>
        `).join('');

        contactItems.innerHTML = itemsHTML;
    }

    renderAll() {
        this.renderServices();
        this.renderCases();
        this.renderProcessSteps();
        this.renderContactItems();
    }
}

// Initialize renderer
const contentRenderer = new ContentRenderer();

// Render content when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => contentRenderer.renderAll());
} else {
    contentRenderer.renderAll();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ContentRenderer };
}
