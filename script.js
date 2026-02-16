(function () {
    'use strict';

    var menuToggle = document.getElementById('menuToggle');
    var nav = document.querySelector('.nav');
    var navLinks = document.querySelectorAll('.nav-list a');

    // ----- Mobile: menu toggle -----
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function () {
            var isOpen = nav.classList.toggle('open');
            menuToggle.classList.toggle('open', isOpen);
            menuToggle.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        navLinks.forEach(function (a) {
            a.addEventListener('click', function () {
                nav.classList.remove('open');
                menuToggle.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    // ----- Active nav link on scroll -----
    function setActiveLink() {
        var scrollY = window.scrollY;
        var threshold = 150;
        var current = '';

        document.querySelectorAll('section[id]').forEach(function (section) {
            var id = section.getAttribute('id');
            if (!id) return;
            var top = section.offsetTop - threshold;
            var height = section.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                current = id;
            }
        });

        navLinks.forEach(function (a) {
            var href = a.getAttribute('href');
            if (href && href.startsWith('#')) {
                var targetId = href.slice(1);
                if (targetId === current) {
                    a.classList.add('active');
                } else {
                    a.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', setActiveLink, { passive: true });
    setActiveLink();

    // ----- Scroll reveal (Intersection Observer) -----
    var revealEls = document.querySelectorAll('[data-reveal]');
    if (revealEls.length && 'IntersectionObserver' in window) {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                    }
                });
            },
            { rootMargin: '-80px 0px -80px 0px', threshold: 0 }
        );
        revealEls.forEach(function (el) { observer.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('revealed'); });
    }
})();
