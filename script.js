// Tab switching functionality
function switchTab(tabName) {
    // Hide all tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(tab => tab.classList.remove('active'));

    // Remove active class from all nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));

    // Show the selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked nav link
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Prevent default link behavior
    if (event) {
        event.preventDefault();
    }
}

// Filter sports
function filterSports(sport) {
    const cards = document.querySelectorAll('.sport-card');
    const buttons = document.querySelectorAll('.filter-buttons .filter-btn');

    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Filter cards
    cards.forEach(card => {
        if (sport === 'all' || card.dataset.sport === sport) {
            card.style.display = 'block';
            setTimeout(() => card.style.opacity = '1', 10);
        } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
        }
    });
}

// Filter shorts
function filterShorts(sport) {
    const cards = document.querySelectorAll('.short-card');
    const buttons = document.querySelectorAll('#shorts .filter-btn');

    // Update active button
    buttons.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }

    // Filter cards
    cards.forEach(card => {
        if (sport === 'all' || card.dataset.sport === sport) {
            card.style.display = 'block';
            setTimeout(() => card.style.opacity = '1', 10);
        } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 300);
        }
    });
}

// Music functionality
let currentPlaylist = null;
let isPlaying = false;

function playMusic(playlistName) {
    currentPlaylist = playlistName;
    isPlaying = true;
    const trackInfo = document.getElementById('currentTrack');
    trackInfo.textContent = `Now Playing: ${playlistName} 🎵`;
    
    // Visual feedback
    const cards = document.querySelectorAll('.music-card');
    cards.forEach(card => {
        const btn = card.querySelector('.play-btn');
        if (btn && btn.textContent.includes(playlistName)) {
            btn.style.backgroundColor = '#4caf50';
            btn.textContent = '⏸ Playing';
        } else if (btn) {
            btn.style.backgroundColor = '#ff6b35';
            btn.textContent = '▶ Play';
        }
    });
}

function togglePlay() {
    const playBtn = document.querySelector('.control-btn');
    const trackInfo = document.getElementById('currentTrack');

    if (currentPlaylist) {
        if (isPlaying) {
            playBtn.textContent = '▶ Play';
            trackInfo.textContent = `Paused: ${currentPlaylist}`;
            isPlaying = false;
        } else {
            playBtn.textContent = '⏸ Pause';
            trackInfo.textContent = `Now Playing: ${currentPlaylist} 🎵`;
            isPlaying = true;
        }
    } else {
        trackInfo.textContent = 'Select a playlist to start listening';
    }
}

function setVolume(value) {
    const volumeDisplay = document.getElementById('volumeValue');
    if (volumeDisplay) {
        volumeDisplay.textContent = value + '%';
    }
    console.log(`Volume set to: ${value}%`);
}

function searchMusic() {
    const searchTerm = document.getElementById('musicSearch').value;
    if (searchTerm.trim()) {
        console.log(`Searching for music: ${searchTerm}`);
        alert(`Searching for: "${searchTerm}"\n\n🎵 Demo Mode\nConnect to Spotify, Apple Music, or YouTube Music API for real results!`);
        document.getElementById('musicSearch').value = '';
    } else {
        alert('Please enter a search term');
    }
}

// Video functionality
function searchVideos() {
    const searchTerm = document.getElementById('videoSearch').value;
    if (searchTerm.trim()) {
        console.log(`Searching for videos: ${searchTerm}`);
        alert(`Searching for: "${searchTerm}"\n\n📺 Demo Mode\nConnect to YouTube API for real results!`);
        document.getElementById('videoSearch').value = '';
    } else {
        alert('Please enter a search term');
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Space bar to play/pause (only in music section)
    const musicSection = document.getElementById('music');
    if (e.code === 'Space' && musicSection && musicSection.classList.contains('active')) {
        const activeElement = document.activeElement;
        if (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA') {
            e.preventDefault();
            togglePlay();
        }
    }
});

// Add smooth scroll behavior to shorts
window.addEventListener('DOMContentLoaded', () => {
    const shortsScroll = document.querySelector('.shorts-scroll');
    if (shortsScroll) {
        shortsScroll.addEventListener('wheel', (e) => {
            if (e.deltaY !== 0) {
                e.preventDefault();
                shortsScroll.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    }
});

// Initialize with Sports tab active
window.addEventListener('load', () => {
    const sportsTab = document.getElementById('sports');
    if (sportsTab) {
        sportsTab.classList.add('active');
    }
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('data-tab') === 'sports') {
            link.classList.add('active');
        }
    });
});

// Simulate live score updates (optional - for realism)
function updateScores() {
    const scores = document.querySelectorAll('.live-score');
    scores.forEach(score => {
        // Simulate occasional score updates
        if (Math.random() > 0.98) {
            console.log('🔄 Score updated!');
        }
    });
}

// Update scores every 30 seconds
setInterval(updateScores, 30000);

// Add smooth transitions CSS
const style = document.createElement('style');
style.textContent = `
    .sport-card, .short-card {
        opacity: 1;
        transition: opacity 0.3s ease;
    }
    
    .nav-link {
        cursor: pointer;
    }
`;
document.head.appendChild(style);

// Prevent form submission on search
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.search-input');
    inputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const btn = input.nextElementSibling;
                if (btn && btn.classList.contains('search-btn')) {
                    btn.click();
                }
            }
        });
    });
});
