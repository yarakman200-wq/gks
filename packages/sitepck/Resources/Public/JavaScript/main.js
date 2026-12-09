console.log('WE LOVE TYPO3');

// Job Card Toggle
(function () {
    document.addEventListener('click', function (event) {
        const toggle = event.target.closest('.job-toggle');

        if (!toggle) {
            return;
        }

        const jobCard = toggle.closest('.job-card');

        if (jobCard) {
            event.preventDefault();
            const isActive = jobCard.classList.toggle('active');
            toggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
        }
    });
})();

