# 🔐 Generador de Contraseñas Seguras

Un generador de contraseñas moderno y seguro desarrollado con HTML, CSS y JavaScript. Crea contraseñas robustas con opciones personalizables y una interfaz intuitiva.

![Generador de Contraseñas](https://img.shields.io/badge/Versi%C3%B3n-2.0-blue) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Características

### 🎯 Funcionalidades Principales
- **Generación Segura**: Utiliza `crypto.getRandomValues()` para máxima aleatoriedad
- **Configuración Flexible**: Longitud de 8 a 50 caracteres
- **Múltiples Contraseñas**: Genera de 1 a 10 contraseñas simultáneamente
- **Tipos de Caracteres Personalizables**:
  - ✅ Mayúsculas (A-Z)
  - ✅ Minúsculas (a-z)
  - ✅ Números (0-9)
  - ✅ Símbolos (!@#$%^&*...)

### 🛡️ Seguridad
- **Validación de Complejidad**: Garantiza que cada contraseña cumpla todos los requisitos seleccionados
- **Indicador de Fortaleza**: Evaluación visual de la robustez de cada contraseña
- **Generación Criptográficamente Segura**: No utiliza `Math.random()` básico

### 🎨 Interfaz de Usuario
- **Diseño Moderno**: Interfaz limpia con gradientes y efectos visuales
- **Responsive**: Adaptable a dispositivos móviles y escritorio
- **Copia Rápida**: Botón de copia con feedback visual
- **Animaciones Suaves**: Transiciones y efectos hover
- **Accesibilidad**: Diseño inclusivo con buena legibilidad

## 🚀 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere servidor web (funciona con `file://`)

### Instalación
1. **Clona o descarga** este repositorio:
   \`\`\`bash
   git clone https://github.com/rocioluque/generador-contraseñas.git
   cd generador-contraseñas
   \`\`\`

2. **Abre el archivo** `index.html` en tu navegador:
   - Doble clic en `index.html`, o
   - Arrastra el archivo al navegador, o
   - Usa un servidor local como Live Server

### Uso Básico
1. **Configura los parámetros**:
   - Ajusta la longitud con el slider (8-50 caracteres)
   - Selecciona la cantidad de contraseñas (1-10)
   - Marca los tipos de caracteres deseados

2. **Genera contraseñas**:
   - Haz clic en "Generar Contraseñas"
   - Las contraseñas aparecerán con su indicador de fortaleza

3. **Copia y usa**:
   - Haz clic en "Copiar" junto a cualquier contraseña
   - La contraseña se copiará al portapapeles

## 📁 Estructura del Proyecto

\`\`\`
generador-contraseñas/
├── index.html          # Estructura HTML principal
<br>
├── style.css           # Estilos y diseño responsive
<br>
├── script.js           # Lógica de generación y UI
<br>
├── README.md           # Documentación del proyecto
\`\`\`

## 🔧 Personalización

### Modificar Conjuntos de Caracteres
En `script.js`, puedes personalizar los caracteres disponibles:

\`\`\`javascript
this.characterSets = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz", 
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+-=[]{}|;:,.<>?" 
};
\`\`\`

### Cambiar Colores del Tema
En `style.css`, modifica las variables de color:

\`\`\`css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --success-color: #48bb78;
    --background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
\`\`\`

### Ajustar Algoritmo de Fortaleza
En el método `calculateStrength()` puedes modificar los criterios de evaluación:

\`\`\`javascript
// Personaliza los puntajes según tus criterios
if (password.length >= 12) score += 25;
if (/[a-z]/.test(password)) score += 15;
// ... más criterios
\`\`\`

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: 
  - Flexbox y Grid para layouts
  - Custom Properties (variables CSS)
  - Animaciones y transiciones
  - Media queries para responsive design
- **JavaScript ES6+**:
  - Clases y módulos
  - Async/await para operaciones asíncronas
  - Web Crypto API para generación segura
  - Clipboard API para funcionalidad de copia

## 🔒 Consideraciones de Seguridad

### ✅ Buenas Prácticas Implementadas
- Uso de `crypto.getRandomValues()` en lugar de `Math.random()`
- Validación de complejidad obligatoria
- No almacenamiento de contraseñas generadas
- Generación completamente del lado del cliente

### ⚠️ Recomendaciones de Uso
- **No reutilices contraseñas** entre diferentes servicios
- **Usa un gestor de contraseñas** para almacenar de forma segura
- **Cambia contraseñas comprometidas** inmediatamente

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si quieres mejorar este proyecto:

1. **Fork** el repositorio
2. **Crea una rama** para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. **Commit** tus cambios (`git commit -am 'Añade nueva funcionalidad'`)
4. **Push** a la rama (`git push origin feature/nueva-funcionalidad`)
5. **Abre un Pull Request**
