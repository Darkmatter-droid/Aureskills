// Dropdown functionality
window.addEventListener('DOMContentLoaded', function() {
    // Dropdown menu
    document.querySelector('.dropbtn')?.addEventListener('click', function() {
        document.querySelector('.dropdown-content').classList.toggle('show');
    });
    
    window.onclick = function(event) {
        if (!event.target.matches('.dropbtn')) {
            var dropdowns = document.getElementsByClassName('dropdown-content');
            for (var i = 0; i < dropdowns.length; i++) {
                var openDropdown = dropdowns[i];
                if (openDropdown.classList.contains('show')) {
                    openDropdown.classList.remove('show');
                }
            }
        }
    }

    // Initialize video players
    const videoPlayers = document.querySelectorAll('.short-video-player');
    
    videoPlayers.forEach(player => {
        const container = player.closest('.video-player');
        const overlay = container.querySelector('.video-overlay');
        const playPauseBtn = container.querySelector('.play-pause-btn');
        const muteBtn = container.querySelector('.mute-btn');
        const progressBar = container.querySelector('.progress');
        
        // Ensure mobile-friendly attributes are present
        try {
            player.setAttribute('playsinline', '');
            player.setAttribute('webkit-playsinline', '');
            // Keep muted on init so many mobile browsers will autoplay
            player.muted = true;
        } catch (err) {
            // ignore attribute errors
        }

        // Play/Pause functionality (handles click + touch)
        function togglePlayPause(e) {
            e && e.stopPropagation();
            if (player.paused) {
                player.play();
                playPauseBtn.textContent = '⏸️';
            } else {
                player.pause();
                playPauseBtn.textContent = '▶️';
            }
        }

        playPauseBtn.addEventListener('click', togglePlayPause);
        // support touch on mobile
        player.addEventListener('touchstart', (ev) => {
            // single tap play/pause
            togglePlayPause(ev);
        });
        
        // Mute functionality
        muteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            player.muted = !player.muted;
            muteBtn.textContent = player.muted ? '🔇' : '🔊';
        });
        
        // Update progress bar
        player.addEventListener('timeupdate', () => {
            const progress = (player.currentTime / player.duration) * 100;
            progressBar.style.width = `${progress}%`;
        });
        
        // Click on video to play/pause
        player.addEventListener('click', (e) => {
            e.stopPropagation();
            if (player.paused) {
                player.play();
                playPauseBtn.textContent = '⏸️';
            } else {
                player.pause();
                playPauseBtn.textContent = '▶️';
            }
        });
        
        // Reset controls when video ends
        player.addEventListener('ended', () => {
            playPauseBtn.textContent = '▶️';
            player.currentTime = 0;
            progressBar.style.width = '0%';
            if (player.closest('.short-video').classList.contains('vertical')) {
                player.play(); // Auto replay vertical videos
            }
        });
        
        // Initialize video state
        player.muted = true; // Start muted
        muteBtn.textContent = '🔇';
        
        // Autoplay when in view (lower threshold on small screens)
        const mobile = window.innerWidth <= 600;
        const threshold = mobile ? 0.45 : 0.6;
        const rootMargin = mobile ? '0px 0px -10% 0px' : '0px';

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // only autoplay if muted (most mobile browsers require muted autoplay)
                    if (player.muted) {
                        player.play().catch(()=>{});
                    }
                    playPauseBtn.textContent = '⏸️';
                } else {
                    player.pause();
                    playPauseBtn.textContent = '▶️';
                }
            });
        }, { threshold: threshold, rootMargin: rootMargin });
        
        observer.observe(container);
        
        // Show/hide controls on hover
        let timeoutId;
        container.addEventListener('mousemove', () => {
            overlay.style.opacity = '1';
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                if (!player.paused) {
                    overlay.style.opacity = '0';
                }
            }, 2000);
        });
        
        container.addEventListener('mouseleave', () => {
            if (!player.paused) {
                overlay.style.opacity = '0';
            }
        });
        
        // Click outside to pause
        document.addEventListener('click', (e) => {
            if (!container.contains(e.target)) {
                player.pause();
                playPauseBtn.textContent = '▶️';
            }
        });
    });
    
    // Handle share buttons
    const shareButtons = document.querySelectorAll('.share-options button');
    shareButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const text = 'Check out this awesome video on Aureskill!';
            const url = window.location.href;
            
            switch (button.textContent.toLowerCase()) {
                case 'whatsapp':
                    window.open(`whatsapp://send?text=${encodeURIComponent(text + ' ' + url)}`);
                    break;
                case 'twitter':
                    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
                    break;
                case 'copy link':
                    navigator.clipboard.writeText(url).then(() => {
                        const originalText = button.textContent;
                        button.textContent = 'Copied!';
                        setTimeout(() => {
                            button.textContent = originalText;
                        }, 2000);
                    });
                    break;
            }
        });
    });
    
    // Handle like/dislike buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            if (button.classList.contains('like-btn')) {
                const count = button.querySelector('p');
                const currentCount = parseInt(count.textContent.replace(/[^\d]/g, ''));
                count.textContent = button.classList.contains('active') 
                    ? `${currentCount - 1}K`
                    : `${currentCount + 1}K`;
                button.classList.toggle('active');
            }
        });
    });
});
