<!-- Atajos con la tecla Windows, más .cpl y el UAC | B2-T4.2 Windows (apartado 2) -->
> [!abstract] Qué vas a leer
> Cuatro **atajos** con la tecla Windows, seis elementos **`.cpl`** más y el **UAC**, la ventana que pide permiso antes de hacer cambios importantes.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes los comandos en **B2-T4.2**, apartado 2.

## 1. Atajos con la tecla Windows

| Atajo | Abre | Inicial |
|---|---|---|
| **Win + R** | **Ejecutar** | *Run* |
| **Win + E** | **Explorador** de archivos | *Explorer* |
| **Win + I** | **Configuración** | *Information / settings* |
| **Win + C** | El **asistente** (Cortana; después, Copilot) | *Cortana, Copilot* |

Otros que conviene conocer: **Win + L** bloquea (*Lock*), **Win + D** muestra el escritorio (*Desktop*), **Win + X** abre el menú de administración, **Win + V** el historial del portapapeles, **Win + Mayús + S** hace un recorte y **Ctrl + Mayús + Esc** abre el Administrador de tareas.

> [!note] Matiz
> **Win + C** ha cambiado de función varias veces según la versión de Windows y la configuración. Para el test, es «el asistente».

## 2. Seis .cpl más

| Comando | Abre | De dónde sale |
|---|---|---|
| **`ncpa.cpl`** | **Conexiones de red** | *Network control panel* |
| **`powercfg.cpl`** | Opciones de **energía** | *Power configuration* |
| **`intl.cpl`** | **Región** (formatos de fecha, moneda) | *International* |
| **`mmsys.cpl`** | **Sonido** | *Multimedia system* |
| **`sysdm.cpl`** | **Propiedades del sistema** | *System…* |
| **`wscui.cpl`** | **Seguridad y mantenimiento** | *Windows Security Center user interface* |

> [!tip] Las parejas que se confunden
> - **Sonido** (`mmsys.cpl`: dispositivos) no es el **mezclador** de volumen (`sndvol`: volumen por programa).
> - **`sysdm.cpl`** (nombre del equipo, dominio, variables de entorno, rendimiento) no es **`msinfo32`**, que es el informe del hardware.

`powercfg` **sin** `.cpl` es otra cosa: una herramienta de consola. `powercfg /batteryreport` genera un informe de la batería.

## 3. UAC

**UAC** (***User Account Control***, **Control de cuentas de usuario**) apareció con **Windows Vista**. Es la ventana que oscurece la pantalla y pregunta «¿Quieres permitir que esta aplicación haga cambios?».

**Cómo funciona**: aunque seas administrador, trabajas con permisos de **usuario normal**. Cuando algo necesita más, UAC pide:

| Si eres… | Te pide |
|---|---|
| **Administrador** | Solo **confirmar** (consentimiento) |
| **Usuario estándar** | **Usuario y contraseña** de un administrador |

> [!important] Qué principio aplica
> **Mínimo privilegio**: un virus que se ejecute con tu usuario no puede cambiar el sistema sin que tú lo apruebes. En Linux, el papel equivalente lo hace **`sudo`**.

La pantalla se oscurece porque pasa al **escritorio seguro**, donde otros programas no pueden pulsar «Sí» por ti.

**GPT**, en inteligencia artificial, significa ***Generative Pre-trained Transformer***. En discos es otra cosa: ***GUID Partition Table***.

## 🔑 Resumen ultra-rápido

- **Win + R** ejecutar · **E** explorador · **I** configuración · **C** asistente · **L** bloquear.
- **ncpa** red · **powercfg** energía · **intl** región · **mmsys** sonido · **sysdm** sistema · **wscui** seguridad.
- `mmsys.cpl` = dispositivos de sonido; `sndvol` = mezclador.
- **UAC** = *User Account Control*: mínimo privilegio. Administrador confirma; usuario estándar necesita credenciales.
- GPT: *Generative Pre-trained Transformer* (IA) o *GUID Partition Table* (discos).
