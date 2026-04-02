// Sound effect for button click
const clickSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");

// Main function to handle robot commands
function handleCommand(command) {

    clickSound.play();

    const statusText = document.getElementById("statusText");

    // Update UI based on command
    switch (command) {
        case 'LEFT':
            statusText.innerText = "Moving Left...";
            break;

        case 'RIGHT':
            statusText.innerText = "Moving Right...";
            break;

        case 'UP':
            statusText.innerText = "Moving Up...";
            break;

        case 'DOWN':
            statusText.innerText = "Moving Down...";
            break;

        case 'OPEN':
            statusText.innerText = "Opening Gripper...";
            break;

        case 'CLOSE':
            statusText.innerText = "Closing Gripper...";
            break;

        case 'STOP':
            statusText.innerText = "Robot Stopped";
            break;

        default:
            statusText.innerText = "Unknown Command";
    }

    // Send command to robot (ESP32 / Arduino)
    fetch(`http://192.168.1.1/${command}`)
        .then(() => console.log("Command sent:", command))
        .catch(error => console.error("Error:", error));
}