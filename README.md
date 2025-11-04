# Image Carousel

A small, reusable image carousel component for web apps. Lightweight, accessible, and easy to customize. Use as a standalone JavaScript/CSS widget or integrate into frameworks (React/Vue/Svelte) as needed.

## Features
- Automatic and manual slide navigation
- Previous/Next controls and optional pagination dots
- Keyboard and screen-reader accessibility basics
- Responsive behavior and touch/swipe support
- Pause on hover / focus

## Prerequisites
- A modern browser
- (Optional) Node.js and npm/yarn if using a build tool or framework

## Installation (plain HTML)
Copy the HTML/CSS/JS files into your project. Example structure:
- index.html
- css/carousel.css
- js/carousel.js
- images/

## Quick usage (plain HTML)
Include the markup and scripts:
```html
<link rel="stylesheet" href="css/carousel.css">
<div class="carousel" data-autoplay="true" data-interval="5000">
    <div class="carousel-track">
        <img src="images/slide1.jpg" alt="Slide 1">
        <img src="images/slide2.jpg" alt="Slide 2">
        <img src="images/slide3.jpg" alt="Slide 3">
    </div>
    <button class="carousel-prev" aria-label="Previous slide">‹</button>
    <button class="carousel-next" aria-label="Next slide">›</button>
    <div class="carousel-dots" aria-hidden="false"></div>
</div>
<script src="js/carousel.js"></script>
```

## Initialization (JS)
Example initializer (carousel.js):
```js
document.querySelectorAll('.carousel').forEach(c => {
    new Carousel(c, {
        autoplay: c.dataset.autoplay === 'true',
        interval: Number(c.dataset.interval) || 5000,
        pauseOnHover: true,
        keyboard: true
    });
});
```

## Configuration options
- autoplay: boolean (default: false)
- interval: number ms between slides (default: 5000)
- pauseOnHover: boolean
- loop: boolean
- showDots: boolean
- startIndex: number (0-based)

## Accessibility
- Ensure each image has an appropriate alt attribute.
- Controls include aria-labels and focus styles.
- Consider adding aria-live regions if slide content changes frequently.

## Customization
- Styling: override CSS classes (.carousel, .carousel-track, .carousel-prev/.carousel-next, .carousel-dots)
- Animations: swap CSS transitions or use JS-based animations
- Frameworks: adapt markup + behavior to your framework’s component model

## Development
- Use a local dev server (e.g., live-server or your framework CLI)
- Linting and formatting recommended (ESLint/Prettier)
- Tests: add unit tests for navigation, autoplay, and accessibility behaviors

## Contributing
- Fork the repo, create a feature branch, open a PR with a clear description and tests if applicable.
- Keep changes focused and document public API changes.

## Troubleshooting
- Images not visible: check paths and network console
- Autoplay not working: confirm dataset attributes and script order
- Keyboard navigation not responding: ensure carousel has proper tabindex or focusable controls

## License
MIT — see LICENSE file for details.

## Useful links
- Browser dev tools for layout and accessibility inspection
- Guidance: ARIA authoring practices for carousels