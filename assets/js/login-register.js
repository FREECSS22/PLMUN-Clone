const tabButtons = document.querySelectorAll(".auth-tab");
const panels = document.querySelectorAll(".auth-panel");
const passwordToggles = document.querySelectorAll(".password-toggle");

function activateTab(targetPanelId) {
    panels.forEach((panel) => {
        const isActive = panel.id === targetPanelId;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
    });

    tabButtons.forEach((button) => {
        const isActive = button.dataset.target === targetPanelId;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", String(isActive));
    });
}

tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activateTab(button.dataset.target);
    });
});

passwordToggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
        const targetId = toggle.dataset.target;
        const input = document.getElementById(targetId);

        if (!input) {
            return;
        }

        const isHidden = input.type === "password";
        const icon = toggle.querySelector("i");
        input.type = isHidden ? "text" : "password";
        toggle.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");

        if (icon) {
            icon.classList.toggle("fa-eye", !isHidden);
            icon.classList.toggle("fa-eye-slash", isHidden);
        }
    });
});

function showPrototypeDisclaimer() {
    const title = "Prototype Disclaimer";
    const html = `
        <p style="margin:0 0 10px;">This page is for UI testing only.</p>
        <p style="margin:0;"><strong>Guest:</strong> guest@plmun.demo / Guest123!</p>
        <p style="margin:6px 0 0;"><strong>Student:</strong> student@plmun.demo / Student123!</p>
    `;

    if (typeof Swal !== "undefined") {
        Swal.fire({
            title,
            html,
            icon: "info",
            confirmButtonText: "Continue"
        });
        return;
    }

    alert("Prototype Disclaimer\nGuest: guest@plmun.demo / Guest123!\nStudent: student@plmun.demo / Student123!");
}

showPrototypeDisclaimer();
