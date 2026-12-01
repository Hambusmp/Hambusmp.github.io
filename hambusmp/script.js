
/* SERVER SETTINGS */

const serverAddress = "Hambusmp.gameshare.pl:25955";
const serverVersion = "1.21.11";


/* COPY IP */

function copyIP() {

    const ip = "Hambusmp.gameshare.pl:25955";

    navigator.clipboard.writeText(ip)

        .then(() => {
            alert("Server IP copied!");
        })

        .catch(() => {
            alert("Could not copy IP. Please copy manually: " + ip);
        });

}


/* SERVER STATUS */

async function updateServerStatus() {

    const statusText = document.getElementById("status-text");
    const playerCount = document.getElementById("player-count");
    const versionText = document.getElementById("server-version");

    try {

        const response = await fetch(
            `https://api.mcsrvstat.us/3/${encodeURIComponent(serverAddress)}`
        );

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        if (data.online) {

            statusText.textContent = "🟢 Online";

            playerCount.textContent =
                `Players: ${data.players.online}/${data.players.max}`;

            versionText.textContent =
                "Version: " + serverVersion;

        } else {

            statusText.textContent = "🔴 Offline";

            playerCount.textContent = "Players: 0/0";

            versionText.textContent =
                "Version: " + serverVersion;

        }

    } catch (error) {

        statusText.textContent = "⚪ Status unavailable";

        playerCount.textContent = "Players: --/--";

        versionText.textContent =
            "Version: " + serverVersion;

        console.error("Could not check server:", error);

    }

}


/* RUN STATUS CHECK */

updateServerStatus();

setInterval(updateServerStatus, 5 * 60 * 1000);
