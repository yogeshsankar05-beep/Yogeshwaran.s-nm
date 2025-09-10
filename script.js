document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Toggle
    const themeToggleButton = document.getElementById('themeToggleButton');
    const body = document.body;

    // Check for saved theme preference in localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }

    themeToggleButton.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        // Save theme preference
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'remove'); // Or 'light'
        }
    });

    // 2. Project View Buttons (Placeholder for now)
    const viewProjectButtons = document.querySelectorAll('.view-project-btn');

    viewProjectButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            const projectName = event.target.dataset.project; // Get project name from data-project attribute
            alert(`You clicked to view Project: ${projectName.toUpperCase()}! In a real scenario, this would navigate to a dedicated project page or open a modal.`);
            // In a real application, you would:
            // - Redirect to a specific project page: window.location.href = `/projects/${projectName}.html`;
            // - Open a modal with project details
            // - Dynamically load content into a section
        });
    });

    // 3. Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        // In a real application, you would send this data to a server
        // using fetch() or XMLHttpRequest.
        // For demonstration, we'll just simulate success/error.

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Basic validation
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
            displayFormMessage('Please fill in all fields.', 'error');
            return;
        }

        // Simulate an asynchronous submission
        setTimeout(() => {
            const success = Math.random() > 0.3; // 70% chance of success

            if (success) {
                displayFormMessage('Thank you for your message! I will get back to you soon.', 'success');
                contactForm.reset(); // Clear the form
            } else {
                displayFormMessage('Oops! Something went wrong. Please try again later.', 'error');
            }
        }, 1000); // Simulate 1 second delay for network request
    });

    function displayFormMessage(msg, type) {
        formMessage.textContent = msg;
        formMessage.className = ''; // Clear previous classes
        formMessage.classList.add(type); // Add 'success' or 'error' class
        formMessage.classList.remove('hidden'); // Make it visible

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.classList.add('hidden');
        }, 5000);
    }

    // Optional: Dynamic profile image change on hover (Example)
    const profileImage = document.getElementById('profileImage');
    if (profileImage) {
        profileImage.addEventListener('mouseover', () => {
            // In a real scenario, you might have another image or animation
            // profileImage.src = 'https://via.placeholder.com/150/0000FF/FFFFFF?text=Hover!';
        });
        profileImage.addEventListener('mouseout', () => {
            // Revert to original image
            // profileImage.src = 'https://via.placeholder.com/150';
        });
    }
});
