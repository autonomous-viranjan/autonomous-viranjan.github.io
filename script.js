const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('.tab-panel');
const themeButton = document.getElementById('themeButton');

function activateTab(tabName) {
    tabButtons.forEach(button => {
        const isActive = button.getAttribute('data-tab') === tabName;
        button.classList.toggle('active', isActive);
    });

    tabPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === tabName);
    });
}

function switchTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeButton.textContent = isDark ? 'Light Theme' : 'Dark Theme';
}

function updateThemeButton() {
    const isDark = document.body.classList.contains('dark-theme');
    themeButton.textContent = isDark ? 'Light Theme' : 'Dark Theme';
}

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        activateTab(button.getAttribute('data-tab'));
    });
});

if (themeButton) {
    themeButton.addEventListener('click', switchTheme);
    updateThemeButton();
}

activateTab('about');
