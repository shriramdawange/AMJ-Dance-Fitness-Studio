/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   AMJ DANCE & FITNESS STUDIO
   Gallery & Lightbox JavaScript
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

document.addEventListener('DOMContentLoaded', () => {
  initGalleryFilters();
  initLightbox();
});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   GALLERY FILTERS
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initGalleryFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length === 0 || galleryItems.length === 0) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.getAttribute('data-filter');

      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Filter gallery items
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   LIGHTBOX
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryItems.length === 0) return;

  let currentIndex = 0;
  let imagesArray = [];

  // Create lightbox HTML
  createLightbox();

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox-close');
  const prevBtn = document.querySelector('.lightbox-prev');
  const nextBtn = document.querySelector('.lightbox-next');

  // Collect all images
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    if (img) {
      imagesArray.push({
        src: img.src,
        alt: img.alt || 'AMJ Dance & Fitness Studio'
      });

      // Add click event
      item.addEventListener('click', () => {
        currentIndex = index;
        openLightbox();
      });
    }
  });

  function openLightbox() {
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    showImage(currentIndex);
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showImage(index) {
    if (imagesArray.length === 0) return;
    
    currentIndex = index;
    
    // Loop around
    if (currentIndex < 0) currentIndex = imagesArray.length - 1;
    if (currentIndex >= imagesArray.length) currentIndex = 0;

    const image = imagesArray[currentIndex];
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt;

    // Update counter
    const counter = document.querySelector('.lightbox-counter');
    if (counter) {
      counter.textContent = `${currentIndex + 1} / ${imagesArray.length}`;
    }
  }

  function showNext() {
    showImage(currentIndex + 1);
  }

  function showPrev() {
    showImage(currentIndex - 1);
  }

  // Event listeners
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (nextBtn) nextBtn.addEventListener('click', showNext);
  if (prevBtn) prevBtn.addEventListener('click', showPrev);

  // Close on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    switch(e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowRight':
        showNext();
        break;
      case 'ArrowLeft':
        showPrev();
        break;
    }
  });
}

function createLightbox() {
  // Check if lightbox already exists
  if (document.getElementById('lightbox')) return;

  const lightboxHTML = `
    <div id="lightbox" class="lightbox">
      <button class="lightbox-close" aria-label="Close lightbox">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
      <button class="lightbox-prev" aria-label="Previous image">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      <button class="lightbox-next" aria-label="Next image">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
      <div class="lightbox-content">
        <img id="lightbox-img" src="" alt="">
        <div class="lightbox-counter"></div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', lightboxHTML);

  // Add lightbox styles
  const lightboxStyles = `
    <style>
      .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
      }

      .lightbox.active {
        opacity: 1;
        visibility: visible;
      }

      .lightbox-content {
        max-width: 90%;
        max-height: 90vh;
        position: relative;
      }

      .lightbox-content img {
        max-width: 100%;
        max-height: 90vh;
        object-fit: contain;
        display: block;
      }

      .lightbox-close,
      .lightbox-prev,
      .lightbox-next {
        position: absolute;
        background: rgba(255, 255, 255, 0.1);
        border: none;
        color: white;
        width: 50px;
        height: 50px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 10001;
      }

      .lightbox-close:hover,
      .lightbox-prev:hover,
      .lightbox-next:hover {
        background: var(--color-orange, #FF6B35);
      }

      .lightbox-close {
        top: 2rem;
        right: 2rem;
      }

      .lightbox-prev {
        left: 2rem;
        top: 50%;
        transform: translateY(-50%);
      }

      .lightbox-next {
        right: 2rem;
        top: 50%;
        transform: translateY(-50%);
      }

      .lightbox-counter {
        position: absolute;
        bottom: -40px;
        left: 50%;
        transform: translateX(-50%);
        color: white;
        font-size: 0.875rem;
        font-weight: 600;
        letter-spacing: 0.05em;
      }

      @media (max-width: 767px) {
        .lightbox-close {
          top: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
        }

        .lightbox-prev,
        .lightbox-next {
          width: 40px;
          height: 40px;
        }

        .lightbox-prev {
          left: 1rem;
        }

        .lightbox-next {
          right: 1rem;
        }
      }
    </style>
  `;

  document.head.insertAdjacentHTML('beforeend', lightboxStyles);
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   MASONRY LAYOUT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

function initMasonryLayout() {
  const gallery = document.querySelector('.gallery-grid');
  if (!gallery || !gallery.classList.contains('masonry')) return;

  // Simple masonry layout using CSS Grid
  const items = gallery.querySelectorAll('.gallery-item');
  
  items.forEach((item, index) => {
    // Add varying heights for masonry effect
    const heights = ['250px', '350px', '300px', '400px'];
    const randomHeight = heights[index % heights.length];
    item.style.height = randomHeight;
  });
}

// Initialize masonry if gallery exists
document.addEventListener('DOMContentLoaded', initMasonryLayout);
