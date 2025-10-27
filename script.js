let players = []; 
let agents = ['Astra', 'Breach', 'Brimstone', 'Chamber', 'Clove', 'Cypher', 'Deadlock', 'Fade', 'Gekko', 'Harbor', 'Iso', 'Jett', 'Kay/o', 'Killjoy', 'Neon', 'Omen', 'Phoenix', 'Raze', 'Reyna', 'Sage', 'Skye', 'Sova', 'Tejo', 'Veto', 'Viper', 'Vyse', 'Waylay', 'Yoru'];

function addPlayers() {
    let playersInput = document.getElementById('name').value;
    players = playersInput.split(',').map(player => player.trim());
    document.getElementById('title').innerHTML = `Os jogadores de hoje são: ${players}`;
}

function random(){
    let resultadoHTML = '';
    for(let i = 0; i < players.length; i++) {
        let indexAgents = Math.floor(Math.random() * agents.length);
        let selectAgent = agents[indexAgents];
        resultadoHTML += `<p>${players[i]} irá jogar com ${selectAgent}</p>`

        document.getElementById('resultado').innerHTML = resultadoHTML;
        console.log(`${players[i]} irá jogar com ${selectAgent}`);
         agents.splice(indexAgents, 1);
    }
}



