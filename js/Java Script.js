console.log("I have begun my final project!");
// PET STATS
let hunger = 50;
let happiness = 50;
// PET ELEMENTS
const petFace = document.getElementById("petFace");
const petMessage = document.getElementById("petMessage");
const hungerDisplay = document.getElementById("hunger");
const happinessDisplay = document.getElementById("happiness");

// UPDATE THE GAME DISPLAY
function updateGameDisplay() {
    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
}
function updatePet() {
hungerDisplay.textContent = hunger;
happinessDisplay.textContent = happiness;
}

// FEED YOUR PET
function feedPet() {
    decreaseHunger(10);
    changePetFace("(ᴖᴥᴖ)");
    petMessage.textContent = "Yum! My name is Ayden Roddy! Thank you for feeding me!";

    // Change the pet's face to:
    // (ᴖᴥᴖ)
    // Display a feeding message
    // Update the game display
}
function playPet() {
    increaseHappiness(10);
    increaseHunger(5);
    changePetFace("(✧ω✧)");
    petMessage.textContent = "Yay! I love playing with you!";
    ifbutton.addEventListener("click", playPet);
}
// Increase happiness by 10
// Increase hunger by 5
// Change the pet's face to:
// (✧ω✧)
// Display a playing message
// Update the game display

// GIVE YOUR PET LOVE
function lovePet() {
    if (happiness >10) {
        happiness -= 10;
        petFace.textContent = "(♥ω♥)";
        petMessage.textContent = "Your pet is feeling loved!";
    }
// Increase happiness by 10
// Change the pet's face to:
// (♥ω♥)
// Display a message
// Update the game display
}

// CONNECT BUTTONS TO FUNCTIONS
function connectButtons() {
    document.getElementById("feedBtn").addEventListener("click", feedPet);
    let feedBtn = document.getElementById("feedBtn");
}
    document.getElementById("playBtn").addEventListener("click", playPet);
    document.getElementById("loveBtn").addEventListener("click", lovePet);
    document.getElementById("sleepBtn").addEventListener("click", sleepPet);


// START THE GAME
updatePet();

