(function () {
    function q(sel, root) {
        return (root || document).querySelector(sel);
    }

    function qa(sel, root) {
        return Array.from((root || document).querySelectorAll(sel));
    }

    function textOf(sel, fallback) {
        var el = q(sel);
        if (!el) return fallback;
        var txt = (el.textContent || '').trim();
        return txt || fallback;
    }

    function makeBreadcrumb() {
        if (q('.dept-breadcrumb')) return;
        var header = q('header');
        if (!header) return;

        var pageName = textOf('.bg h2', textOf('.bg h1', 'Department'));
        var nav = document.createElement('nav');
        nav.className = 'dept-breadcrumb';
        nav.setAttribute('aria-label', 'Breadcrumb');
        nav.innerHTML = '' +
            '<a href="../home.html">Home</a>' +
            '<span aria-hidden="true">/</span>' +
            '<a href="../home.html#courses">Courses</a>' +
            '<span aria-hidden="true">/</span>' +
            '<span aria-current="page">' + pageName + '</span>';
        header.insertAdjacentElement('afterend', nav);
    }

    function ensureContactId() {
        var contact = q('.contactus');
        if (contact && !contact.id) {
            contact.id = 'contact';
        }
    }

    function makeSectionNav() {
        if (q('.section-nav')) return;
        var breadcrumb = q('.dept-breadcrumb');
        if (!breadcrumb) return;

        var links = [];
        [['#home', 'Overview'], ['#info', 'Information'], ['#offer', 'Programs'], ['#contact', 'Contact']].forEach(function (entry) {
            if (q(entry[0])) {
                links.push('<a href="' + entry[0] + '">' + entry[1] + '</a>');
            }
        });

        if (!links.length) return;

        var nav = document.createElement('nav');
        nav.className = 'section-nav';
        nav.setAttribute('aria-label', 'Department sections');
        nav.innerHTML = links.join('');
        breadcrumb.insertAdjacentElement('afterend', nav);
    }

    function makeGlanceCards() {
        if (q('.dept-glance')) return;
        var hero = q('.one');
        if (!hero) return;

        var programCount = qa('.course > div').length;
        var deanName = textOf('.dean h2', 'Dean Name To Be Announced');
        var contactEmail = textOf('.contactus a[href^="mailto:"]', 'plmuncomm@plmun.edu.ph');
        var deptName = textOf('.bg h1', document.title || 'Department');

        var wrap = document.createElement('section');
        wrap.className = 'dept-glance';
        wrap.innerHTML = '' +
            '<article class="glance-card">' +
            '  <h3>Department</h3>' +
            '  <p>' + deptName + '</p>' +
            '</article>' +
            '<article class="glance-card">' +
            '  <h3>Programs</h3>' +
            '  <p>' + (programCount > 0 ? programCount : 'Soon') + '</p>' +
            '</article>' +
            '<article class="glance-card">' +
            '  <h3>Dean</h3>' +
            '  <p>' + deanName + '</p>' +
            '</article>' +
            '<article class="glance-card">' +
            '  <h3>Contact</h3>' +
            '  <p>' + contactEmail + '</p>' +
            '</article>';

        hero.insertAdjacentElement('afterend', wrap);
    }

    function makeVisionMissionAccordion() {
        qa('.vision-mission').forEach(function (container) {
            if (q('details.vm-item', container)) return;

            var children = qa(':scope > *', container);
            var groups = [];
            var current = null;

            children.forEach(function (el) {
                if (el.tagName === 'H3') {
                    current = { title: (el.textContent || '').trim(), nodes: [] };
                    groups.push(current);
                    return;
                }
                if (el.tagName === 'BR') {
                    return;
                }
                if (current) {
                    current.nodes.push(el.cloneNode(true));
                }
            });

            if (!groups.length) return;

            container.innerHTML = '';
            groups.forEach(function (group, idx) {
                var details = document.createElement('details');
                details.className = 'vm-item';
                if (idx === 0) {
                    details.open = true;
                }

                var summary = document.createElement('summary');
                summary.textContent = group.title || ('Section ' + (idx + 1));
                details.appendChild(summary);

                var body = document.createElement('div');
                body.className = 'vm-body';
                group.nodes.forEach(function (node) {
                    body.appendChild(node);
                });
                details.appendChild(body);
                container.appendChild(details);
            });
        });
    }

    function makeCmFutureState() {
        var hasPrograms = q('.course');
        var isCm = /\bCM\b/i.test(textOf('.bg h2', '')) || /Medicine/i.test(textOf('.bg h1', ''));
        if (hasPrograms || !isCm) return;

        var footer = q('footer');
        if (!footer) return;

        var section = document.createElement('section');
        section.className = 'bgone';
        section.innerHTML = '' +
            '<div id="offer"><h2 class="title">Planned Programs</h2></div>' +
            '<div class="course future-grid">' +
            '  <article class="future-card"><h3>Doctor of Medicine</h3><p>Program details and admission guidelines will be announced soon.</p></article>' +
            '  <article class="future-card"><h3>Pre-Medicine Track</h3><p>Preparatory pathways and curriculum information are under development.</p></article>' +
            '  <article class="future-card"><h3>Clinical Partnerships</h3><p>Hospital and training affiliations will be published upon finalization.</p></article>' +
            '</div>';

        footer.insertAdjacentElement('beforebegin', section);
    }

    function makeBackToTop() {
        if (q('.back-top')) return;

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'back-top';
        btn.setAttribute('aria-label', 'Back to top');
        btn.textContent = 'Top';
        document.body.appendChild(btn);

        btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        function onScroll() {
            if (window.scrollY > 500) {
                btn.classList.add('is-visible');
            } else {
                btn.classList.remove('is-visible');
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    function setupRevealAnimation() {
        var targets = qa('.dvm > div, .course > div, .dept-glance .glance-card, .dean');
        if (!targets.length) return;

        targets.forEach(function (el) {
            el.classList.add('reveal-item');
        });

        if (!('IntersectionObserver' in window)) {
            targets.forEach(function (el) { el.classList.add('in-view'); });
            return;
        }

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        targets.forEach(function (el) {
            io.observe(el);
        });
    }

    function cleanMinorMarkup() {
        qa('.objective br, .contactus br').forEach(function (br) {
            br.remove();
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        ensureContactId();
        makeBreadcrumb();
        makeSectionNav();
        makeCmFutureState();
        makeGlanceCards();
        makeVisionMissionAccordion();
        cleanMinorMarkup();
        makeBackToTop();
        setupRevealAnimation();
    });
}());
