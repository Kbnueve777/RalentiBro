import * as d3 from "https://cdn.jsdelivr.net/npm/d3@7/+esm";

const recetteGraphique = document.querySelector(".graphiqueRecette");

let width = recetteGraphique.clientWidth || window.innerWidth;
let height = width < 768 ? 650 : 620;
let padding = width < 768 ? [35, 20, 50, 72] : [45, 35, 58, 88]; // [haut, droite, bas, gauche]

const svg = d3.create('svg')
    .attr('width', '100%')
    .attr('height', height)
    .attr('viewBox', `0 0 ${width} ${height}`)
    .style('display', 'block');

const defs = svg.append('defs');

const gradient = defs.append('linearGradient')
    .attr('id', 'areaGradient')
    .attr('x1', '0%')
    .attr('y1', '0%')
    .attr('x2', '0%')
    .attr('y2', '100%');

gradient.append('stop')
    .attr('offset', '0%')
    .attr('stop-color', '#ffffff')
    .attr('stop-opacity', 0.35);

gradient.append('stop')
    .attr('offset', '100%')
    .attr('stop-color', '#ffffff')
    .attr('stop-opacity', 0.0);

const gAxesX = svg.append('g').attr('class', 'axis');
const gAxesY = svg.append('g').attr('class', 'axis');


const areaPath = svg.append('path')
    .attr('class', 'area')
    .attr('fill', 'url(#areaGradient)');
const pointsGroup = svg.append('g').attr('class', 'points');

const data = await d3.json("recetteRadar.json");
const [minDate, maxDate] = d3.extent(data, d => Number(d.date));


// 1. Ajouter le SVG au conteneur
recetteGraphique.appendChild(svg.node());

// 2. Créer et placer la barre de curseurs juste au-dessus du SVG
const filtreContainer = document.createElement("div");
const step = 5;
const maxRange = minDate + Math.ceil((maxDate - minDate) / step) * step;

filtreContainer.innerHTML = `
  <div class="filtre-labels">
    <span>Période : <strong id="label-periode">${minDate} – ${maxDate}</strong></span>
  </div>
  <div class="range-double">
    <input type="range" id="range-debut" min="${minDate}" max="${maxRange}" step="${step}" value="${minDate}">
    <input type="range" id="range-fin" min="${minDate}" max="${maxRange}" step="${step}" value="${maxRange}">
  </div>
`;
recetteGraphique.appendChild(filtreContainer, svg.node());

// 3. Créer le tooltip
const tooltip = document.createElement("div");
tooltip.className = "tooltip-radar";
recetteGraphique.appendChild(tooltip);

function formaterMontant(val) {
    return Number(val).toLocaleString("fr-FR") + " €";
}

function cacherTooltip() {
    tooltip.style.opacity = "0";
}

let x = d3.scaleLinear([minDate - 0.5, maxDate + 0.3], [padding[3], width - padding[1]]);
let y = d3.scaleLinear([0, 1], [height - padding[2], padding[0]]);

function afficherTooltipSurPoint(d) {
    const svgEl = svg.node();
    const svgRect = svgEl.getBoundingClientRect();
    const containerRect = recetteGraphique.getBoundingClientRect();

    const cxSvg = x(Number(d.date));
    const cySvg = y(Number(d["Recette des radars"]));

    const scaleX = svgRect.width / width;
    const scaleY = svgRect.height / height;

    const leftPx = (svgRect.left - containerRect.left) + cxSvg * scaleX;
    const topPx = (svgRect.top - containerRect.top) + cySvg * scaleY;

    tooltip.classList.toggle("a-gauche", cxSvg > width * 0.75);

    tooltip.innerHTML = `
        <strong>Année ${d.date}</strong>
        <span>${formaterMontant(d["Recette des radars"])}</span>
    `;
    tooltip.style.left = `${leftPx}px`;
    tooltip.style.top = `${topPx}px`;
    tooltip.style.opacity = "1";
}

