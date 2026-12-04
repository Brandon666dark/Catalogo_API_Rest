# Catálogo API

Aplicación Angular que consume la [Rick and Morty API](https://rickandmortyapi.com/documentation) con `HttpClient`, modela los datos con interfaces y maneja estados de carga y error con signals.

## API utilizada
Rick and Morty API (pública, sin autenticación). Respuesta con dos claves: `info` (paginación) y `results` (arreglo de personajes).

## Endpoints
- `GET https://rickandmortyapi.com/api/character?page={n}` → lista paginada (20 por página)
- `GET https://rickandmortyapi.com/api/character/{id}` → detalle de un personaje
- `GET https://rickandmortyapi.com/api/character?name={texto}` → búsqueda por nombre (responde 404 si no hay resultados; se trata como lista vacía)
- `POST https://jsonplaceholder.typicode.com/posts` → extra: formulario

## Campos mostrados
`id`, `name`, `status`, `species`, `image`

## Extras implementados
- Paginación con botones "Anterior" / "Siguiente" (`info.prev` / `info.next`)
- Buscador por nombre (parámetro `?name=`)
- Formulario POST a JSONPlaceholder que muestra el objeto devuelto

## Cómo ejecutar
```bash
npm install
ng serve
```
Abrir http://localhost:4200

## Estructura
```
src/app/
 ├─ interfaces/personaje.interface.ts
 ├─ services/api.service.ts
 └─ components/
     ├─ lista/
     ├─ tarjeta/
     └─ formulario/
```

## Capturas
| Lista | Cargando | Error |
|---|---|---|
| ![lista](capturas/lista.png) | ![cargando](capturas/cargando.png) | ![error](capturas/error.png) |

> Para la captura de error: cambia temporalmente `url` en `api.service.ts` por `https://rickandmortyapi.invalid/api/character`, recarga, captura y restaura la URL.
> Para "Cargando": DevTools → Network → Slow 3G.
