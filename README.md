# Hola Mundo con Docker y GitHub Actions

## Descripción

Este proyecto consiste en una aplicación web sencilla que muestra un mensaje de Hola Mundo. Fue desarrollado utilizando Node.js y Docker, con el propósito de practicar la creación de imágenes y la automatización de procesos mediante GitHub Actions.

## Tecnologías utilizadas

- **Node.js:** para desarrollar el servidor de la aplicación.
- **Docker:** para crear y ejecutar la imagen de la aplicación.
- **Git y GitHub:** para controlar versiones y almacenar el código.
- **GitHub Actions:** para automatizar la construcción y publicación de la imagen.
- **Docker Hub:** para almacenar la imagen Docker.

## Estructura del proyecto

```text
Practica-Hola-Mundo-Docker/
│
├── .github/
│   └── workflows/
│       └── docker.yml
│
├── app.js
├── Dockerfile
└── README.md
```

## Ejecutar la aplicación localmente

Primero, instalar Node.js y abrir una terminal dentro de la carpeta del proyecto.

Ejecutar el siguiente comando para iniciar la aplicación:

```bash
node app.js
```

Luego, abrir el navegador y visitar:

http://localhost:3000

## Ejecutar con Docker

Construir la imagen:

```bash
docker build -t hola-mundo .
```

Ejecutar el contenedor:

```bash
docker run -d -p 3000:3000 --name hola-mundo-app hola-mundo
```

Abrir en el navegador:

http://localhost:3000

## Automatización con GitHub Actions

El proyecto utiliza un flujo de trabajo de GitHub Actions que se ejecuta cuando se realizan cambios en la rama `main`.

Este proceso permite:

1. Obtener el código del repositorio.
2. Iniciar sesión en Docker Hub.
3. Construir la imagen Docker.
4. Publicar automáticamente la imagen en Docker Hub.

## Imagen en Docker Hub

https://hub.docker.com/r/rubymartinez/hola-mundo

## Autor

Ruby Martínez