<!-- Qué es un SO, sus tipos y los kernels | B2-T4.1 -->
> [!abstract] Qué vas a leer
> Las bases del **sistema operativo**: qué es, cómo se clasifica y qué diferencia un **kernel monolítico** de un **microkernel**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Qué es

Conjunto de programas que **gestiona el hardware** y da **servicios** a las aplicaciones. Se ejecuta en **modo privilegiado** y protege el sistema: controla permisos y evita accesos no autorizados.

> [!important] Sistema informático y sistema operativo
> Para el test, los **componentes** del sistema informático son los físicos: CPU, memoria principal, memoria secundaria y dispositivos de E/S. El SO y los programas son **software** que corre encima.

> [!note] Matiz
> En una definición amplia, el sistema informático incluye hardware, software y personas. El test usa la versión reducida.

## 2. Clasificaciones

**Por el código:**

| | Cerrado (Windows) | Abierto (Linux) |
|---|---|---|
| Código fuente | Oculto | Visible y modificable |
| Coste | Suele pagarse | Suele ser gratis |
| Portabilidad | Baja | Alta |
| Interoperabilidad | Baja | Alta |

**Por las tareas:**

- **Monotarea**: una cada vez (MS-DOS).
- **Multitarea**: se **alternan** por turnos de tiempo y parecen simultáneas.

**Por los usuarios:**

- **Monousuario**: atiende a uno a la vez.
- **Multiusuario**: varios a la vez (UNIX, Linux, Windows Server).

**Por el dispositivo:**

- Escritorio: Windows, macOS, Linux.
- Móvil: Android, iOS. Dan prioridad a la conexión inalámbrica y a la pantalla táctil.

> [!tip] Concurrencia no es paralelismo
> Con un núcleo, la multitarea es como un cocinero que atiende cuatro sartenes: va muy rápido de una a otra, pero solo mueve una en cada instante.

## 3. El kernel

Es el **núcleo**: comunica hardware y software y reparte CPU, memoria, archivos y dispositivos.

| | **Monolítico** | **Microkernel** | **Híbrido** |
|---|---|---|---|
| En modo kernel | **Todo** | Solo lo **mínimo** | Parte intermedia |
| El resto | — | En espacio de usuario, comunicado con **mensajes** | Según el caso |
| Ventaja | **Rendimiento** | **Estabilidad**: si cae un driver, no cae todo | Equilibrio |
| Inconveniente | Un fallo puede tumbar el sistema | Más lento, por los mensajes | Más complejo |
| Ejemplos | Linux, UNIX | Minix, QNX | Windows NT, macOS (XNU) |

> [!important] Dos modos de la CPU
> **Modo kernel** (privilegiado): acceso a todo. **Modo usuario**: acceso limitado. Un programa pide algo al kernel con una **llamada al sistema**.

> [!note] Linux es monolítico… y modular
> Carga y descarga módulos (drivers) en marcha, pero esos módulos se ejecutan **dentro** del kernel.

## 🔑 Resumen ultra-rápido

- SO: gestiona hardware, da servicios, modo privilegiado.
- Cerrado Windows; abierto Linux.
- Mono/multitarea; mono/multiusuario; escritorio/móvil.
- Monolítico: todo en el kernel, rápido (Linux). Microkernel: mínimo y mensajes, estable (Minix).
- Las aplicaciones piden cosas con llamadas al sistema.
