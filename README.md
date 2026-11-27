# Recalcula — Prototipo MVP

**App web responsive de reorientación vocacional para universitarios en el Perú que dudan de su carrera.**

> *Recalcula toma su nombre del GPS que "recalcula la ruta" cuando te desvías: no te regresa al punto de partida, te muestra el mejor camino desde donde ya estás.*

## Pilares del MVP

1. **Test de Reorientación Vocacional (`US-01`)**: Identifica si la duda del estudiante (1.º a 4.º ciclo) es principalmente vocacional o producto de factores externos/adaptación, y calcula su afinidad por áreas.
2. **Explorador de Carreras Afines (`US-02`)**: Muestra carreras relacionadas con su malla referencial de primeros ciclos, salida laboral, rangos de ingreso y pensiones en 5 universidades privadas de Lima (ULima, UPC, USIL, UPN y UTP).
3. **Simulador de Convalidación de Cursos (`US-03`)**: Permite marcar cursos ya aprobados y estimar qué cursos se convalidarían (traslado interno o externo), créditos rescatados, ciclos ahorrados y ahorro frente a empezar desde cero *(resultado referencial con enlace al proceso oficial)*.
4. **Comparador "Cambiar vs. Continuar" (`US-04`) + Plan de Traslado (`US-09`) + Reporte para Padres (`US-08`)**: Compara inversión restante en S/, ciclos adicionales y fecha estimada de egreso, e incluye un reporte imprimible/copiable para conversar en familia.

## Complementos incluidos

- **Testimonios de pares (`US-07`)**: Experiencias de universitarios que recalcularon su ruta en Lima.
- **Modelo de negocio Freemium, Premium (S/ 19.90/mes) y vista previa del Panel B2B para Bienestar Universitario (`US-05`, `US-11`)**.
- **Retroalimentación directa (`¿Te ayudó?`)** integrada en los resultados del test, simulador y comparador.

## Ejecución local

```bash
npm install
npm run dev
```

## Compilación para producción

```bash
npm run build
```
