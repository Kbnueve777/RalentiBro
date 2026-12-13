import * as maplibregl from 'https://unpkg.com/maplibre-gl@^6.21.0/dist/maplibre-gl.mjs';


    const map = new maplibregl.Map({
        container: 'map',
        style: 'https://tiles.openfreemap.org/styles/dark',
        center: [2.4303, 46.5397],
        zoom: 4.5
    });

    

  const wrapper = document.getElementById('map-wrapper');
  const overlay = document.getElementById('map-overlay');

  overlay.addEventListener('click', () => {
    overlay.classList.add('is-unlocked');
  });

  wrapper.addEventListener('mouseleave', () => {
    overlay.classList.remove('is-unlocked');
  });


    let marqueursActuels = [];

     fetch("radar2025.json")
  .then(res => res.json())
  .then(data => {
    
    const typesUniques = new Set(data.map((radar) => radar["Type de radar"]));
    
    const choix = document.getElementById("typeRadar");
    choix.innerHTML = `<option value="">-- Choisir un type --</option>`;
    typesUniques.forEach((type) => {
      document.getElementById("typeRadar").innerHTML += `<option value="${type}">${type}</option>`;
    });
    
    
    choix.addEventListener('change', ()=>{
        marqueursActuels.forEach((marker) => marker.remove());
      marqueursActuels = [];

      
        const valeurChoix = choix.value;
      if (!valeurChoix) {
        return;
      }
    const radarEtd = data.filter(obj => obj["Type de radar"] === valeurChoix);


    radarEtd.forEach((radar) => {
    const latitude = Number(radar.Latitude);
    const longitude = Number(radar.Longitude);
     const popup = new maplibregl.Popup({ offset: 25 }).setHTML(`
      <strong>Radar n°${radar["Numero de radar"]}</strong><br>
      Date de mise en service: ${radar["Date de mise-en-service"]}
      Type : ${radar["Type de radar"]}<br>
      VMA : ${radar.VMA} km/h
    `);
    const marker = new maplibregl.Marker({
    color: '#b11839' 
    })
    
    .setLngLat([longitude, latitude])
    .setPopup(popup)
    .addTo(map);
    marqueursActuels.push(marker);
    });
    });

    
  })


    

