document.getElementById('show-contact').addEventListener('click', function() {
    const info = document.getElementById('contact-info');
    if (info.style.display === 'none') {
        info.style.display = 'block';
        this.textContent = 'Hide Contact Info';
    } else {
        info.style.display = 'none';
        this.textContent = 'Show Contact Info';
    }
});