function render(dataFiltree) {
    cacherTooltip();

    svg
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`);

    const [dMin, dMax] = d3.extent(dataFiltree, d => Number(d.date));
    const [, rMax] = d3.extent(dataFiltree, d => Number(d["Recette des radars"]));

    x = d3.scaleLinear([dMin - 0.5, dMax + 0.3], [padding[3], width - padding[1]]);
    y = d3.scaleLinear([0, rMax || 1], [height - padding[2], padding[0]]).nice();

    const espacementLabels = width < 768 ? 6 : 10;

    const yAxis = d3.axisLeft(y)
        .tickPadding(espacementLabels)
        .tickFormat(v => {
            if (v == 0) return '0';
            if (v >= 1_000_000_000) {
                const str = v.toString();
                const milliards = str.slice(0, -9);
                const dixiemes = str.slice(-9, -8);
                return dixiemes && dixiemes !== '0'
                    ? `${milliards}.${dixiemes}Md`
                    : `${milliards}Md`;
            }
            return v.toString().slice(0, -6) + 'M';
        });


    const toutesLesAnnees = dataFiltree.map(d => Number(d.date));

    let pas = 0;
    if (width >= 1350) {
        pas = 1;
    } else if (width >= 768) {
        pas = 5;
    }
     else if (width >= 100) {
        pas = 7;
    }

    const ticksX = toutesLesAnnees.filter((_, index) => index % pas === 0);

    const xAxis = d3.axisBottom(x)
        .tickValues(ticksX)
        .tickPadding(espacementLabels)
        .tickFormat(d => d.toString());

    gAxesX
        .attr('transform', `translate(0, ${y.range()[0]})`)
        .call(xAxis);

    gAxesY
        .attr('transform', `translate(${x.range()[0]}, 0)`)
        .call(yAxis);


    svg.selectAll('.axis text')
        .style('font-size', width < 768 ? '14px' : '18px');

    areaPath.attr('d', d3.area()
        .y0(y.range()[0])
        .y1(d => y(Number(d["Recette des radars"])))
        .x(d => x(Number(d.date)))(dataFiltree)
    );

    pointsGroup.selectAll('circle.point')
        .data(dataFiltree, d => Number(d.date))
        .join('circle')
        .attr('class', 'point')
        .attr('r', width < 768 ? 6 : 10)
        .attr('fill', 'blue')
        .attr('cx', d => x(Number(d.date)))
        .attr('cy', d => y(Number(d["Recette des radars"])))
        .on('mouseenter', function (event, d) {
            afficherTooltipSurPoint(d);
        })
        .on('mouseleave', function () {
            cacherTooltip();
        });
}

const rangeDebut = filtreContainer.querySelector("#range-debut");
const rangeFin = filtreContainer.querySelector("#range-fin");
const labelPeriode = filtreContainer.querySelector("#label-periode");

let dataCourante = data;

function mettreAJourFiltre() {
    let debut = Number(rangeDebut.value);
    let fin = Math.min(Number(rangeFin.value), maxDate);

    if (debut > fin) {
        [debut, fin] = [fin, debut];
    }

    labelPeriode.textContent = `${debut} – ${fin}`;

    dataCourante = data.filter(d => {
        const annee = Number(d.date);
        return annee >= debut && annee <= fin;
    });

    render(dataCourante);
}

const resizeObserver = new ResizeObserver((entries) => {
    for (const entry of entries) {
        const nouvelleLargeur = Math.round(entry.contentRect.width);
        if (nouvelleLargeur > 0 && nouvelleLargeur !== width) {
            width = nouvelleLargeur;
            height = width < 768 ? 650 : 620;
            padding = width < 768 ? [35, 20, 50, 72] : [45, 35, 58, 88];
            render(dataCourante);
        }
    }
});

resizeObserver.observe(recetteGraphique);

rangeDebut.addEventListener("input", mettreAJourFiltre);
rangeFin.addEventListener("input", mettreAJourFiltre);

// Premier affichage complet
render(data);