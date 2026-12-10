
document.addEventListener("DOMContentLoaded", () => {

    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const authPage = document.getElementById("authPage");

    let currentUser = null;

    // Кіру терезесі
    function showLogin() {
        loginForm.style.display = "block";
        registerForm.style.display = "none";
        loginTab.classList.add("active");
        registerTab.classList.remove("active");
    }

    // Тіркелу терезесі
    function showRegister() {
        loginForm.style.display = "none";
        registerForm.style.display = "block";
        registerTab.classList.add("active");
        loginTab.classList.remove("active");
    }

    loginTab.addEventListener("click", showLogin);
    registerTab.addEventListener("click", showRegister);

    document.getElementById("goRegister").addEventListener("click", e => {
        e.preventDefault();
        showRegister();
    });

    document.getElementById("goLogin").addEventListener("click", e => {
        e.preventDefault();
        showLogin();
    });

    // Профильді жасау
    const profile = document.createElement("div");
    profile.className = "profile-wrapper";

    profile.innerHTML = `
        <button type="button" class="profile-button">
            <span class="profile-icon">👤</span>
            <span>Профиль</span>
            <span>⌄</span>
        </button>

        <div class="profile-menu">
            <div class="profile-heading">Менің профилім</div>
            <div class="profile-info">
                <span>Аты-жөні</span>
                <strong class="profile-name"></strong>
            </div>
            <div class="profile-info">
                <span>Телефон</span>
                <strong class="profile-phone"></strong>
            </div>
            <div class="profile-info">
                <span>Email</span>
                <strong class="profile-email"></strong>
            </div>
            <button type="button" class="logout-button">
                Аккаунттан шығу
            </button>
        </div>
    `;

    // Профильді Байланыс сілтемесінің жанына орналастыру
    const nav = document.querySelector("header nav");
    const contactLink = [...document.querySelectorAll("header nav a")]
        .find(link => link.textContent.trim().toLowerCase().includes("байланыс"));

    if (contactLink) {
        contactLink.insertAdjacentElement("afterend", profile);
    } else if (nav) {
        nav.appendChild(profile);
    }

    const profileButton = profile.querySelector(".profile-button");
    const profileMenu = profile.querySelector(".profile-menu");

    // Профильді ашу және жабу
    profileButton.addEventListener("click", () => {
        profileMenu.classList.toggle("show");
    });

    document.addEventListener("click", e => {
        if (!profile.contains(e.target)) {
            profileMenu.classList.remove("show");
        }
    });

    // Профиль мәліметтерін көрсету
    function updateProfile(user) {
        currentUser = user;

        profile.querySelector(".profile-name").textContent = user.name;
        profile.querySelector(".profile-phone").textContent = user.phone;
        profile.querySelector(".profile-email").textContent = user.email;
    }

    // Сайтты ашу
    function showHomeAfterLogin(user) {
        updateProfile(user);

        authPage.style.display = "none";

        document.querySelectorAll(".site-content").forEach(element => {
            element.classList.add("unlocked");
        });

        window.scrollTo(0, 0);
    }

    // Аккаунттан шығу
    function logout() {
        currentUser = null;

        profileMenu.classList.remove("show");

        authPage.style.display = "flex";

        document.querySelectorAll(".site-content").forEach(element => {
            element.classList.remove("unlocked");
        });

        showLogin();
        window.scrollTo(0, 0);
    }

    profile.querySelector(".logout-button").addEventListener("click", logout);

    // Тіркелу
    registerForm.addEventListener("submit", e => {
        e.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const phone = document.getElementById("regPhone").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const password2 = document.getElementById("regPassword2").value;
        const error = document.getElementById("registerError");

        error.textContent = "";

        if (!name || !phone || !email || !password || !password2) {
            error.textContent = "Барлық мәліметті толтырыңыз!";
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            error.textContent = "Email дұрыс енгізілмеген!";
            return;
        }

        if (password.length < 8) {
            error.textContent = "Құпиясөз кемінде 8 таңба болуы керек!";
            return;
        }

        if (password !== password2) {
            error.textContent = "Құпиясөздер сәйкес келмейді!";
            return;
        }

        const users = JSON.parse(localStorage.getItem("tutorUsers") || "[]");

        if (users.some(user => user.email === email)) {
            error.textContent = "Бұл Email бұрын тіркелген!";
            return;
        }

        const newUser = { name, phone, email, password };

        users.push(newUser);
        localStorage.setItem("tutorUsers", JSON.stringify(users));

        alert("Тіркелу сәтті аяқталды!");

        registerForm.reset();
        showHomeAfterLogin(newUser);
    });

    // Кіру
    loginForm.addEventListener("submit", e => {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const error = document.getElementById("loginError");

        error.textContent = "";

        if (!email || !password) {
            error.textContent = "Email мен құпиясөзді енгізіңіз!";
            return;
        }

        const users = JSON.parse(localStorage.getItem("tutorUsers") || "[]");
        const user = users.find(user => user.email === email);

        if (!user) {
            error.textContent = "Мұндай Email тіркелмеген!";
            return;
        }

        if (user.password !== password) {
            error.textContent = "Құпиясөз дұрыс емес!";
            return;
        }

        alert("Қош келдіңіз, " + user.name + "!");

        loginForm.reset();
        showHomeAfterLogin(user);
    });

    // Әр ашылған сайын кіру бетін көрсету
    authPage.style.display = "flex";

    document.querySelectorAll(".site-content").forEach(element => {
        element.classList.remove("unlocked");
    });

});
