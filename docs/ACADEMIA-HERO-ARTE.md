# Imagen del hero de Academia

La estación de tres placas se modeló y renderizó en Blender específicamente para esta página. No reutiliza la fotografía del inicio de NEXTELCO.

La pieza de cubos azules que se ve en la pantalla del dispositivo adapta [Abstract 3D Cube Structure on Dark Background](https://www.pexels.com/photo/abstract-3d-cube-structure-on-dark-background-28428592/) de [Maxim Landolfi](https://www.pexels.com/@themob000/), bajo la [licencia de Pexels](https://www.pexels.com/license/) (permite utilizar y adaptar la imagen para una web comercial; no implica aval).

Para volver a renderizar el encuadre: descarga el material de la ficha del autor y ejecuta `blender -b -P scripts/render-academia-hero.py -- /tmp/estacion.png 1920 224 /ruta/al/cubo.jpg`. Publica derivados WebP RGBA de 640 × 427, 1120 × 747 y 1600 × 1067.
