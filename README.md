# 📚 Proyecto: Seguimiento de Hábitos de Lectura

CRUD Full Stack – JavaScript Vanilla + NestJS + MongoDB + HTML Dinámico

## 📌 Descripción General

Este proyecto es una aplicación full-stack para **registrar, consultar, actualizar y eliminar hábitos de lectura**, utilizando un backend creado con **NestJS + MongoDB Atlas** y un frontend con **JavaScript Vanilla + HTML dinámico**.

El sistema permite administrar información de libros como:

* 📖 Título
* ✍️ Autor
* 📅 Fecha inicio
* 📅 Fecha fin
* ⭐ Calificación
* 📊 Progreso de lectura
* 📚 Recomendaciones básicas

Se desarrolló con el objetivo de practicar:

* CRUD completo
* Promesas en JavaScript (falta completar las promesas)
* Fetch API
* MongoDB Atlas
* HTML/CSS dinámico
* Consumo de API desde frontend
* Publicación en Netlify (aun falta publicarlo ) 

---

## 🎯 Objetivo del Proyecto

Construir una aplicación CRUD funcional utilizando **tecnologías modernas** y aplicando los conceptos de **Promises**, asincronía y consumo de APIs, con una arquitectura profesional y lista para producción.

---

## 📑 Índice

1. Descripción
2. Tecnologías usadas
3. Arquitectura del proyecto
4. Instalación y ejecución
5. Endpoints del backend
6. Ejemplos de consumo (Fetch API)
7. Publicación en Netlify
8. Conclusiones

---

## 🧩 Tecnologías Usadas

### 🟪 **Backend**

* NestJS
* Express
* TypeScript
* Mongoose
* MongoDB Atlas
* Node.js
* Promises / Async–Await

### 🟦 **Frontend**

* JavaScript Vanilla
* HTML dinámico
* CSS
* Fetch API

### 🟩 **Infraestructura**

* Git + GitHub
* Netlify (para publicar frontend)

---

## 🏗 Arquitectura del Proyecto

```
proyecto-habitos/
│
├── backend-habitos/      # API NestJS (CRUD)
│   ├── src/
│   │   ├── libros/       # Módulo CRUD de libros
│   │   ├── app.module.ts
│   │   ├── main.ts
│   │
│   ├── package.json
│   └── ...
│
├── frontend/             # Interfaz HTML + JS
│   ├── index.html
│   ├── src/main.js       # Lógica del frontend
│   ├── src/style.css
│
└── .gitignore
```

---

## ⚙️ Instalación y Ejecución

### 🟪 1. Backend NestJS

1. Instalar dependencias:

```bash
cd backend-habitos
npm install
```

2. Ejecutar servidor:

```bash
npm run start:dev
```

3. El backend corre en:

```
http://localhost:3000
```

---

### 🟦 2. Frontend

Solo abre el archivo:

```
frontend/index.html
```

(En producción se publicará en Netlify)

---

## 🔥 Endpoints del Backend

### 📌 Obtener todos los libros

```
GET /libros
```

### 📌 Crear un libro

```
POST /libros
```

### 📌 Actualizar un libro

```
PUT /libros/:id
```

### 📌 Eliminar un libro

```
DELETE /libros/:id
```

---

## 📡 Ejemplo de consumo con Fetch API (Frontend)

### Crear libro

```js
fetch("http://localhost:3000/libros", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    titulo: "Hábitos Atómicos",
    autor: "James Clear",
    fechaInicio: "2024-01-10",
    fechaFin: "2024-01-20",
    calificacion: 5
  })
})
.then(r => r.json())
.then(data => console.log("Libro creado:", data));
```

---

## 🚀 Publicación en Netlify (aun no se a publicado )

Cuando el frontend esté terminado:

1. Entras a Netlify
2. “Deploy site”
3. Subes toda la carpeta **frontend**
4. Esperas a que genere el enlace

---

## 📝 Conclusiones

✔ Se logró crear un CRUD funcional utilizando tecnologías modernas
✔ Se implementó el uso de promesas y Fetch API (en proceso )
✔ NestJS permitió estructurar un backend profesional (aun no se a publicado )
✔ MongoDB Atlas ofreció una base de datos en la nube sencilla de integrar
✔ El código quedó listo para escalar y agregar más funciones
✔ Proyecto ideal para exposición de 10/10

---

## 👥 Autores

* **Danile**
* **Ary** 

---
