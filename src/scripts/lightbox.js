/**
 * lightbox.js — Shared gallery lightbox for project pages and build-log posts.
 *
 * Requires in the HTML:
 *   - .gallery-item elements each containing an <img> and an optional .caption
 *   - A lightbox structure:
 *       <div class="lightbox" id="lightbox">
 *           <button id="lightbox-close">×</button>
 *           <button class="lightbox-nav lightbox-prev" id="lightbox-prev">❮</button>
 *           <img class="lightbox-img" id="lightbox-img" src="" alt="">
 *           <p class="lightbox-caption" id="lightbox-caption"></p>
 *           <button class="lightbox-nav lightbox-next" id="lightbox-next">❯</button>
 *       </div>
 */
document.addEventListener('DOMContentLoaded', function () {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    var lightboxImg     = document.getElementById('lightbox-img');
    var lightboxCaption = document.getElementById('lightbox-caption');
    var closeBtn        = document.getElementById('lightbox-close');
    var prevBtn         = document.getElementById('lightbox-prev');
    var nextBtn         = document.getElementById('lightbox-next');
    // Also every image in a Markdown post/project body (a paragraph holding just an image).
    var galleryItems    = document.querySelectorAll('.gallery-item, .prose p:has(> img), .prose .vid');
    var lightboxVid     = document.getElementById('lightbox-vid');
    // Phones show post images and videos as small thumbnails; a tap opens them here.
    var small           = window.matchMedia('(max-width: 720px)');
    function thumbControls() {
        document.querySelectorAll('.prose .vid video').forEach(function (v) { v.controls = !small.matches; });
    }
    thumbControls();
    small.addEventListener('change', thumbControls);

    // 3D views: load the (large) viewer only when asked, in place, not in a new tab.
    document.querySelectorAll('.embed3d').forEach(function (box) {
        var btn = box.querySelector('button');
        if (!btn) return;
        btn.addEventListener('click', function () {
            var f = document.createElement('iframe');
            f.src = box.dataset.src; f.title = box.dataset.title || '3D view';
            f.loading = 'lazy'; f.allow = 'fullscreen';
            box.innerHTML = ''; box.appendChild(f); box.classList.add('loaded');
        });
    });

    if (!galleryItems.length) return;

    var currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        var item       = galleryItems[index];
        var vid        = item.querySelector('video');
        var img        = item.querySelector('img');
        var captionEl  = item.querySelector('.caption');
        if (vid) {
            vid.pause();
            lightboxImg.hidden = true; lightboxVid.hidden = false;
            lightboxVid.poster = vid.poster || '';
            lightboxVid.innerHTML = vid.innerHTML;          // the same <source>s
            if (!vid.querySelector('source')) lightboxVid.src = vid.currentSrc || vid.src;
            lightboxVid.load(); lightboxVid.play().catch(function () {});
            lightboxCaption.textContent = vid.getAttribute('aria-label') || '';
        } else {
            stopVideo();
            lightboxImg.hidden = false;
            lightboxImg.src          = img.src;
            lightboxImg.alt          = img.alt;
            lightboxCaption.textContent = captionEl ? captionEl.textContent : (img.title || img.alt || '');
        }
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
        // Hide nav arrows when there is only one image
        var showNav = galleryItems.length > 1;
        prevBtn.style.display = showNav ? '' : 'none';
        nextBtn.style.display = showNav ? '' : 'none';
    }

    function stopVideo() {
        if (!lightboxVid) return;
        lightboxVid.pause(); lightboxVid.hidden = true;
        lightboxVid.removeAttribute('src'); lightboxVid.innerHTML = ''; lightboxVid.load();
    }

    function closeLightbox() {
        stopVideo();
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        openLightbox(currentIndex);
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        openLightbox(currentIndex);
    }

    galleryItems.forEach(function (item, index) {
        item.addEventListener('click', function (e) {
            // On a computer a video plays where it is (its own controls); on a phone a tap opens it large.
            if (item.classList.contains('vid') && !small.matches) return;
            e.preventDefault();
            openLightbox(index);
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    nextBtn.addEventListener('click', showNext);
    prevBtn.addEventListener('click', showPrev);

    // Close when clicking outside the image
    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard: Escape = close, Arrow keys = navigate
    document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape')      closeLightbox();
        if (e.key === 'ArrowRight')  showNext();
        if (e.key === 'ArrowLeft')   showPrev();
    });
});
