document.addEventListener('DOMContentLoaded', function() {
    const faqLinks = document.querySelectorAll('.panel-heading a');
    
    faqLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
            
            faqLinks.forEach(l => l.parentElement.parentElement.classList.remove('active'));
            this.parentElement.parentElement.classList.add('active');
        });
    });
    
    const accordion = document.getElementById('accordion');
    if (accordion) {
        accordion.addEventListener('show.bs.collapse', function(e) {
            const allPanels = accordion.querySelectorAll('.panel-collapse');
            allPanels.forEach(panel => {
                if (panel !== e.target && panel.classList.contains('show')) {
                    bootstrap.Collapse.getInstance(panel).hide();
                }
            });
        });
    }
});