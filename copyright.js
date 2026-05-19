export function initCopyRightYear() {
    const years = document.querySelectorAll(".year");

    years.forEach((year) => {
        year.textContent = `© ${new Date().getFullYear()}`;
    });
}