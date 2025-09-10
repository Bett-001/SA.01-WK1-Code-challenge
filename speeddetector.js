function speeddetector() {
    // Ask user for car speed
    let speed = prompt("input the speed of the car (in km/h):");

    // Convert input to number
    speed = Number(speed);

    // Validate input
    if (isNaN(speed) || speed < 0) {
        alert("Please enter a valid speed.");
        return;
    }

    // Case 1: Speed <= 70
    if (speed <= 70) {
        alert("Ok");
    } else {
        // Case 2: Speed > 70
        let points = Math.floor((speed - 70) / 5);

        if (points > 12) {
            alert("License suspended");
        } else {
            alert(`Points: ${points}`);
        }
    }
}
//call function
speeddetector();


