// define key session rules
const firstInactiveTime = 355000; // 5 minutes 55 seconds
const activeTime = 190000; // 3 minutes 10 seconds
const secondInactiveTime = 355000; // 5 minutes 55 seconds

function startSession() {
    // Click the "I Don't Know" button if it exists
    // If not, user is already on learning question

    let idkBtn = document.getElementById("notsure");

    if (idkBtn) {
        idkBtn.click();
    }
    
    // Wait for firstInactiveTime

    setTimeout(() => {
        document.querySelector(".answer").click(); // Click correct answer
        setTimeout(() => {
            // Wait 1 second before continuing
            document.getElementById("next-btn").click(); // Click next button

            
        }, 1000);
    }, firstInactiveTime)

    // Then:

    // Click element ".choice .answer"
    
    // Click element "#next-btn"

    // Make popup notification telling user to get active

    // Wait activeTime
    // Then:

    // If user is already on learning question, answer learning question and continue

    // Click the "I Don't Know" button once it appears

    // Wait "secondInactiveTime"

    // Answer question and continue, just to be safe
}