<!-- Las consolas .msc de administración de Windows | B2-T4.2 Windows y B4-T1.1 Administración de SSOO -->
> [!abstract] Qué vas a leer
> Las consolas **`.msc`**, las herramientas del administrador de Windows. La mayoría termina en **`mgmt`** (*management*), así que basta con saber qué abreviatura va delante.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes los comandos en **B2-T4.2** y la administración en **B4-T1.1**.

## 1. MMC: el marco donde viven todas

**MMC** = ***Microsoft Management Console***. Es un marco vacío al que se le añaden **complementos** (*snap-ins*). Cada archivo `.msc` es una consola ya montada. Escribir **`mmc`** abre una **consola en blanco**, para crear la tuya.

## 2. Equipo y hardware

| Comando | Abre | Se descompone en |
|---|---|---|
| **`compmgmt.msc`** | **Administración de equipos** (reúne varias) | *comp*uter + *m*ana*g*e*m*en*t* |
| **`devmgmt.msc`** | Administrador de **dispositivos** | *dev*ices |
| **`diskmgmt.msc`** | Administración de **discos** | *disk* |
| **`fsmgmt.msc`** | **Carpetas compartidas** | *f*ile *s*haring |
| **`wmimgmt.msc`** | Control **WMI** | *Windows Management Instrumentation* |
| **`services.msc`** | **Servicios** | |
| **`eventvwr.msc`** | **Visor de eventos** (logs) | *event v*ie*w*e*r* |
| **`control schedtasks`** | **Programador de tareas** (también `taskschd.msc`) | *sched*uled *tasks* |

## 3. Seguridad y directivas

| Comando | Abre | Alcance |
|---|---|---|
| **`gpedit.msc`** | Editor de **directivas de grupo local** | **Pro o superior** |
| **`secpol.msc`** | Directiva de **seguridad local** (solo la parte de seguridad) | Pro o superior |
| **`rsop.msc`** | **Conjunto resultante** de directivas | Pro o superior |
| **`azman.msc`** | Administrador de **autorización** | |
| **`certmgr.msc`** | Certificados del **usuario** | |
| **`certlm.msc`** | Certificados del **equipo local** | Pide administrador |
| **`tpm.msc`** | Módulo de plataforma segura | |

> [!important] Las tres de directivas
> - **`gpedit`** → **edito** las directivas.
> - **`secpol`** → solo las de **seguridad** (contraseñas, bloqueo de cuentas, auditoría).
> - **`rsop`** (*Resultant Set of Policy*) → **veo el resultado** final cuando se suman las locales y las del dominio. En consola: `gpresult /r`.

Las directivas se aplican en el orden **LSDOU**: **L**ocal, **S**itio, **D**ominio, **U**nidad organizativa. Si chocan, gana la **última**. `gpupdate /force` las actualiza.

> [!tip] certmgr y certlm
> Las dos últimas letras de cert**lm** son ***Local Machine***. La otra es la del usuario.

**TPM** (*Trusted Platform Module*): chip que guarda **claves criptográficas** fuera del alcance del sistema. Lo usa **BitLocker**, y Windows 11 exige **TPM 2.0**.

## 4. Diagnóstico

| Comando | Para qué |
|---|---|
| **`perfmon`** | **Monitor de rendimiento** (*performance monitor*), con contadores y gráficas |
| **`mdsched`** | Diagnóstico de **memoria** RAM (*memory diagnostics schedule*); hay que reiniciar |
| **`dxdiag`** | Diagnóstico de **DirectX**: gráfica y sonido |

Los registros principales del visor de eventos son **Aplicación, Seguridad, Instalación y Sistema**. Los inicios de sesión están en **Seguridad**.

## 🔑 Resumen ultra-rápido

- **mmc** = consola vacía; `.msc` = consola preparada.
- *algo* + **mgmt**: **comp** equipo · **dev** dispositivos · **disk** discos · **fs** carpetas compartidas · **wmi** WMI.
- **eventvwr** eventos · **services.msc** servicios · **control schedtasks** tareas.
- **gpedit** edita · **secpol** solo seguridad · **rsop** resultado. Pro o superior. Orden **LSDOU**.
- **certmgr** usuario · **certlm** equipo. **tpm.msc** chip de claves (BitLocker).
- **perfmon** rendimiento · **mdsched** RAM · **dxdiag** DirectX.
