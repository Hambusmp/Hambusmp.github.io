
const serverAddress = "45.11.18.121:25955";
const apiUrl = `https://api.mcsrvstat.us/3/${serverAddress}`;

async function updateServerStatus() {
    const statusText = document.getElementById("status-text");
    const playerCount = document.getElementById("player-count");
    const versionElement = document.getElementById("server-version");
    const ipElement = document.getElementById("server-ip");

    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();

        if (data.online) {
            statusText.textContent = "Online";
            statusText.style.color = "#7CFC00";

            const onlinePlayers = data.players?.online;
            const maxPlayers = data.players?.max;

            if (
                typeof onlinePlayers === "number" &&
                typeof maxPlayers === "number"
            ) {
                playerCount.textContent =
                    `${onlinePlayers}/${maxPlayers}`;
            } else {
                playerCount.textContent = "Unavailable";
            }

            versionElement.textContent = data.version || "Unknown";
        } else {
            statusText.textContent = "Offline";
            statusText.style.color = "#ff4444";
            playerCount.textContent = "--/--";
            versionElement.textContent = "Unknown";
        }

        ipElement.textContent = serverAddress;

    } catch (error) {
        console.error("Server status error:", error);

        statusText.textContent = "Status unavailable";
        statusText.style.color = "#ffaa00";
        playerCount.textContent = "--/--";
    }
}

function copyIP() {
    navigator.clipboard.writeText(serverAddress)
        .then(() => alert("Server IP copied!"))
        .catch(() => alert("Copy failed. IP: " + serverAddress));
}

updateServerStatus();
setInterval(updateServerStatus, 60000);
