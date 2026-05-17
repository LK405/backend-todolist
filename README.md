# Backend API - Node.js + Express

API REST sencilla para la gestión de tareas y objetivos con autenticación por token.

## 🛠️ Requisitos e Instalación

*   **Node.js**: El proyecto se creó con la versión **v24.12.0**.
*   **npm**: Gestor de paquetes incluido con Node.

1.  **Clonar y acceder**:  
    `cd backend`
2.  **Instalar dependencias**:  
    `npm install`
3.  **Iniciar el servidor**:  
    `npm start`

##  Autenticación

Todas las rutas requieren la siguiente cabecera (**Header**):

*   **Key:** `Authorization`
*   **Value:** `123456`

---

##  Endpoints Principales

###  Tareas (tasks)
*   **GET** `/getTasks`: Listar todas las tareas.
*   **POST** `/addTask`: Añadir una nueva tarea.  
    *(Body JSON: `name`, `description`, `duedate`)*
*   **DELETE** `/deleteTask/:id`: Eliminar una tarea por su ID.

###  Objetivos (goals)
*   **GET** `/getGoals`: Listar todos los objetivos.
*   **POST** `/addGoal`: Añadir un nuevo objetivo.  
    *(Body JSON: `name`, `description`, `duedate`)*
*   **DELETE** `/removeGoal/:id`: Eliminar un objetivo por su ID.

 

 