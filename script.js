const overlay = document.getElementById('overlay');

function openPalette() {
    overlay.classList.add('active');
    overlay.querySelector('input').focus();
}

function closePalette(e) {
    overlay.classList.remove('active');
}

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openPalette();
    }

    if (e.key === 'Escape') {
        overlay.classList.remove('active');
    }
});