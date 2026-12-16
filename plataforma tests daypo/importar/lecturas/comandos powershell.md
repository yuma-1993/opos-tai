<!-- Órdenes para abrir herramientas de Windows, y qué es PowerShell | B4-T1.1 (PowerShell) y B2-T4.2 Windows -->
> [!abstract] Qué vas a leer
> Pese al título, el test pregunta sobre todo por **órdenes para abrir herramientas** de Windows (valen igual en Ejecutar, CMD o PowerShell). Solo el final compara **PowerShell con CMD**. Aquí van las dos partes, y la segunda ampliada, porque es la que cae en el examen.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes PowerShell en **B4-T1.1**, apartado 6.

## 1. Las órdenes del test

| Orden | Abre | Pista |
|---|---|---|
| **`cmd`** | Símbolo del sistema | *Command* |
| **`control`** | **Panel de control** | |
| **`control admintools`** | Herramientas **administrativas** | |
| **`control userpasswords`** | **Cambiar** tu cuenta de usuario | |
| **`control userpasswords2`** = **`netplwiz`** | **Administrar** usuarios y su acceso | Dos formas de lo mismo |
| **`lusrmgr.msc`** | Usuarios y grupos **locales** | *Local user manager* |
| **`certmgr.msc`** | **Certificados** del usuario | *Certificate manager* |
| **`taskmgr`** | **Administrador de tareas** | *Task manager* |
| **`mrt`** | Eliminar **software malintencionado** | *Malicious software Removal Tool* |
| **`msinfo32`** | **Información del sistema** | No existe `msinfo64` |
| **`rstrui`** | **Restaurar sistema** | *Restore user interface* |
| **`sndvol`** | **Mezclador** de volumen | *Sound volume* |

> [!tip] userpasswords con 2 o sin 2
> **Sin 2**: la ventana sencilla, para **tu** cuenta. **Con 2**: la avanzada, con **todos** los usuarios y el inicio de sesión automático.

`.msc` viene de ***Microsoft (Management) Console***.

## 2. Shell, CLI, GUI y prompt

- ***Shell*** = **intérprete de comandos**: recibe órdenes y se las pide al sistema.
- **CLI** (*Command Line Interface*): se **escribe**. **GUI** (*Graphical User Interface*): se usa con **ventanas y ratón**.
- ***Prompt***: el indicador que invita a escribir (`C:\>`).
- CMD **no es MS-DOS**. Se le parece, pero es un programa de Windows; MS-DOS era un sistema operativo.

## 3. PowerShell frente a CMD

| | **CMD** | **PowerShell** |
|---|---|---|
| Basado en | Órdenes heredadas de MS-DOS | **.NET** |
| Lo que pasa por la tubería | **Texto** | **Objetos** |
| Guiones | `.bat`, `.cmd` | **`.ps1`** |
| Alcance | Archivos y procesos | También **registro, servicios, WMI, APIs** |
| Plataformas | Windows | **Windows, Linux y macOS** (PowerShell 7, código abierto) |

> [!important] Objetos, no texto
> Es **la** diferencia. En `Get-Process | Where-Object CPU -gt 100` no hay que recortar columnas: cada proceso es un objeto con su propiedad `CPU`.

### Verbo-Sustantivo

Los comandos se llaman ***cmdlets*** y siguen siempre ese patrón, en singular:

| Cmdlet | Hace | Alias |
|---|---|---|
| **`Get-Help`** | Ayuda | `help` |
| **`Get-Command`** | Lista los comandos disponibles | `gcm` |
| **`Get-Member`** | Propiedades y métodos de un objeto | `gm` |
| **`Get-ChildItem`** | Lista archivos | `ls`, `dir` |
| **`Get-Content`** | Muestra un archivo | `cat`, `type` |
| **`Get-Process`** / **`Stop-Process`** | Procesos | `ps` / `kill` |
| **`Get-Service`** / **`Restart-Service`** | Servicios | |
| **`Set-ExecutionPolicy`** | Qué guiones se pueden ejecutar | |

**Políticas de ejecución**: `Restricted` (ninguno), `AllSigned` (solo firmados), **`RemoteSigned`** (los bajados de Internet, firmados) y `Unrestricted`.

> [!example] Parar un servicio en cada consola
> CMD: `net stop spooler`. PowerShell: `Stop-Service spooler`.

## 4. Hardware suelto

**CPU** (*Central Processing Unit*): pocos núcleos muy versátiles. **GPU** (*Graphics Processing Unit*): miles de núcleos sencillos en paralelo; gráficos e inteligencia artificial. Los **buses** (en español, también «canales») son los caminos por los que se comunican los componentes: de datos, de direcciones y de control.

## 🔑 Resumen ultra-rápido

- `control`, `control admintools`, `control userpasswords` (la tuya), **`userpasswords2` = `netplwiz`** (todas).
- **taskmgr** tareas · **mrt** malware · **msinfo32** información · **rstrui** restaurar · **sndvol** mezclador · **certmgr.msc** · **lusrmgr.msc**.
- PowerShell: basado en **.NET**, pasa **objetos**, `.ps1`, **Verbo-Sustantivo**, multiplataforma.
- `Get-Help`, `Get-Command`, `Get-Member`: los tres para descubrir todo lo demás.
- Políticas: Restricted, AllSigned, **RemoteSigned**, Unrestricted.
