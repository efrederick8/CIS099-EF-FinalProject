
//info
const teams = [
    {
        name: "bears",
        information: "The Chicago Bears are an NFL football team from Chicago, Illinois."
    },
    {
        name: "lakers",
        information: "The Los Angeles Lakers are an NBA basketball team from Los Angeles, California."
    },
    {
        name: "illini",
        information: "The Illinois Fighting Illini compete in college basketball in the Big Ten Conference."
    }
];

//team select
const teamSelect = document.getElementById("teamSelect");
const teamButton = document.getElementById("teamButton");
const teamResult = document.getElementById("teamResult");

if (teamButton) {
    teamButton.addEventListener("click", function() {
        const selectedTeam = teamSelect.value;

        if (selectedTeam === "") {
            teamResult.textContent = "Please choose a team first.";
        } else {
            for (let i = 0; i < teams.length; i++) {
                if (teams[i].name === selectedTeam) {
                    teamResult.textContent = teams[i].information;
                }
            }
        }
    });
}

//bears trivia
const bearsAnswer1 = document.getElementById("bearsAnswer1");
const bearsAnswer2 = document.getElementById("bearsAnswer2");
const bearsAnswer3 = document.getElementById("bearsAnswer3");
const bearsResult = document.getElementById("bearsResult");

if (bearsAnswer1) {
    bearsAnswer1.addEventListener("click", function() {
        bearsResult.textContent = "Correct! The Bears represent Chicago.";
    });

    bearsAnswer2.addEventListener("click", function() {
        bearsResult.textContent = "Incorrect. The correct answer is Chicago.";
    });

    bearsAnswer3.addEventListener("click", function() {
        bearsResult.textContent = "Incorrect. The correct answer is Chicago.";
    });
}

//ILL triva
const illiniAnswer1 = document.getElementById("illiniAnswer1");
const illiniAnswer2 = document.getElementById("illiniAnswer2");
const illiniAnswer3 = document.getElementById("illiniAnswer3");
const illiniResult = document.getElementById("illiniResult");

if (illiniAnswer1) {
    illiniAnswer1.addEventListener("click", function() {
        illiniResult.textContent = "Incorrect. The correct answer is the Big Ten.";
    });

    illiniAnswer2.addEventListener("click", function() {
        illiniResult.textContent = "Correct! Illinois competes in the Big Ten.";
    });

    illiniAnswer3.addEventListener("click", function() {
        illiniResult.textContent = "Incorrect. The correct answer is the Big Ten.";
    });
}
