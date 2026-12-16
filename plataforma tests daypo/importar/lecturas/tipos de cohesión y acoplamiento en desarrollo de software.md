<!-- Cohesión y acoplamiento: los tipos, ordenados y con ejemplos | B3-T9 Metodologías y B3-T4.1 SOLID -->
> [!abstract] Qué vas a leer
> Los dos medidores de calidad del diseño modular: la **cohesión** (lo que pasa **dentro** de un módulo) y el **acoplamiento** (lo que pasa **entre** módulos). Se quiere **alta cohesión y bajo acoplamiento**. El test pide los tipos **en orden**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** (clasificación clásica del diseño estructurado, de Yourdon y Constantine).

## 1. La idea

- **Cohesión**: ¿las piezas de este módulo van juntas por un buen motivo? **Alta** = hace **una sola cosa**, bien.
- **Acoplamiento**: ¿cuánto sabe un módulo de los demás? **Bajo** = puedes cambiar uno sin romper el otro.

> [!example] Una cocina
> Un cajón solo de cubiertos tiene alta cohesión; el «cajón de todo», baja. Si para encender el horno hay que abrir antes la nevera, hay demasiado acoplamiento.

## 2. Los siete tipos de cohesión, de peor a mejor

| # | Cohesión | Qué une a las tareas | Ejemplo |
|---|---|---|---|
| 1 | **Coincidental** (casual) | **Nada** | Un `Utilidades` que imprime, calcula el IVA y borra archivos |
| 2 | **Lógica** | Son de la **misma categoría** y en cada llamada se elige **una** | `entrada(tipo)`: lee de teclado, disco o red |
| 3 | **Temporal** | Se hacen **al mismo tiempo** | `inicializar()`: abre el log, la base de datos y la ventana |
| 4 | **Procedimental** | Son **pasos de una receta**, en orden | Comprobar permisos y después abrir el archivo |
| 5 | **De comunicación** | Además, usan **los mismos datos** | De un cliente: calcular su deuda e imprimir su ficha |
| 6 | **Secuencial** (el test también la llama «información») | La **salida de una es la entrada** de la siguiente | Leer → validar → formatear |
| 7 | **Funcional** | Todo sirve a **una única tarea** | `calcularLetraDNI(numero)` |

> [!tip] Regla para recordar el orden
> «**Co**n **lo**s **te**mas **pro**cura **co**mer **se**is **fru**tas»: **co**incidental, **ló**gica, **te**mporal, **pro**cedimental, **co**municación, **se**cuencial, **fu**ncional. La C de «coincidental» va en el fondo; la F de «funcional», en lo más alto.

> [!important] Las parejas que se confunden
> - **Temporal o procedimental**: en la temporal el orden da igual, solo coinciden en el momento; en la procedimental hay **orden**.
> - **Comunicación o secuencial**: en la primera comparten los **mismos datos**; en la segunda, cada paso **transforma** y pasa el resultado.

## 3. Los tipos de acoplamiento, de mejor a peor

| # | Acoplamiento | Qué comparten | ¿Aceptable? |
|---|---|---|---|
| 1 | **Normal de datos** (por mensajes) | Solo **parámetros** sencillos | ✅ El mejor |
| 2 | **De marca o estampado** | Un **registro entero**, aunque solo se use un campo | ✅ Aceptable |
| 3 | **De control** | Una **bandera** que decide qué hace el otro | ❌ |
| 4 | **Externo** | Un **recurso externo**: mismo archivo, mismo formato | Intermedio |
| 5 | **Común o global** | Una **variable global** | ❌ |
| 6 | **De contenido** | Uno **entra en las tripas** del otro | ❌ El peor |

> [!example] El mismo problema con tres acoplamientos
> - **Datos**: `calcularIVA(precio)`
> - **Marca**: `calcularIVA(factura)`, cuando solo necesita el precio
> - **Control**: `procesar(factura, 2)`, donde el 2 significa «imprime en vez de guardar»

> [!warning] Dos matices sobre el test
> - Llama al acoplamiento global «**por datos**». En la bibliografía, «acoplamiento **de datos**» suele ser el **normal**, el mejor. Fíjate en la definición, no en el nombre.
> - Coloca el **de control** entre los no aceptables. En las listas clásicas es intermedio: mejor que el común y el de contenido.

**Acoplamiento cero** solo lo hay entre módulos que no se comunican ni comparten nada. Si uno llama a otro, algo de acoplamiento hay; el objetivo es **reducirlo**, no eliminarlo.

## 4. Su relación con SOLID

- **Alta cohesión** ↔ **S**, responsabilidad única.
- **Bajo acoplamiento** ↔ **D**, inversión de dependencias, e **I**, segregación de interfaces.
- Los **microservicios** aplican lo mismo a servicios enteros.

## 🔑 Resumen ultra-rápido

- Se busca **alta cohesión** (dentro) y **bajo acoplamiento** (entre módulos).
- Cohesión, de peor a mejor: **coincidental, lógica, temporal, procedimental, comunicación, secuencial, funcional**.
- Acoplamiento, de mejor a peor: **datos, marca, control, externo, común, contenido**.
- Marca = pasar un registro entero. Control = pasar una bandera. Común = variable global. Contenido = tocar el interior.
- Acoplamiento cero = módulos que ni se conocen.
