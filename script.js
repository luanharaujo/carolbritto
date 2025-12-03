document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.querySelector('.gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxContent = document.getElementById('lightbox-content');
    const closeLightbox = document.querySelector('.close-lightbox');

    // Fetch assets
    fetch('assets.json')
        .then(response => response.json())
        .then(assets => {
            renderGallery(assets);
        })
        .catch(error => console.error('Error loading assets:', error));

    function renderGallery(assets) {
        assets.forEach((asset, index) => {
            const item = document.createElement('div');
            item.classList.add('gallery-item');

            // Randomly assign sizes for masonry effect
            const isWide = Math.random() > 0.8;
            const isTall = Math.random() > 0.8;
            if (isWide) item.classList.add('wide');
            if (isTall) item.classList.add('tall');

            if (asset.type === 'image') {
                const img = document.createElement('img');
                img.src = asset.src;
                img.alt = asset.name;
                img.loading = 'lazy';
                item.appendChild(img);
            } else if (asset.type === 'video') {
                const video = document.createElement('video');
                // Hack to force loading first frame on some mobile browsers
                video.src = asset.src + '#t=0.001';
                video.muted = true;
                video.loop = true;
                video.playsInline = true;
                video.preload = 'metadata';

                // Play on hover
                item.addEventListener('mouseenter', () => video.play());
                item.addEventListener('mouseleave', () => {
                    video.pause();
                    video.currentTime = 0.001; // Reset to start frame
                });

                const playIcon = document.createElement('div');
                playIcon.classList.add('play-icon');
                playIcon.innerHTML = '▶';

                item.appendChild(video);
                item.appendChild(playIcon);
            }

            item.addEventListener('click', () => openLightbox(asset));
            galleryGrid.appendChild(item);
        });
    }

    function openLightbox(asset) {
        lightboxContent.innerHTML = ''; // Clear previous content

        if (asset.type === 'image') {
            const img = document.createElement('img');
            img.src = asset.src;
            img.classList.add('lightbox-content');
            lightboxContent.appendChild(img);
        } else if (asset.type === 'video') {
            const video = document.createElement('video');
            video.src = asset.src;
            video.controls = true;
            video.autoplay = true;
            video.classList.add('lightbox-content');
            lightboxContent.appendChild(video);
        }

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightboxFunc() {
        lightbox.classList.remove('active');
        lightboxContent.innerHTML = '';
        document.body.style.overflow = '';
    }

    closeLightbox.addEventListener('click', closeLightboxFunc);

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightboxFunc();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightboxFunc();
        }
    });
});
