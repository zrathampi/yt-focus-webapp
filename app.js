const iframe = document.getElementById('ytFrame');
const pinOverlay = document.getElementById('pinOverlay');
const pinInput = document.getElementById('pinInput');
const pinMessage = document.getElementById('pinMessage');

const EXIT_PIN = "0316";

document.body.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.body.requestFullscreen().catch(err => console.log(err));
    }
});

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'x') {
        showPinOverlay();
    }
});

function showPinOverlay() {
    pinOverlay.style.display = 'flex';
    pinInput.value = '';
    pinInput.focus();
}

function checkPin() {
    if (pinInput.value === EXIT_PIN) {
        pinOverlay.style.display = 'none';
        if (document.fullscreenElement) {
            document.exitFullscreen();
        }
    } else {
        pinMessage.textContent = "Wrong PIN!";
    }
}

iframe.onload = () => {
    try {
        const doc = iframe.contentWindow.document;
        const style = document.createElement('style');
        style.innerHTML = `
            ytd-masthead, 
            ytd-guide-renderer, 
            ytd-mini-guide-renderer, 
            #search, 
            #logo-container {
                display: none !important;
            }
        `;
        doc.head.appendChild(style);
    } catch (e) {
        console.log('Cross-origin restriction: some UI elements may remain.');
    }
};
