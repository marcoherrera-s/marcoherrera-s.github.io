# marcoherrera-s.github.io

Blog personal de Marco Herrera: física (mecánica hamiltoniana, física estadística, cuántica), miscelánea y subrayados de libros.

Sitio: https://marcoherrera-s.github.io/

Hecho con [Franklin.jl](https://franklinjl.org/) y desplegado con GitHub Actions (`.github/workflows/Deploy.yml`).

## Estructura

- `Cuantica/`, `Dinamica/`, `Hamilton/`, `Fisest/`, `Ejercicios/`, `Miscelanea/`, `Otro/`: contenido por tema.
- `_layout/`, `_css/`, `_assets/`, `_libs/`: plantillas, estilos y recursos.
- `config.md`, `utils.jl`, `Project.toml`: configuración de Franklin.

## Desarrollo local

```julia
using Franklin
serve()
```
