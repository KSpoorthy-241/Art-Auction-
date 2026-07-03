document.addEventListener("DOMContentLoaded", function() {
    function startTimer(id, duration) {
        let timeLeft = duration;
        const countdownElement = document.getElementById(id);

        function updateCountdown() {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            countdownElement.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
            timeLeft--;

            if (timeLeft < 0) {
                countdownElement.textContent = "Auction Ended";
                clearInterval(timerInterval);
            }
        }
        const timerInterval = setInterval(updateCountdown, 1000);
    }

    startTimer("timer1", 3600); // Timer for auction1.html (60 min)
    startTimer("timer2", 1800); // Timer for auction2.html (30 min)
});

function placeBid(bidInputId, historyId) {
    const bidAmount = document.getElementById(bidInputId).value;
    if (bidAmount > 0) {
        const bidHistory = document.getElementById(historyId);
        const listItem = document.createElement("li");
        listItem.textContent = `Bid placed: Rs.${bidAmount}`;
        bidHistory.appendChild(listItem);
    }
}
