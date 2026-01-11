7. ✍️ Generador de Contenido SEO con IA Regenerativa

📋 Descripción del Proyecto

Este proyecto es una herramienta de automatización de marketing de contenidos que utiliza la IA regenerativa para crear artículos, descripciones de productos o posts de blog optimizados para SEO (Search Engine Optimization).
El objetivo es demostrar cómo la IA puede ser aplicada para resolver problemas de negocio de alto valor, generando output estructurado y relevante a partir de una simple entrada de palabras clave.

✨ Funcionalidad Clave

1)  Entrada de Palabras Clave: Interfaz de usuario simple para que el usuario introduzca el tema y las palabras clave objetivo.
2)  Generación Estructurada: El sistema genera un contenido completo que incluye:
    1) Título optimizado.
    2) Introducción atractiva.
    3) 3-4 Puntos clave (con formato de lista o subtítulos).
    4) Conclusión con Call-to-Action (CTA).
3) Optimización SEO: El prompt del LLM está diseñado para incluir las palabras clave de forma natural y seguir una estructura de contenido amigable para SEO.

🛠️ Pila Tecnológica

| Componente           | Tecnología                           | Propósito                                                                               |
| :------------------- | :----------------------------------- | :-------------------------------------------------------------------------------------- |
| **Generación de IA** | `Python` + `DeepSeek` / `Transformers` | Manejo de la lógica de *prompting* y la generación de texto.                            |
| **API de Servicio**  | `Node.js` + `Express.js`             | Sirve como *gateway* para que el *frontend* se comunique con el servicio de Python.     |
| **Frontend**         | `React` + `TypeScript`               | Interfaz de usuario para la entrada de datos y la visualización del contenido generado. |
| **Comunicación**     | `RESTful API`                        | Conexión entre el *frontend* (React) y el *backend* (Node.js/Python).                   |

⚙️ Instalación y Uso

1) Configuración de Entorno: Establecer la DEEPSEEK_API_KEY y las variables de entorno para el servidor de Python.

2) Instalar Dependencias de Python:

# En el directorio del servicio de Python
pip install -r requirements.txt

3) Iniciar los Servicios:

# Iniciar el servicio de Python (ej. con Flask o FastAPI)
python app.py
# Iniciar el servidor de Node.js y el frontend
npm run start:fullstack



-------------------------------------------------------

# Iniciar AI Service (Port 8000):

cd ai-service

# Si tienes problemas con pip, usa el instalador de usuario

~/.local/bin/uvicorn app:app --host 0.0.0.0 --port 8000
Nota: Instale las dependencias con --user --break-system-packages debido a las restricciones del entorno.

#  Iniciar Gateway (Port 3000):

cd gateway
node index.js

# Iniciar Frontend (Port 5173):

cd frontend
npm run dev



