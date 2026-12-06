teamSet = false;

function setTeamNum(){
    let teamNum = document.getElementById("teamNum").value;
    let htmlTeamNames = "";

    for (let i = 0; i < teamNum; i++) {
        htmlTeamNames += `
        <li>
            <input type="text" id="team${i + 1}" placeholder="player${i + 1}">
        </li>
        `;
    }

    document.getElementById("members").innerHTML = htmlTeamNames;
    teamSet = true;
}