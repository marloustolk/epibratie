export function initApp(): void {
    const button = document.getElementById('open-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');
    const aboutLink = document.getElementById('about-link');
    const modal = document.getElementById('modal');
    const closeModal = document.getElementById('close-modal');

    if (button && sideMenu) {
        button.addEventListener('click', () => {
            sideMenu.style.width = '250px';
        });
    }
    if (closeMenu && sideMenu) {
        closeMenu.addEventListener('click', (event) => {
            event.preventDefault();
            sideMenu.style.width = '0px';
        });
    }
    if (aboutLink && modal) {
        aboutLink.addEventListener('click', (event) => {
            event.preventDefault();
            modal.style.display = 'block';
        });
    }
    if (closeModal && modal) {
        closeModal.addEventListener('click', (event) => {
            event.preventDefault();
            modal.style.display = 'none';
        });
    }
}
