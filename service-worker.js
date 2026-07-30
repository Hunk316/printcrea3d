const CACHE_NAME = "printcrea3d-v1";

const ARCHIVOS_CACHE = [

"./",

"./index.html",

"./manifest.json",

"./css/style.css",

"./js/app.js",

"./img/logo.png",

"./img/icon-192.png",

"./img/icon-512.png"

];

// Instalar y guardar los archivos

self.addEventListener(

"install",

evento => {

    evento.waitUntil(

        caches

        .open(
            CACHE_NAME
        )

        .then(

            cache =>

            cache.addAll(
                ARCHIVOS_CACHE
            )

        )

    );

    self.skipWaiting();

}

);

// Activar y eliminar cachés antiguos

self.addEventListener(

"activate",

evento => {

    evento.waitUntil(

        caches

        .keys()

        .then(

            nombres =>

            Promise.all(

                nombres

                .filter(

                    nombre =>

                    nombre !== CACHE_NAME

                )

                .map(

                    nombre =>

                    caches.delete(
                        nombre
                    )

                )

            )

        )

    );

    self.clients.claim();

}

);

// Usar primero los archivos guardados

self.addEventListener(

"fetch",

evento => {

    if(

        evento.request.method

        !==

        "GET"

    ){

        return;

    }


    evento.respondWith(

        caches

        .match(
            evento.request
        )

        .then(

            respuesta =>

            respuesta

            ||

            fetch(
                evento.request
            )

        )

    );

}

);
