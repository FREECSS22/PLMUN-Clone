(function () {
    var USERS_KEY = 'plmun_users_v1';
    var SESSION_KEY = 'plmun_session_v1';

    var DEMO_USERS = [
        { fullname: 'Guest Demo', email: 'guest@plmun.demo', password: 'Guest123!', role: 'guest' },
        { fullname: 'Student Demo', email: 'student@plmun.demo', password: 'Student123!', role: 'student' }
    ];

    function rootPrefix() {
        var p = window.location.pathname.toLowerCase();
        if (p.indexOf('/student/department/') !== -1) return '../../';
        if (p.indexOf('/student/') !== -1 || p.indexOf('/guest/') !== -1) return '../';
        return './';
    }

    function routeForRole(role) {
        var root = rootPrefix();
        return role === 'student' ? root + 'student/home.html' : root + 'guest/home.html';
    }

    function indexRoute() {
        return rootPrefix() + 'index.html';
    }

    function loadUsers() {
        var raw = localStorage.getItem(USERS_KEY);
        var users;

        try {
            users = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(users)) users = [];
        } catch (e) {
            users = [];
        }

        DEMO_USERS.forEach(function (demo) {
            var exists = users.some(function (u) { return (u.email || '').toLowerCase() === demo.email; });
            if (!exists) users.push(demo);
        });

        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        return users;
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function getSession() {
        var raw = localStorage.getItem(SESSION_KEY);
        if (!raw) return null;
        try {
            return JSON.parse(raw);
        } catch (e) {
            return null;
        }
    }

    function setSession(user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({
            fullname: user.fullname || '',
            email: user.email,
            role: user.role,
            loginAt: new Date().toISOString()
        }));
    }

    function clearSession() {
        localStorage.removeItem(SESSION_KEY);
    }

    function notify(type, title, text) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({ icon: type, title: title, text: text, confirmButtonText: 'OK' });
            return;
        }
        alert(title + '\n' + text);
    }

    function bindLogout() {
        var links = document.querySelectorAll('[data-action="logout"], .logout-link');
        links.forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                clearSession();
                window.location.href = indexRoute();
            });
        });
    }

    function enforceRoleIfNeeded() {
        var body = document.body;
        if (!body) return;

        var required = body.getAttribute('data-requires-role');
        if (!required) return;

        var session = getSession();
        if (!session || session.role !== required) {
            window.location.href = indexRoute();
        }
    }

    function setupIndexRedirect() {
        var loginForm = document.getElementById('login-form');
        var registerForm = document.getElementById('register-form');
        if (!loginForm && !registerForm) return;

        var session = getSession();
        if (session && session.role) {
            window.location.href = routeForRole(session.role);
        }
    }

    function setupLogin() {
        var loginForm = document.getElementById('login-form');
        if (!loginForm) return;

        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var users = loadUsers();
            var emailInput = document.getElementById('login-email');
            var passInput = document.getElementById('login-password');

            var email = (emailInput.value || '').trim().toLowerCase();
            var password = passInput.value || '';
            var user = users.find(function (u) {
                return (u.email || '').toLowerCase() === email && u.password === password;
            });

            if (!user) {
                notify('error', 'Login failed', 'Invalid email or password.');
                return;
            }

            setSession(user);
            notify('success', 'Login successful', 'Redirecting to your homepage...');
            setTimeout(function () {
                window.location.href = routeForRole(user.role);
            }, 350);
        });
    }

    function setupRegister() {
        var registerForm = document.getElementById('register-form');
        if (!registerForm) return;

        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var users = loadUsers();

            var fullname = (document.getElementById('register-fullname').value || '').trim();
            var email = (document.getElementById('register-email').value || '').trim().toLowerCase();
            var cpnum = (document.getElementById('register-phone').value || '').trim();
            var password = document.getElementById('register-password').value || '';
            var role = document.getElementById('register-role').value || 'guest';

            if (!fullname || !email || !password) {
                notify('warning', 'Incomplete form', 'Please complete all required fields.');
                return;
            }

            var exists = users.some(function (u) { return (u.email || '').toLowerCase() === email; });
            if (exists) {
                notify('error', 'Email already used', 'Please use a different email address.');
                return;
            }

            var newUser = {
                fullname: fullname,
                email: email,
                cpnum: cpnum,
                password: password,
                role: role
            };

            users.push(newUser);
            saveUsers(users);
            setSession(newUser);

            notify('success', 'Account created', 'Redirecting to your homepage...');
            setTimeout(function () {
                window.location.href = routeForRole(role);
            }, 350);
        });
    }

    function exposeForDebug() {
        window.plmunAuth = {
            getSession: getSession,
            clearSession: clearSession,
            loadUsers: loadUsers
        };
    }

    loadUsers();
    enforceRoleIfNeeded();
    setupIndexRedirect();
    setupLogin();
    setupRegister();
    bindLogout();
    exposeForDebug();
}());
