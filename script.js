const explanations = {
    team: {
        heading: "The team’s outcome",
        text: "A wager on the winner depends on how the team finishes the game. Individual plays contribute to that outcome, but the wager is settled by the team’s result.",
        example: "Example: Will the team win the game?"
    },
    player: {
        heading: "One athlete’s performance",
        text: "A player prop depends on an individual athlete’s statistic. A wager about that player’s points can lose even if the team wins, which directs attention toward one person’s performance.",
        example: "Example: Will a player score more than a set number of points?"
    }
};

const betButtons = document.querySelectorAll(".bet-button");

betButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selected = explanations[button.dataset.bet];
        document.getElementById("bet-answer-heading").textContent = selected.heading;
        document.getElementById("bet-answer-text").textContent = selected.text;
        document.getElementById("bet-example").textContent = selected.example;

        betButtons.forEach(function (item) {
            const active = item === button;
            item.classList.toggle("is-active", active);
            item.setAttribute("aria-pressed", String(active));
        });
    });
});

// Resize the Datawrapper iframe using its embed message.
const chart = document.getElementById("datawrapper-chart-QpKYK");

window.addEventListener("message", function (event) {
    if (!chart || event.source !== chart.contentWindow || !event.data) return;
    const heights = event.data["datawrapper-height"];
    if (heights && heights.QpKYK) {
        chart.style.height = heights.QpKYK + "px";
    }
});
