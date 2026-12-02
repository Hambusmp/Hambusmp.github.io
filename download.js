
// HAMBUSSMP MODPACK DOWNLOAD

function downloadModpack() {

    const selectedLauncher = document.querySelector(
        'input[name="launcher"]:checked'
    );

    const message = document.getElementById("download-message");

    if (!selectedLauncher) {
        message.textContent = "Please select a launcher!";
        return;
    }


    // MODPACK FILES

    const files = {

        curseforge: "/downloads/HambuSmp-CurseForge.zip",

        modrinth: "/downloads/HambuSmp-Modrinth.mrpack"

    };


    const file = files[selectedLauncher.value];


    // CREATE DOWNLOAD LINK

    const link = document.createElement("a");

    link.href = file;

    link.download = file.split("/").pop();

    document.body.appendChild(link);

    link.click();

    link.remove();


    message.textContent = "Your HambuSmp download should start now!";

}
