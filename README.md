# Gestión de Libros

Aplicación web tipo CRUD para administrar una colección de libros.

## Tecnologías utilizadas

- **Backend:** Python, Django 6, Django REST Framework, django-cors-headers
- **Frontend:** React 19, Vite, Axios
- **Base de datos:** SQLite (incluida con Django)
- **Estilos:** CSS personalizado con variables, Google Fonts (DM Sans, DM Serif Display)

## Funcionalidades

- Registrar nuevos libros con título, autor, género, año y precio
- Consultar la lista de libros registrados
- Editar información de un libro existente
- Eliminar libros de la colección
- Validación de campos en el formulario
- Mensajes de confirmación y error
- Diseño responsivo

## Instrucciones para ejecutar el proyecto

### Requisitos previos

- Python 3.12+
- Node.js 18+

### Backend

```bash
# Crear y activar entorno virtual
python -m venv venv --without-pip
venv\Scripts\Activate.ps1        # Windows
# source venv/bin/activate       # Mac/Linux

# Instalar pip y dependencias
python -m ensurepip --upgrade
pip install django djangorestframework django-cors-headers

# Correr migraciones e iniciar servidor
python manage.py migrate
python manage.py runserver
```

El backend estará disponible en `http://127.0.0.1:8000/api/libros/`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## Evidencias

![Vista principal](screenshots/vista-principal.png)
![Editar libro](screenshots/editar-libro.png)
![Validación](screenshots/validacion.png)
![Confirmar eliminación](screenshots/confirmar-eliminacion.png)

## Uso de Inteligencia Artificial

Se utilizó Claude (Anthropic) como apoyo para:

- Guía paso a paso en la configuración del entorno
- Generación del código base de componentes React
- Resolución de errores de configuración en Python 3.14 y CSS
- Generación del CSS con estilo minimalista profesional