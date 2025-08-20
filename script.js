const stars = document.querySelectorAll('.rating i');
const form = document.getElementById('feedbackForm');
let selectedRating = 0;

stars.forEach(star => {
    star.addEventListener('click', () => {
        selectedRating = parseInt(star.getAttribute('data-value'));
        stars.forEach(s => s.classList.remove('selected'));
        star.classList.add('selected');
        let previous = star.nextElementSibling;
        while (previous) {
            previous.classList.add('selected');
            previous = previous.nextElementSibling;
        }
    });
    star.addEventListener('mouseover', () => {
        stars.forEach(s => s.classList.remove('hover'));
        star.classList.add('hover');
        let previous = star.nextElementSibling;
        while (previous) {
            previous.classList.add('hover');
            previous = previous.nextElementSibling;
        }
    });

    star.addEventListener('mouseout', () => {
        stars.forEach(s => s.classList.remove('hover'));
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (selectedRating ===0) {
            alert('please select a rating');
            return;
        }
        const feedback = document.getElementById('feedback').value;
        console.log({ rating: selectedRating, feedback});
        alert('Thankyou for your feedback!')
        form.reset();
        stars.forEach(s => s.classList.remove('selected'));
        selectedRating = 0;

    });
});