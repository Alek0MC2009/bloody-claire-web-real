const btnCheck = document.getElementById("btn-check");
const resultContainer = document.getElementById("result");

const ramInput = document.getElementById("ram-select");
const cpuInput = document.getElementById("cpu-select");
const diskInput = document.getElementById("disk-select");
const gpuInput = document.getElementById("gpu-select");
const osInput = document.getElementById("os-select");

function checkRequirements() {
    const ram = Number(ramInput.value);
    const cpu = Number(cpuInput.value);
    const disk = Number(diskInput.value);
    const gpu = Number(gpuInput.value);
    const os = osInput.value;

    let messages = [];
    let compatible = true;

    // RAM
    if (ram === 1) {
        messages.push("Are you running this on a microwave?");
        compatible = false;
    } else if (ram === 2) {
        messages.push("Claire might survive. Your PC? Not sure.");
    } else if (ram === 4) {
        messages.push("Barely enough to keep the nightmares running.");
    } else {
        messages.push("Your RAM looks ready for the nightmare.");
    }

    // CPU
    if (cpu === 1) {
        messages.push("One CPU core? That's one very tired processor.");
    } else if (cpu === 2) {
        messages.push("Two cores. Two chances to regret this.");
    } else {
        messages.push("Your processor seems ready.");
    }

    // GPU
    if (gpu <= 2016) {
        messages.push("Did you find that GPU in a museum?");
    } else if (gpu === 2017) {
        messages.push("An old GPU, but still kicking.");
    } else {
        messages.push("Your GPU looks pretty modern.");
    }

    // Operating System
    switch (os) {
        case "windows":
            messages.push("Windows detected. Everything is normal.");
            break;

        case "linux":
            messages.push("Penguin approved. Probably.");
            break;

        case "darwin":
            messages.push("Claire doesn't discriminate against fruit companies.<br>But the seals yes you can't");
            break;

        case "nerpa":
            messages.push("THE NERPAS HAVE TAKEN CONTROL.");
            break;
    }

    // Disk space
    if (disk === 1) {
        messages.push("Not much room for nightmares, is there?");
    } else if (disk === 2) {
        messages.push("A little breathing room.");
    } else {
        messages.push("Plenty of space for your nightmares.");
    }

    // Special combinations
    if (ram === 1 && cpu === 1) {
        messages.push("PLEASE. LET THIS COMPUTER REST.");
    }

    if (os === "nerpa") {
        messages.push("Pass me the ISO on alejandrobravolingyte@gmail.com PLEASE");
    }

    if (compatible) {
        messages.push("Everything looks promising. Welcome to Morrow City.");
    }

    resultContainer.innerHTML = `
    <ul>
        ${messages.map(message => `<li>${message}</li>`).join("")}
    </ul>
`;
}

btnCheck.addEventListener("click", checkRequirements);
