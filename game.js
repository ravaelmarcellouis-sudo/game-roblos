document.addEventListener('DOMContentLoaded', () => {
    const allQuestions = siteConfig.quizGame.questions;
    let currentQuestionIndex = 0;

    // --- Elements from the DOM ---
    const questionCounter = document.getElementById('question-counter');
    const progressBarFill = document.getElementById('progress-bar-fill');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextButton = document.getElementById('next-button');
    
    // --- Get popup elements ---
    const feedbackPopup = document.getElementById('feedback-popup');
    const feedbackText = document.getElementById('feedback-text');

    function loadQuestion() {
        // Reset state from previous question
        nextButton.style.display = 'none';
        optionsContainer.innerHTML = '';

        // Update question counter and progress bar
        const questionNumber = currentQuestionIndex + 1;
        const totalQuestions = allQuestions.length;
        questionCounter.textContent = `Question ${questionNumber}/${totalQuestions}`;
        progressBarFill.style.width = `${(questionNumber / totalQuestions) * 100}%`;

        // Display question and options
        const currentQuestion = allQuestions[currentQuestionIndex];
        questionText.textContent = currentQuestion.question;

        currentQuestion.options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-button';
            button.innerHTML = `<span>${option}</span>`;
            optionsContainer.appendChild(button);

            button.addEventListener('click', () => {
                handleAnswerSelection(button, option, currentQuestion.answer);
            });
        });
    }

    function handleAnswerSelection(selectedButton, selectedOption, correctAnswer) {
        // Disable all buttons to prevent multiple clicks
        Array.from(optionsContainer.children).forEach(btn => {
            btn.disabled = true;
            // Reveal the correct answer
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
                btn.innerHTML += '<i class="material-icons">check_circle</i>';
            }
        });

        // Mark the selected answer as incorrect if it's wrong
        if (selectedOption !== correctAnswer) {
            selectedButton.classList.add('incorrect');
            selectedButton.innerHTML += '<i class="material-icons">cancel</i>';
            
            // Show the custom popup on wrong answer
            showFeedbackPopup("Kok salah ih HMPH, apaan lu gsyng yh");
        }

        // Show the next button
        nextButton.style.display = 'block';
    }

    // Function to control the popup
    function showFeedbackPopup(message) {
        feedbackText.textContent = message;
        feedbackPopup.classList.remove('is-hidden');

        // Automatically hide the popup after 2.5 seconds
        setTimeout(() => {
            feedbackPopup.classList.add('is-hidden');
        }, 2500);
    }

   // ... (top of the file is unchanged)

    nextButton.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < allQuestions.length) {
            loadQuestion();
        } else {
            // --- THIS IS THE PART TO CHANGE ---
            // Quiz finished, redirect to the new final page
            window.location.href = 'index.html';
        }
    });

    // Start the first question
    loadQuestion();
});