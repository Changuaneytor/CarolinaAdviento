# Publicar y actualizar Carolina TeAmo

El proyecto ya incluye un flujo de GitHub Pages en `.github/workflows/deploy.yml`. Una vez conectado este directorio a un repositorio de GitHub y activado Pages, cada cambio enviado a la rama `main` actualizará el sitio.

## Antes de publicar

GitHub Pages publica el sitio en internet. Este calendario contiene fotos y videos personales en `fotos/album`; al desplegarlo, cualquier persona que pueda abrir la página podrá ver y descargar esos archivos. Que el repositorio de código sea privado no hace privado el sitio de Pages. No publiques el proyecto con estos medios si quieres mantenerlos privados.

Los nombres y descripciones de las fotos publicadas se comparten con todos los visitantes mediante Supabase. Cualquier visitante puede cambiarlos. Los archivos que alguien agregue desde los controles del álbum y sus nombres/descripciones se quedan en ese navegador; no se suben al sitio.

## Configuración

1. Decide si estás de acuerdo con que las fotos y videos sean públicos. Si sí, crea en GitHub un repositorio llamado `carolina-teamo` (vacío, sin README) y copia la dirección del repositorio.
2. Abre PowerShell en la carpeta `CarolinaReg` y ejecuta estos comandos; reemplaza `TU-USUARIO` con tu usuario de GitHub:

   ```powershell
   git init -b main
   git add .
   git commit -m "Preparar Carolina TeAmo"
   git remote add origin https://github.com/TU-USUARIO/carolina-teamo.git
   git push -u origin main
   ```

3. En el repositorio, ve a **Settings → Pages** y en **Build and deployment → Source** selecciona **GitHub Actions**.
4. Espera el flujo **Publicar Carolina TeAmo** en la pestaña **Actions**. Al terminar, GitHub mostrará la dirección del sitio en el resumen del despliegue.
5. Para publicar los cambios de los otros días, edita los archivos del proyecto, haz `git add .`, `git commit` y `git push`; cada envío a `main` volverá a publicar el sitio.

Este es un sitio estático, así que no requiere comando de compilación. El flujo sube las páginas y medios de imagen/video; omite el ZIP original y archivos de documentación.

## Conectar el álbum a Supabase

1. Crea un proyecto en Supabase y abre **SQL Editor**.
2. Ejecuta el contenido actualizado de `supabase/schema.sql`. La política habilita lectura, creación y edición pública de nombres y descripciones, pero no permite borrarlos. Si ya ejecutaste una versión anterior, vuelve a ejecutar este SQL para añadir la columna de descripción y conservar los nombres existentes.
3. En **Project Settings → API**, copia el **Project URL** y la **publishable key** (o la antigua `anon` key) a `album-config.js`.
   ```js
   window.albumSupabaseConfig = {
     url: "https://TU-PROYECTO.supabase.co",
     anonKey: "TU-PUBLISHABLE-KEY",
   };
   ```
   No uses la `service_role` key: esa clave da acceso administrativo y no debe publicarse.
4. Guarda y sube `album-config.js` junto con los cambios. La acción de GitHub Pages ya lo incluye en el despliegue.

La URL y la clave publishable/anon se exponen en el navegador por diseño. Las políticas de la base de datos permiten a cualquier persona editar nombres y descripciones, tal como está configurado este álbum.
