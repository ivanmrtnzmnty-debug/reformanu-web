# Prompt para publicar la web automáticamente con Claude Code

## ANTES de empezar (1 sola vez)
1. Descarga la carpeta **PARA-PUBLICAR** (el botón de descarga del chat) y
   **extrae** el .zip en tu ordenador (por ejemplo en el Escritorio).
2. Abre **Claude Code** y sitúalo **dentro** de esa carpeta `PARA-PUBLICAR`
   (la que tiene `index.html`).
3. Copia el prompt de abajo (todo el recuadro) y pégalo en Claude Code. Pulsa Enter.
4. Cuando te pida iniciar sesión en GitHub o Vercel, hazlo en el navegador y vuelve.

---

## ⬇️ COPIA DESDE AQUÍ ⬇️

Eres mi asistente de despliegue. Quiero publicar online una web ESTÁTICA (HTML puro,
SIN framework y SIN compilación) usando GitHub y Vercel. Hazlo tú de principio a fin,
ejecutando los comandos por mí, y explícame en lenguaje sencillo cada vez que necesites
que yo haga algo (como iniciar sesión). MUY IMPORTANTE: NO uses Next.js ni ningún
framework; son archivos HTML normales y no hay que compilar nada.

Contexto:
- Me estás ejecutando dentro de la carpeta de la web. Debe contener "index.html" y una
  subcarpeta "img". Si NO es así, detente y avísame antes de seguir.
- En Vercel el framework es "Other" y NO hay comando de build.

Haz esto paso a paso, parándote cuando necesites algo de mí:

1) Comprueba que existe "index.html" en la carpeta actual. Si no existe, detente y avísame.

2) Comprueba si tengo instaladas: git, gh (GitHub CLI) y vercel (Vercel CLI).
   Si falta alguna, instálala:
   - Vercel CLI:  npm i -g vercel
   - GitHub CLI:  en macOS  ->  brew install gh
                  en Windows ->  winget install --id GitHub.cli
   Si no puedes instalar alguna, dímelo y espera.

3) Inicia sesión donde haga falta: ejecuta "gh auth login" y "vercel login".
   Párate y dime que complete el inicio de sesión en el navegador. Espérame.

4) Prepara el repositorio local:
   - Crea un archivo ".gitignore" con estas líneas: .DS_Store  y  node_modules
   - Ejecuta: git init  ->  git add .  ->  git commit -m "Web Reformanu"

5) Crea el repositorio en GitHub y sube los archivos:
   - gh repo create reformanu-web --public --source=. --remote=origin --push
   - Si el nombre ya existe, prueba reformanu-web-2, reformanu-web-3, etc.

6) Despliega en Vercel en producción, como sitio estático:
   - vercel link   (crea/enlaza el proyecto; cuenta personal; nombre "reformanu-web";
                    directorio actual; cuando pregunte por el framework responde "Other"
                    y deja vacío el build command)
   - vercel --prod

7) Activa el despliegue automático conectando el repo de GitHub con Vercel:
   - vercel git connect
   Así, cada vez que yo suba cambios a GitHub (git push), Vercel publicará solo.

8) Al terminar, muéstrame BIEN GRANDE la dirección final (la URL https://....vercel.app)
   y dime que la web ya está online.

Notas:
- El formulario de contacto usa Formspree. Busca el texto "TU_CODIGO" dentro de
  "contacto.html". Si sigue ahí, recuérdame al final que debo crear una cuenta gratis en
  formspree.io y sustituir "TU_CODIGO" por mi código para recibir los mensajes por email.
  NO inventes un código.
- NO modifiques el diseño ni el contenido de las páginas. Solo publica.

Empieza por el paso 1.

## ⬆️ COPIA HASTA AQUÍ ⬆️

---

## Para ACTUALIZAR la web más adelante
Cuando cambies fotos o textos en el proyecto:
1. Pídele a tu diseñador (este chat): **"regenera la carpeta PARA-PUBLICAR"**.
2. Descarga el nuevo .zip y **reemplaza** los archivos de tu carpeta local.
3. En Claude Code (dentro de esa carpeta) pega este prompt corto:

```
Sube los cambios de esta carpeta a GitHub para que Vercel republique:
git add -A
git commit -m "Actualización web"
git push
Luego confírmame que Vercel está desplegando y dame la URL.
```

Vercel detecta el push y republica solo en ~1 minuto. 🔄
