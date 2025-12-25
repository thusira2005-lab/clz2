/* TEACHER DASHBOARD LOGIC 
  Handles: Student Approvals, Quiz Entry, and Profile Updates
*/

document.addEventListener('DOMContentLoaded', () => {
    console.log("Teacher Dashboard Script Active");

    // --- 1. NAVIGATION LOGIC ---
    // Highlights the active button based on the current page
    const activePage = window.location.pathname.split("/").pop();
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(btn => {
        if (btn.getAttribute('href') === activePage) {
            btn.classList.add('active');
        }
    });

    // --- 2. STUDENT APPROVAL LOGIC (For students.html) ---
    const actionButtons = document.querySelectorAll('.btn-action');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const row = this.closest('tr');
            const studentName = row.cells[0].innerText;
            const isApprove = this.classList.contains('approve');

            if (isApprove) {
                alert(`Student "${studentName}" has been Approved!`);
                row.style.background = "#f0fdf4"; // Light green success background
            } else {
                if(confirm(`Are you sure you want to deny ${studentName}?`)) {
                    row.style.display = 'none'; // Remove from view
                }
            }
        });
    });

    // --- 3. QUIZ ENTRY LOGIC (For quiz.html) ---
    const quizBtn = document.querySelector('.submit-btn');
    if (quizBtn) {
        quizBtn.addEventListener('click', () => {
            const question = document.querySelector('textarea').value;
            const answer = document.querySelector('input[type="text"]').value;

            if (question === "" || answer === "") {
                alert("Please fill in both the question and the answer.");
                return;
            }

            console.log("Saving Quiz Data:", { question, answer });
            alert("Quiz Question Saved Successfully!");
            
            // Clear form
            document.querySelector('textarea').value = "";
            document.querySelector('input[type="text"]').value = "";
        });
    }

    // --- 4. PROFILE SETTINGS LOGIC (For profile.html) ---
    const profileBtn = document.querySelector('.update-btn');
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            alert("Teacher profile updated successfully!");
        });
    }
});