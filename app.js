
const http = require('http');

const servidor = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Hola Mundo</title>

            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }

                body {
                    font-family: Arial, sans-serif;
                    background: linear-gradient(135deg, #e9ddf7, #f8e9f2);
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 20px;
                }

                .tarjeta {
                    background: white;
                    padding: 45px 35px;
                    border-radius: 20px;
                    max-width: 450px;
                    width: 100%;
                    text-align: center;
                    box-shadow: 0 10px 30px rgba(80, 50, 100, 0.12);
                }

                .etiqueta {
                    color: #8060b5;
                    font-size: 12px;
                    font-weight: bold;
                    letter-spacing: 2px;
                    margin-bottom: 25px;
                }

                h1 {
                    color: #553c83;
                    font-size: 36px;
                    margin-bottom: 15px;
                }

                p {
                    color: #777080;
                    line-height: 1.7;
                    margin-bottom: 25px;
                }

                .mensaje {
                    background: #8060b5;
                    color: white;
                    padding: 15px;
                    border-radius: 10px;
                    font-weight: bold;
                }

                footer {
                    color: #a398b2;
                    font-size: 12px;
                    margin-top: 25px;
                }
            </style>
        </head>

        <body>
            <div class="tarjeta">
                <div class="etiqueta">MI PRIMER PROYECTO CON DOCKER</div>

                <h1>¡Hola Mundo! ;) </h1>

                <p>
                    Bienvenido a mi aplicación web.
                    Esta página fue creada con Node.js y está
                    ejecutándose dentro de un contenedor Docker.
                </p>

                <div class="mensaje">
                    ¡Mi experiencia con Docker!
                </div>

                <footer>Desarrollado por Ruby ♡</footer>
            </div>
        </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3000;

servidor.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
