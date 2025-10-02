fetch('https://www.cheapshark.com/api/1.0/games?title=batman')
  .then(response => response.json())
  .then(data => {
    view(data);
  })
  .catch(error => {
    console.error('Fejl:', error);
  });

function view(data) {
  const output = document.getElementById('output');
  output.innerHTML = ""; // rydder output først

  data.forEach(game => {
    output.innerHTML += `
      <div style="border:1px solid #ccc; margin:10px; padding:10px;">
        <h2>Titel: ${game.external}</h2>
        <p>Cheapest pris: $${game.cheapest}</p>
        <p>Game ID: ${game.gameID}</p>
        <img src="${game.thumb}" alt="${game.external}">
      </div>
    `;
  });

  console.log(data); // viser hele arrayet i konsollen
}
