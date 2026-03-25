function dijkstra() {

    let arrivo = parseInt(document.getElementById("arrivo").value);
    let partenza = parseInt(document.getElementById("partenza").value);

    let costi = [];
    let esaminati = [];
    let precedenti = [];

    let costo = 0;

    let i;
    for (i = 0; i < nodi.length; i++) {
        costi[i] = Infinity;
        esaminati[i] = false;
        precedenti[i] = []; // array
    }

    costi[partenza - 1] = 0;

    // --- ALGORITMO ---
    let nodoCorrente;

    do{

        nodoCorrente = -1;
        let costoMinimo = Infinity;

        for (i = 0; i < nodi.length; i++) {
            if (!esaminati[i] && costi[i] < costoMinimo) {
                nodoCorrente = i;
                costoMinimo = costi[i];
                console.log("iterazione: " + i + " nodo corrente = " + (nodoCorrente + 1))
            }
        }

        if (nodoCorrente === -1 || costi[nodoCorrente] === Infinity) {
            alert("Percorso non completo dal nodo: " + partenza + " al nodo: " + arrivo);
            return;
        }

        costo = costi[nodoCorrente];
        console.log("Aggiornamento costo: " + costo)

        // esaminiamo gli archi
        for (i = 0; i < archi.length; i++) {
            if (archi[i].da == nodoCorrente) {
                let nuovoCosto = archi[i].peso + costo;
                if (nuovoCosto < costi[archi[i].a]) {
                    costi[archi[i].a] = nuovoCosto;
                    // precedenti è un array di array
                    precedenti[archi[i].a] = [nodoCorrente];
                }
                else if (nuovoCosto == costi[archi[i].a]) {
                    // percorso doppio
                    precedenti[archi[i].a].push(nodoCorrente);
                }
            }
        }

        esaminati[nodoCorrente] = true;
    } while (nodoCorrente != (arrivo-1));

    // --- OUTPUT COSTO ---
    console.log("Costo per arrivare al nodo " + arrivo + ": " + costi[arrivo - 1]);

    let risultato = document.getElementById("risultato_costo");

    if (risultato.innerHTML == "") {
        document.getElementById("risultato_costo").innerHTML = costi[arrivo - 1];
    }

    // pulisco
    document.getElementById("risultato_altri_percorsi").innerHTML = "";

    // stampo
    stampaPercorsi(arrivo - 1, partenza, precedenti, []);
}

function stampaPercorsi(nodo, partenza, precedenti, percorso) {

    // aggiungo nodo corrente
    percorso.push(nodo + 1);

    // CONDIZIONE DI USCITA
    if (nodo === partenza - 1) {
        let finale = [];

        // inversione manuale (più chiaro)
        for (let i = percorso.length - 1; i >= 0; i--) {
            finale.push(percorso[i]);
        }

        document.getElementById("altri_percorsi").innerHTML +=
            `<br>Percorso: ${finale.join(" → ")}`;

        return;
    }

    // per ogni precedente continuo il percorso
    let i;
    for (i=0; i<precedenti[nodo].length; i++) {
        let prev = precedenti[nodo][i]; // grazie a questo si aggiorna il nodo del quale trovare il precedente

        // copia del percorso. in js gli array sono puntatori e se lo modifico lo modifico per tutti
        /**
        PERCHE:
            se non facciamo cosi mettiamo il caso che i precedenti del nodo 5 siano il nodo numero 2 e 3 
            il risultato finale sarebbe 5, 2, 1, 3, 1 
            finisce il percorso e poi ne scrive un altro. invece cosi mandando sempre una copia dell'array siamo sicuri che non si vanno a mischiare
         */
        let j, percorsoCopia = [];
        for (j=0; j<percorso.length; j++)
            percorsoCopia[j] = percorso[j];
        
        stampaPercorsi(prev, partenza, precedenti, percorsoCopia);
    }
}

/*
if (isNaN(partenza) || isNaN(arrivo)) {
    alert("Inserisci dei numeri validi!");
    return;
}
if (partenza < 1 || partenza > nodi.length) {
    alert("Nodo di partenza non esiste!");
    return;
}
if (arrivo < 1 || arrivo > nodi.length) {
    alert("Nodo di arrivo non esiste!");
    return;
}
if (partenza === arrivo) {
    alert("Partenza e arrivo sono uguali!");
    return;
}
if (nodi.length === 0) {
    alert("Non ci sono nodi nel grafo!");
    return;
}
 */