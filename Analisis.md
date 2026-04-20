# ANALISIS

## 1. Asincronismo
Usamos `Observable` y `.subscribe()` porque la petición HTTP no devuelve los datos de inmediato. La consulta tarda un tiempo en completarse, por lo que Angular necesita esperar la respuesta de manera asíncrona. `subscribe()` permite ejecutar código cuando los datos ya llegaron. Si intentáramos asignar directamente el resultado de `http.get()` a una variable como si fuera inmediato, realmente no tendríamos aún la lista de series, sino un flujo asíncrono pendiente.

## 2. Modularización
Si olvidamos declarar `SerieListComponent` en `declarations` del módulo correspondiente, Angular no sabrá que ese componente existe. Entonces, al intentar usar su selector en `app.component.html`, aparecerá un error indicando que no reconoce ese elemento. Esto ocurre porque Angular necesita que cada componente esté registrado dentro de un módulo para poder compilarlo y usarlo en las plantillas.