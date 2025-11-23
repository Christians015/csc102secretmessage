  function validateForm() {
            // Get form values
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const zipCode = document.getElementById('zipCode').value.trim();
            const messageDiv = document.getElementById('message');

            // Clear previous messages
            messageDiv.innerHTML = '';
            messageDiv.className = 'message';

            // Validation checks
            const nameIsChristian = firstName.toLowerCase() === 'christian' && lastName.toLowerCase() === 'sprague';
            const nameIsMallory = firstName.toLowerCase() === 'csc102' && lastName.toLowerCase() === 'teacher';
            if (!nameIsChristian && !nameIsMallory) {
                messageDiv.innerHTML = 'Error: Invalid name.';
                messageDiv.classList.add('error');
                return false;
            }

            if (!/^\d{5}$/.test(zipCode)) {
                messageDiv.innerHTML = 'Error: Zip code must be exactly 5 digits.';
                messageDiv.classList.add('error');
                return false;
            }

            // If all validations pass, display the secret message
            messageDiv.innerHTML = 'Congratulations! You’ve successfully logged into…the homework protection agency.';
            messageDiv.classList.add('success');
            return false; // Prevent form submission for demonstration purposes
        }