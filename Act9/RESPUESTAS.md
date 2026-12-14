# Act 9 — Cuestiones finales

1. **¿Qué responsabilidad tiene GameService?**
   Encapsular el acceso a datos: conoce la URL de la API, construye las consultas y realiza las peticiones HTTP con HttpClient, devolviendo Observables al componente.

2. **¿Por qué AppComponent no debería utilizar directamente HttpClient?**
   Para separar responsabilidades: el componente solo gestiona la interfaz. Así el acceso a datos se puede reutilizar en otros componentes, la API se cambia en un único sitio y cada parte se prueba por separado.

3. **¿Qué diferencia existe entre GET /games y GET /games/5?**
   GET /games devuelve la colección completa. GET /games/5 devuelve un único recurso.

4. **¿Qué representa ?genre=RPG?**
   Es un parámetro de consulta que indica al servidor que filtre la colección y devuelva solo los videojuegos cuyo género es RPG.

5. **¿Qué evento DOM genera normalmente un <select> cuando cambia su selección?**
   El evento change.

6. **¿Cómo se captura dicho evento en Angular?**
   (change)="onGenreChange(...)"

7. **¿Qué representa $event?**
   El objeto del evento DOM que se ha producido. A través de event.target se accede al elemento que lo generó, en este caso el <select>.

8. **¿Qué ventaja tiene utilizar una referencia #genreSelect?**
   Permite acceder directamente al elemento desde la plantilla y pasar su valor al método como un string, sin tener que trabajar con $event.

9. **¿Qué diferencia existe entre title_like=Dragon y q=Dragon?**
   title_like busca coincidencias parciales solo en el campo title. q realiza una búsqueda de texto en todos los campos del recurso.

10. **¿Para qué sirven _page y _limit?**
   Para paginar en el servidor: _limit indica cuántos elementos se devuelven por página y _page qué página se quiere obtener.

11. **¿Por qué this.http.get<Game[]>(url) no permite normalmente acceder directamente a las cabeceras?**
   Porque por defecto HttpClient devuelve solo el cuerpo de la respuesta, ya convertido a JSON, y descarta las cabeceras y el código de estado.

12. **¿Qué conseguimos utilizando observe: 'response'?**
   Que el Observable emita la respuesta HTTP completa con el cuerpo, las cabeceras y el código de estado.

13. **¿Dónde se encuentran los videojuegos en una HttpResponse<Game[]>?**
   En response.body.

14. **¿Dónde se encuentran las cabeceras HTTP?**
   En response.headers.

15. **¿Qué información proporciona X-Total-Count?**
   El número total de registros que cumplen la consulta realizada.

16. **¿Por qué debemos convertir X-Total-Count a number?**
   Porque las cabeceras HTTP son texto y necesitamos un valor numérico.

17. **¿Cómo calculamos el número total de páginas?**
   Con Math.ceil(totalItems / pageSize).

18. **¿Por qué debemos volver a la página 1 cuando se modifica un filtro?**
   Porque el nuevo filtro puede reducir el número de resultados y la página actual podría dejar de existir (por ejemplo, estar en la página 3 y que solo haya 2 videojuegos RPG).
