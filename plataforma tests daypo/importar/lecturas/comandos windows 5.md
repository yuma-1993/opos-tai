<!-- Registro, credenciales, cifrado EFS y arranque en Windows | B2-T4.2 Windows (apartado 2) -->
> [!abstract] Qué vas a leer
> Seis órdenes de Windows, casi todas de **respuesta escrita**: **`regedit`**, **`credwiz`**, **`lpksetup`**, **`rekeywiz`**, **`slui`** y **`msconfig`**, con lo que hay detrás de cada una.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes los comandos en **B2-T4.2**, apartado 2.

## 1. Las seis órdenes

| Comando | Abre | De dónde sale |
|---|---|---|
| **`regedit`** | Editor del **Registro** | *Registry editor* |
| **`credwiz`** | Copia o restauración de **usuarios y contraseñas** guardados | *Credentials wizard* |
| **`lpksetup`** | Instalar o quitar **idiomas** de la interfaz | *Language pack setup* |
| **`rekeywiz`** | Asistente de **cifrado de archivos (EFS)**. Pro o superior | *Re-key wizard* |
| **`slui`** | **Activación** de Windows | *Software licensing user interface* |
| **`msconfig`** | **Configuración del sistema** | *Microsoft configuration* |

> [!tip] -wiz es «asistente»
> De ***wizard***: ventanas que te guían paso a paso. **cred**wiz = credenciales, **rekey**wiz = claves, netpl**wiz** = cuentas.

> [!note] Matiz
> El test explica `slui` como «*serial user interface*». Viene de *Software Licensing*: en la consola, la orden equivalente es `slmgr`.

## 2. El Registro

Base de datos **jerárquica** con la configuración de Windows y de los programas. Sus ramas principales:

| Rama | Sigla | Contiene |
|---|---|---|
| `HKEY_LOCAL_MACHINE` | **HKLM** | Configuración del **equipo** |
| `HKEY_CURRENT_USER` | **HKCU** | La del **usuario** con la sesión abierta |
| `HKEY_CLASSES_ROOT` | HKCR | Qué programa abre cada tipo de archivo |
| `HKEY_USERS` | HKU | Todos los usuarios cargados |
| `HKEY_CURRENT_CONFIG` | HKCC | Perfil de hardware actual |

Antes de tocar nada, **exporta** la clave: crea un archivo `.reg` con el que volver atrás.

## 3. EFS y BitLocker

| | **EFS** (`rekeywiz`) | **BitLocker** |
|---|---|---|
| Cifra | **Archivos y carpetas** | El **disco entero** |
| Ligado a | El **usuario** (su certificado) | El **equipo** (TPM) |
| Protege de | Otros usuarios del mismo PC | El **robo** del disco |
| Requiere | NTFS | Pro o superior |

> [!important] El riesgo de EFS
> Si pierdes el certificado del usuario, **pierdes los archivos**. Por eso `rekeywiz` ofrece hacer una copia.

## 4. msconfig

Tiene cinco pestañas: **General** (inicio normal o selectivo), **Arranque** (modo seguro), **Servicios**, **Inicio de Windows** y **Herramientas**. Desde Windows 8, los programas de inicio se gestionan en el **Administrador de tareas**.

> [!example] Arranque limpio
> Si algo falla y no sabes qué es: `msconfig` → Servicios → «Ocultar todos los servicios de Microsoft» → deshabilitar el resto y reiniciar. Si se arregla, el culpable es uno de ellos.

## 🔑 Resumen ultra-rápido

- **regedit** Registro · **credwiz** contraseñas guardadas · **lpksetup** idiomas · **rekeywiz** cifrado EFS · **slui** activación · **msconfig** configuración del sistema.
- *-wiz* = asistente.
- Registro: **HKLM** = equipo; **HKCU** = usuario actual.
- **EFS** = archivos, por usuario. **BitLocker** = disco entero, con TPM.
