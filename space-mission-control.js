// Task 1: Declare The Task Array and The Interval ID
// TODO: Begin by declaring an array to hold your one-time tasks (`oneTimeTasks`) and variables for any interval IDs you'll need for continuous tasks (`monitoringTaskId`).
let oneTimeTasks = [];      // Holds all one-time tasks with their delay
let monitoringTaskId = null; // Will store the interval ID for continuous monitoring

// Task 2: Add One-Time Task Function
function addOneTimeTask(func, delay)
{
    // TODO: Write a function named `addOneTimeTask` that accepts a function (`func`) and a delay (`delay`) as parameters. This function should add an object containing both parameters into the `oneTimeTasks` array.
    oneTimeTasks.push({ func: func, delay: delay });
}

// Task 3: Run One-Time Tasks Function
function runOneTimeTasks ()
{
    // TODO: Create a function named `runOneTimeTasks` that iterates over the `oneTimeTasks` array and uses `setTimeout` to schedule each task according to its delay.
    oneTimeTasks.forEach(task => {
        setTimeout(task.func, task.delay);
    });
}

// Task 4: Start Monitoring Function
function startMonitoring ()
{
    // TODO: Write a function named `startMonitoring` that uses `setInterval` to simulate continuous monitoring. This function should print a message every few seconds and store the interval ID in `monitoringTaskId`.
    monitoringTaskId = setInterval(() => {
        console.log(" Monitoring space station systems...");
    }, 3000); // every 3 seconds
}

// Task 5: Stop Monitoring Function
function stopMonitoring ()
{
    // TODO: Implement a function named `stopMonitoring` that stops the continuous monitoring by using `clearInterval` on `monitoringTaskId`.
    clearInterval(monitoringTaskId);
    console.log( "Monitoring stopped.");
}

// Task 6: Start Countdown Function
function startCountdown (duration)
{
    // TODO: Create a function named `startCountdown` that takes a duration parameter. Use `setInterval` to decrease the countdown every second and print the remaining time. Use `clearInterval` to stop the countdown when it reaches zero, printing a "Liftoff!" message.
    let timeLeft = duration;

    let countdownId = setInterval(() => {
        if (timeLeft > 0) {
            console.log(` Launch in ${timeLeft}...`);
            timeLeft--;
        } else {
            clearInterval(countdownId);
            console.log(" Liftoff!");
        }
    }, 1000); // every 1 second
}

// Task 7: Schedule Pre-Launch Activities and Launch
function scheduleMission ()
{
    // TODO: Use the functions you've created to schedule the pre-launch system check, start and stop monitoring, and execute the countdown. Make sure to adjust the delays appropriately to simulate a real mission timeline.

    // 1. Add pre-launch system check task (runs after 1 second)
    addOneTimeTask(() => console.log(" Pre-launch system check complete."), 1000);

    // 2. Start monitoring after 500ms
    addOneTimeTask(() => startMonitoring(), 500);

    // 3. Stop monitoring after 10 seconds
    addOneTimeTask(() => stopMonitoring(), 10000);

    // 4. Start countdown after 11 seconds
    addOneTimeTask(() => startCountdown(5), 11000);

    // Run all one-time tasks
    runOneTimeTasks();
}

scheduleMission(); // Starts the mission.
