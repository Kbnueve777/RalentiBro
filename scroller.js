document.addEventListener("DOMContentLoaded", () => {
    console.log("scroller.js est entièrement chargé.");

    //Change la légende lors du drag du scroller
    //reprise d'une fonction réalisée lors de la nuit de l'info

    const scroller = document.querySelector('.scroller')

    const flecheLeft = document.querySelector('.fleche-gauche')
    const flecheRight = document.querySelector('.fleche-droite')

    let position = 0
    let verrou = 0
    let start


    changeLegende ()

    scroller.addEventListener('pointerdown', (e) => {
        scroller.setPointerCapture(e.pointerId);
        console.log(`le départ est ${e.clientX}`)
        console.log(scroller.style.justifyContent)
        start = e.clientX

    });

    scroller.addEventListener('pointermove', (e) => {
        if (!scroller.hasPointerCapture(e.pointerId)) return;



        if (verrou == 0) {
            console.log('position', position)
            console.log('verrou', verrou)
            const delta = e.clientX - start;
            console.log(delta)

            if (position == 0) {
                if (delta > 0) {
                    scroller.style.justifyContent = 'flex-end'
                    position = 1
                }
            }

            else {
                if (position == 1) {
                    if (delta < 0) {
                        scroller.style.justifyContent = "flex-start";
                        position = 0
                    }
                }

            }
            start = e.clientX
            setTimeout(function () {
                verrou = 0
            }, 500)
            verrou = 1
        }
        changeLegende ()
    });

    flecheLeft.addEventListener('click', () => {
        if (position == 1) {
            scroller.style.justifyContent = 'flex-start'
            position = 0
            changeLegende ()
        }
    })

    flecheRight.addEventListener('click', () => {
        if (position == 0) {
            scroller.style.justifyContent = 'flex-end'
            position = 1
            changeLegende ()
        }
    })

    function changeLegende (){
        const principaux = document.querySelector(".principaux")
        const autres = document.querySelector(".autres")

        if (position == 0){
            principaux.style.display = "block"
            autres.style.display = "none"
        } else {
            autres.style.display = "block"
            principaux.style.display = "none"
        }
    }
});