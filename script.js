document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const pages = document.querySelectorAll('.page');

    // Show home page by default
    document.getElementById('home').style.display = 'block';
    document.querySelector('.nav-links a[href="#home"]').classList.add('active');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);

            pages.forEach(page => {
                if (page.id === targetId) {
                    page.style.display = 'block';
                } else {
                    page.style.display = 'none';
                }
            });

            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
            });

            this.classList.add('active');
        });
    });
});
