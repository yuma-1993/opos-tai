<!-- Los comandos net, wmic y netsh de Windows | B2-T4.2 Windows (comandos) y B4-T1.1 -->
> [!abstract] Qué vas a leer
> La familia **`net`** de Windows: una orden con muchos apellidos (`net user`, `net share`, `net start`…) para gestionar usuarios, grupos, servicios y recursos compartidos desde la consola. Además, dos parientes que el test mezcla: **`wmic`** (consultar el equipo) y **`netsh`** (configurar la red y el cortafuegos).

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Los comandos de Windows están en tu nota **B2-T4.2**, apartado 2.

## 1. La idea: net + sustantivo

`net` no es un comando de «ver la red», como `ping`. Es una herramienta de **administración de Windows**: usuarios, grupos, servicios y recursos compartidos, en un equipo, un grupo de trabajo o un dominio. Para pedir ayuda:

- **`net help comando`**: explica un comando.
- **`net helpmsg 5`**: traduce un **número de error** a texto (5 = «Acceso denegado»).

## 2. Los comandos, por familias

### Usuarios, grupos y equipos

| Comando | Qué hace |
|---|---|
| **`net user`** | Gestiona usuarios. Solo, los lista; `net user osito` da la ficha de ese usuario |
| **`net localgroup`** | Grupos **locales** |
| **`net group`** | Grupos **globales del dominio** (solo en un controlador de dominio) |
| **`net accounts`** | **Directivas de contraseña** e inicio de sesión: longitud mínima, caducidad |
| **`net computer`** | Agrega o quita **equipos** del dominio |

> [!example] Los tres que más se usan
> - `net user ana Clave123! /add` → crea a Ana
> - `net localgroup Administradores ana /add` → la hace administradora
> - `net user ana /active:no` → desactiva la cuenta sin borrarla

### Servicios

| Comando | Qué hace |
|---|---|
| **`net start`** | Solo: lista los servicios **en ejecución**. Con nombre: **arranca** ese servicio |
| **`net stop`** | Lo detiene |
| **`net pause`** / **`net continue`** | Lo pausa / lo reanuda |
| **`net config`** (`server`, `workstation`) | Muestra o cambia la configuración de esos servicios |
| **`net statistics`** | Estadísticas del servicio Servidor o Estación de trabajo |

> [!important] Arrancados frente a todos
> `net start` solo enseña los que **están en marcha**. Para ver **todos**, parados incluidos: la consola gráfica **`services.msc`**, `wmic service get name` o `sc query state= all`. En Linux, a un servicio en segundo plano se le llama *daemon* (demonio).

### Compartir recursos

| Comando | Desde dónde se mira | Qué hace |
|---|---|---|
| **`net share`** | El que **ofrece** | Comparte una carpeta o impresora de **mi** equipo |
| **`net use`** | El que **consume** | Conecta un recurso de **otro** equipo a una letra de unidad |
| **`net view`** | El que curiosea | Lista los recursos compartidos de un equipo |
| **`net session`** | El que ofrece | Quién está **conectado a mi equipo**; permite cerrarlo |
| **`net file`** | El que ofrece | Qué **archivos compartidos están abiertos** y por quién |

> [!tip] Para no confundir share y use
> **Share** = yo comparto. **Use** = yo uso lo de otro: `net use Z: \\servidor\datos`.

### Otros

- **`net time`**: muestra o sincroniza la **hora** con otro equipo. El test le añade «trabajos de impresión»; eso no es suyo.
- **`net print`**: cola de impresión. Retirado desde Windows 7 / Server 2008 R2.
- **`net send`** y **`net name`**: mensajes emergentes entre equipos con el servicio Mensajero. Desaparecieron con **Windows Vista**; el sustituto parcial es **`msg`**.

## 3. WMIC: preguntarle cosas al equipo

**WMIC** es la consola de **WMI** (*Windows Management Instrumentation*).

| Comando | Responde |
|---|---|
| `wmic service get name` | Todos los servicios, en marcha o no |
| `wmic product get name` | Programas instalados (solo los que usan Windows Installer) |
| `wmic csproduct get name` | **Modelo** del ordenador |

> [!warning] Está en retirada
> Microsoft declaró WMIC **obsoleto** y en las versiones recientes de Windows 11 ya no viene instalado. El sustituto es PowerShell: `Get-CimInstance Win32_Service`.

## 4. netsh y el cortafuegos

**`netsh`** (*network shell*) configura la red: direcciones, Wi-Fi, proxy y **firewall**.

| Para… | Forma del test (antigua) | Forma actual |
|---|---|---|
| Activar | `netsh firewall set opmode enable` | `netsh advfirewall set allprofiles state on` |
| Desactivar | `netsh firewall set opmode disable` | `netsh advfirewall set allprofiles state off` |
| Ver el estado | — | `netsh advfirewall show currentprofile` |

El contexto `firewall` es de Windows XP; desde Vista se usa **`advfirewall`**, con tres **perfiles**: dominio, privado y público.

## 5. Dos palabras de la jerga

- **Spooler** (cola de impresión): guarda los trabajos en disco y los manda a la impresora de uno en uno, para que la aplicación no tenga que esperar. Si se atasca: `net stop spooler` y `net start spooler`.
- **Crash** (*crasheo*): parada anómala de una aplicación o del sistema.

## 🔑 Resumen ultra-rápido

- `net` = administrar Windows: usuarios, servicios y recursos compartidos. `net helpmsg N` traduce un error.
- **user** (usuarios), **localgroup** (grupo local), **group** (grupo global de dominio), **accounts** (política de contraseñas), **computer** (equipos del dominio).
- **start / stop / pause / continue** = servicios. `net start` solo = los que están **en ejecución**; todos: `services.msc`.
- **share** = comparto yo; **use** = me conecto a lo de otro; **view** = veo lo compartido; **session** = quién está conectado a mí; **file** = archivos abiertos.
- `net send` y `net name` ya no existen (desde Vista).
- `wmic` consulta el equipo (obsoleto → `Get-CimInstance`). `netsh advfirewall` gestiona el cortafuegos.
