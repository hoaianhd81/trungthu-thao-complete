document.addEventListener('DOMContentLoaded', () => {
    const greetingEl = document.getElementById('greeting');
    const fireworksEl = document.getElementById('fireworks');
    const bgMusic = document.getElementById('bgMusic');
    const playBtn = document.getElementById('playMusic');
    const bgVideo = document.getElementById('bgVideo');

    function playMedia() {
        bgVideo.play().catch(e => console.log('Video play blocked:', e));
        bgMusic.play().catch(e => console.log('Music play blocked:', e));
        playBtn.style.display = 'none';
        // Hiện lời chúc + pháo hoa sau 2s
        setTimeout(() => {
            greetingEl.classList.add('show');
            createFireworks();
        }, 2000);
    }

    document.addEventListener('click', playMedia, { once: true });
    document.addEventListener('touchstart', playMedia, { once: true });
    playBtn.addEventListener('click', playMedia);

    function createFireworks() {
        for (let i = 0; i < 30; i++) {  // Ít pháo hoa hơn cho nhẹ
            setTimeout(() => {
                const firework = document.createElement('div');
                firework.classList.add('firework');
                firework.style.left = Math.random() * 100 + 'vw';
                firework.style.top = Math.random() * 100 + 'vh';
                const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#ffd700'];
                firework.style.background = colors[Math.floor(Math.random() * colors.length)];
                fireworksEl.appendChild(firework);
                setTimeout(() => firework.remove(), 1000);
            }, i * 100);
        }
    }
});