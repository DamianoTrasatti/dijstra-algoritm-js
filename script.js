let raggioNodi = 20;

// disegna il cerchio e scrive al suo interno il numero
function disegnaNodo(arrayNodo) {
    // Cerchio
    cnt.beginPath();
    cnt.arc(arrayNodo.x_nodo, arrayNodo.y_nodo, raggioNodi, 0, 2 * Math.PI); // x del centro, y del centro, raggio, angolo di partenza in radianti, angolo di arrivo in radianti
    cnt.fillStyle = "#ffbaba";
    cnt.fill();
    cnt.lineWidth = 2;
    cnt.strokeStyle = "#000";
    cnt.stroke();

    // Testo all'interno del cerchio
    cnt.fillStyle = "#000";
    cnt.font = "20px Arial";
    cnt.textAlign = "center";
    cnt.textBaseline = "middle"; // Vertically center the text
    cnt.fillText(arrayNodo.nome_nodo, arrayNodo.x_nodo, arrayNodo.y_nodo);
}

// disegna la punta della freccia in xArrivo, yArrivo
function disegnaPuntaFreccia(xArrivo, yArrivo, grandezza, angolo, angoloFreccia) {
    cnt.moveTo(xArrivo, yArrivo);
    cnt.lineTo(
        xArrivo - grandezza * Math.cos(angolo - angoloFreccia),
        yArrivo - grandezza * Math.sin(angolo - angoloFreccia)
    );

    cnt.moveTo(xArrivo, yArrivo);
    cnt.lineTo(
        xArrivo - grandezza * Math.cos(angolo + angoloFreccia),
        yArrivo - grandezza * Math.sin(angolo + angoloFreccia)
    );
}


// disegna l'arco che parte dal nodo "da" e arriva al nodo "a"
function disegnaArco(arrayArco) {
    let x1 = nodi[arrayArco.da].x_nodo;
    let y1 = nodi[arrayArco.da].y_nodo;
    let x2 = nodi[arrayArco.a].x_nodo;
    let y2 = nodi[arrayArco.a].y_nodo;

    // calcola l'angolo della linea tra i due nodi
    let angolo = Math.atan2(y2 - y1, x2 - x1);
    let angoloFreccia = Math.PI / 4; // 45 gradi
    let grandezza = 12;

    // punto di controllo: centro della linea spostato di 40px perpendicolarmente
    let xMedio = (x1 + x2) / 2 + 40 * Math.cos(angolo - Math.PI / 2);
    let yMedio = (y1 + y2) / 2 + 40 * Math.sin(angolo - Math.PI / 2);

    // coordinate di partenza: bordo del cerchio di partenza
    let xPartenza = x1 + raggioNodi * Math.cos(angolo);
    let yPartenza = y1 + raggioNodi * Math.sin(angolo);

    // coordinate di arrivo: bordo del cerchio di arrivo
    let xArrivo = x2 - raggioNodi * Math.cos(angolo);
    let yArrivo = y2 - raggioNodi * Math.sin(angolo);

    // disegna la curva
    cnt.beginPath();
    cnt.moveTo(xPartenza, yPartenza);
    cnt.quadraticCurveTo(xMedio, yMedio, xArrivo, yArrivo);

    // l'angolo della freccia va ricalcolato sulla direzione finale della curva
    let angoloFinale = Math.atan2(yArrivo - yMedio, xArrivo - xMedio);
    disegnaPuntaFreccia(xArrivo, yArrivo, grandezza, angoloFinale, angoloFreccia);

    cnt.lineWidth = 2;
    cnt.strokeStyle = "#000";
    cnt.stroke();

    // scrivi il peso al centro della curva
    // scriverePesoArco(arrayArco.peso, xPartenza, yPartenza, xMedio, yMedio);
    scriverePesoArco(arrayArco.peso, xMedio, yMedio, angolo);
}

function scriverePesoArco(peso, xMedio, yMedio, angolo) {
    let offset = -10; // distanza dal arco in pixel

    // sposta il testo perpendicolarmente all'arco
    let xTesto = xMedio + offset * Math.cos(angolo - Math.PI / 2);
    let yTesto = yMedio + offset * Math.sin(angolo - Math.PI / 2);

    cnt.fillStyle = "red";
    cnt.font = "16px Arial";
    cnt.textAlign = "center";
    cnt.textBaseline = "middle";
    cnt.fillText(peso, xTesto, yTesto);
}

// aggiunge un nood all'array dei nodi e chiama la funzione per disegnarlo
function aggiungiNodoArray(x, y) {
    nodi.push(
        {
            x_nodo: x,
            y_nodo: y,
            nome_nodo: (nodi.length + 1)
        }
    );

    disegnaNodo(nodi[nodi.length - 1])
}

// aggiunge un arco all'array degli archi e chiama la funzione per disegnarlo
function aggiungiArcoArray(indice, peso) {
    // vediamo se ce gia un arco su questi due punti e se si lo modifichiamo
    let i;
    let arcoPresente = cercaArco(nodoSelezionato, indice);

    if (arcoPresente >= 0) {
        // è stato trovato un arco quindi dobbiamo sovrascrivere il peso
        archi[arcoPresente].da = nodoSelezionato
        archi[arcoPresente].a = indice;
        archi[arcoPresente].peso = peso;

        // aggiorno
        cancellaTutto();
        disegnaTutto();
    } else {
        // non è stato trovato un arco quindi dobbiamo crearlo
        archi.push({
            da: nodoSelezionato,
            a: indice,
            peso: peso
        });
    }


    disegnaArco(archi[archi.length - 1])
}

