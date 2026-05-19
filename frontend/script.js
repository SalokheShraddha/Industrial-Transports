/* ---------- LOGIN ---------- */
document.getElementById("loginForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "admin" && pass === "123") {
        window.location.href = "select-location.html";
    } else {
        document.getElementById("error").innerText = "Wrong login";
    }
});

/* ---------- LOCATION ---------- */
function goDashboard() {
    let loc = document.getElementById("location").value;

    if (loc === "") {
        alert("Please select location");
        return;
    }

    localStorage.setItem("location", loc);
    window.location.href = "dashboard.html";
}

/* ---------- DASHBOARD ---------- */
function toggleMenu(id) {
    const menu = document.getElementById(id);
    const arrow = menu.previousElementSibling.querySelector('.arrow');

    if (menu.style.display === "block") {
        menu.style.display = "none";
        arrow.innerHTML = "▶";
    } else {
        menu.style.display = "block";
        arrow.innerHTML = "▼";
    }
}

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("closed");
}

function loadPage(page) {
    document.getElementById("contentFrame").src = page;
}

/* ---------- HEADER LOCATION ---------- */
window.onload = function () {
    let loc = localStorage.getItem("location");
    if (loc && document.getElementById("headerTitle")) {
        document.getElementById("headerTitle").innerText =
            "INDUSTRIAL TRANSPORTS (" + loc + ")";
    }
};


const yearSelect = document.getElementById("academicYear");
    const currentYear = new Date().getFullYear();

    for (let i = 0; i < 5; i++) {
        const start = currentYear + i;
        const end = start + 1;

        const option = document.createElement("option");
        option.value = `${start}-${end}`;
        option.textContent = `${start}-${end}`;
        yearSelect.appendChild(option);
    }


    function toggleMenu(id) {
    const menu = document.getElementById(id);
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}


