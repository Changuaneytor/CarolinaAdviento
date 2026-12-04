# Publicar y actualizar Carolina TeAmo

El proyecto ya incluye un flujo de GitHub Pages en `.github/workflows/deploy.yml`. Una vez conectado este directorio a un repositorio de GitHub y activado Pages, cada cambio enviado a la rama `main` actualizará el sitio.

## Antes de publicar

GitHub Pages publica el sitio en internet. Este calendario contiene fotos y videos personales en `fotos/album`; al desplegarlo, cualquier persona que pueda abrir la página podrá ver y descargar esos archivos. Que el repositorio de código sea privado no hace privado el sitio de Pages. No publiques el proyecto con estos medios si quieres mantenerlos privados.

El álbum guarda los títulos que Carolina escriba en el navegador de ella. Esos títulos no se sincronizan con otros dispositivos ni se publican solos. Para compartirlos con otros visitantes haría falta almacenamiento en un servidor.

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
