document.addEventListener('DOMContentLoaded', () => {
    // Get the image element from the page
    const finalImageElement = document.getElementById('final-image');

    // Get the image path from our config file
    const imagePath = siteConfig.pageImages.finalPageImage;

    // Set the image source
    if (finalImageElement && imagePath) {
        finalImageElement.src = imagePath;
    }
});