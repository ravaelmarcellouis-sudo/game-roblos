const siteConfig = {
    //
    // === LOGIN CREDENTIALS SECTION ===
    //
    loginCredentials: {
        correctUsername: "Kienzyviel", // <-- Your desired username
        correctPassword: "2052025" // <-- Your desired password
    },

    // ... The rest of your config file ...
};
// This prevents errors where the script runs before the form exists.
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Find all necessary elements on the page ---
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    // --- 2. Add defensive checks to ensure the elements were found ---
    // If the form doesn't exist on the page, stop the script to prevent errors.
    if (!loginForm || !usernameInput || !passwordInput) {
        console.error("Login form or input fields not found on this page. Script will not run.");
        return; // Stop execution
    }

    // --- 3. Add the event listener to the form ---
    loginForm.addEventListener('submit', function(event) {
        // Prevent the form from reloading the page, which is the default browser behavior.
        event.preventDefault();

        // --- 4. Get the user's input and trim whitespace ---
        // .trim() removes any accidental spaces from the beginning or end of the input.
        const enteredUsername = usernameInput.value.trim();
        const enteredPassword = passwordInput.value.trim();

        // --- 5. Get the correct credentials from our config file ---
        const correctUsername = siteConfig.loginCredentials.correctUsername;
        const correctPassword = siteConfig.loginCredentials.correctPassword;

        // --- 6. Compare the credentials ---
        if (enteredUsername === correctUsername && enteredPassword === correctPassword) {
            // SUCCESS: The login is correct.
            console.log("Login successful! Redirecting to home page...");
            window.location.href = 'home.html';
        } else {
            // FAILURE: The login is incorrect.
            console.error("Login failed: Incorrect username or password entered.");

            // Provide user feedback without changing the page's look.
            alert("Incorrect username or password. Please try again.");

            // A small usability improvement: clear the password field so the user can re-type it.
            passwordInput.value = "";
            // Optional: put the cursor back in the password field for convenience.
            passwordInput.focus();
        }
    });
});