// cerca un nodo data la x e la y se lo trova restituisce lindice del nodo all'interno del'array altrimenti -1
function cercaNodo(x, y) {
    let i;
    let indice = -1;

    for (i = 0; i < nodi.length; i++)
        if (nodi[i].x_nodo - raggioNodi <= x && nodi[i].x_nodo + raggioNodi >= x)
            if (nodi[i].y_nodo - raggioNodi <= y && nodi[i].y_nodo + raggioNodi >= y)
                indice = i;

    return indice;
}

// cerca un arco dato il nodo di partenza e il nodo di arrivo se lo trova restituisce l'indice del'arco nell'array degli archi altrimenti restituisce -1
function cercaArco(da, a) {
    let i;
    let indice = -1;

    for (i = 0; i < archi.length; i++) {
        if (archi[i].da == da && archi[i].a == a)
            indice = i;
    }

    return indice;
}

// elimina un nodo dato l'indice 
function eliminaNodo(indice) {
    console.log("Lunghezza array prima di eliminare: " + nodi.length)
    nodi.splice(indice, 1);
    console.log("Lunghezza array dopo avver eliminato: " + nodi.length)

    // modificare il nome di tutti i nodi successivi
    let i;
    for (i = 0; i < nodi.length; i++)
        nodi[i].nome_nodo = i + 1;

    // quando elimino un nodo devo eliminare anche gli archi collegati a quel nodo
    for (i = 0; i < archi.length; i++)
        if (archi[i].da == indice || archi[i].a == indice) {
            archi.splice(i, 1);
            i--;
        }

    // aggiorna gli indici degli archi rimasti
    for (i = 0; i < archi.length; i++) {
        if (archi[i].da > indice)
            archi[i].da--;
        if (archi[i].a > indice)
            archi[i].a--;
    }

    // cancellare tutto
    cancellaTutto();

    // riscrivere i nodi che abbiamo nell'array
    disegnaTutto();
}

function eliminaArco(indiceA) {
    let i;

    for (i = 0; i < archi.length; i++)
        if (archi[i].da == nodoSelezionato && archi[i].a == indiceA) {
            archi.splice(i, 1)
            i--;
            nodoSelezionato = null
        }

    cancellaTutto();
    disegnaTutto();
}

function resettaTutto() {
    nodi = [];
    archi = [];
    nodoSelezionato = null;

    cancellaTutto();
}

function cancellaTutto() {
    cnt.clearRect(0, 0, canvas.width, canvas.height);
}

function disegnaTutto() {
    let i;

    // disegna tutti i nodi
    for (i = 0; i < nodi.length; i++)
        disegnaNodo(nodi[i]);

    // disegna tutti gli archi
    for (i = 0; i < archi.length; i++)
        disegnaArco(archi[i]);
}


function resettaTutto() {
    nodi = [];
    archi = [];
    cnt.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById("risultato_costo").innerText = "";
    document.getElementById("risultato_precedenti_1").innerText = "";
}

/*
function caricaGrafo5Nodi() {
    resettaTutto();
    nodi = [
        { x: 100, y: 100, n: 1 },
        { x: 200, y: 50, n: 2 },
        { x: 200, y: 150, n: 3 },
        { x: 300, y: 50, n: 4 },
        { x: 300, y: 150, n: 5 }
    ];

    archi = [
        { da: 0, a: 1, p: 4 },
        { da: 0, a: 2, p: 2 },
        { da: 1, a: 3, p: 5 },
        { da: 2, a: 1, p: 1 },
        { da: 2, a: 4, p: 8 },
        { da: 3, a: 4, p: 2 },
        { da: 1, a: 4, p: 6 }
    ];
    disegnaTutto();
}
function caricaGrafo10Nodi() {
    resettaTutto();
    // nodi e archi semplificati
    nodi = [
        { x: 50, y: 50, n: 1 },
        { x: 120, y: 80, n: 2 },
        { x: 120, y: 20, n: 3 },
        { x: 200, y: 50, n: 4 },
        { x: 200, y: 100, n: 5 },
        { x: 280, y: 50, n: 6 },
        { x: 280, y: 100, n: 7 },
        { x: 350, y: 50, n: 8 },
        { x: 350, y: 100, n: 9 },
        { x: 400, y: 75, n: 10 }
    ];

    archi = [
        { da: 0, a: 1, p: 3 },
        { da: 0, a: 2, p: 7 },
        { da: 1, a: 3, p: 2 },
        { da: 2, a: 4, p: 5 },
        { da: 3, a: 5, p: 6 },
        { da: 4, a: 5, p: 1 },
        { da: 5, a: 6, p: 4 },
        { da: 6, a: 7, p: 2 },
        { da: 7, a: 8, p: 3 }
    ];
    disegnaTutto();
}

function disegnaTutto() {
    cnt.clearRect(0, 0, canvas.width, canvas.height);
    for (let a of archi) {
        cnt.strokeStyle = "#00ff88";
        cnt.beginPath();
        cnt.moveTo(nodi[a.da].x, nodi[a.da].y); 
        cnt.lineTo(nodi[a.a].x, nodi[a.a].y); 
        cnt.stroke();
    }
    
    for (let n of nodi) { 
        cnt.fillStyle = "#161616"; 
        cnt.strokeStyle = "#00ff88"; 
        cnt.beginPath(); 
        cnt.arc(n.x, n.y, 15, 0, 2 * Math.PI); 
        cnt.fill(); 
        cnt.stroke(); 
        cnt.fillStyle = "#00ff88"; 
        cnt.fillText(n.n, n.x - 4, n.y + 4); 
    }
}

function avviaDijkstra() { 
    alert("Calcolo Dijkstra (implementazione qui)"); 
}
*/