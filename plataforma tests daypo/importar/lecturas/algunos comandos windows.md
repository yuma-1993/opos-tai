<!-- Escritorio remoto, usuarios, restauración y Telnet en Windows | B2-T4.2 Windows (apartado 2) -->
> [!abstract] Qué vas a leer
> Seis preguntas sueltas sobre órdenes de Windows: **escritorio remoto**, usuarios, lupa, **restaurar sistema**, conexiones de red, *firewall* y la sintaxis de **Telnet**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes los comandos en **B2-T4.2**, apartado 2.

## 1. De dónde salen nombres tan raros

Casi todos son **abreviaturas del inglés**. Si conoces la frase, no fallas las letras:

| Comando | Viene de | Abre |
|---|---|---|
| **`mstsc`** | **M**icro**s**oft **T**erminal **S**ervices **C**lient | Escritorio remoto |
| **`lusrmgr.msc`** | **L**ocal **us**e**r** **m**ana**g**e**r** | Usuarios y grupos **locales** |
| **`netplwiz`** | **Net**work **pl**aces **wiz**ard | Cuentas de usuario e inicio de sesión automático |
| **`magnify`** | *To magnify*, ampliar | Lupa |
| **`rstrui`** | **R**e**st**o**r**e **u**ser **i**nterface | Restaurar sistema |
| **`ncpa.cpl`** | **N**etwork **c**ontrol **pa**nel | Conexiones de red |
| **`firewall.cpl`** | — | Firewall de Windows |

> [!tip] Qué dice la extensión
> - **`.msc`**: consola de **administración** (*Microsoft Console*), se abre dentro de MMC.
> - **`.cpl`**: elemento del **panel de control** (*control panel*).
> - **`.exe`**: programa normal. La extensión se puede omitir.

`control netconnections` abre lo mismo que `ncpa.cpl`. `lusrmgr.msc` **no está en la edición Home**.

## 2. Escritorio remoto

`mstsc` es el **cliente**. Usa el protocolo **RDP**, puerto **3389** (TCP y UDP). Para que te dejen entrar, el otro equipo debe ser **Pro o superior** y tenerlo activado.

```
mstsc /v:192.168.1.50 /f
```

`/v:` indica el equipo y `/f`, pantalla completa.

## 3. Restaurar sistema

`rstrui` vuelve a un **punto de restauración** anterior: deshace cambios en archivos de sistema, controladores, registro y programas. **No toca tus documentos**.

> [!note] La ruta del test es antigua
> `%WINDIR%\SYSTEM32\RESTORE\RSTRUI.EXE` es la de Windows XP. Desde Vista está directamente en `%WINDIR%\System32\rstrui.exe`.

## 4. Telnet

**Terminal remota sin cifrar**, puerto **23**. Hoy solo se usa para **comprobar si un puerto está abierto**; para administrar se usa **SSH** (22).

> [!important] La sintaxis lleva un espacio, no dos puntos
> `telnet 192.168.1.10 80` ✅ · `telnet 192.168.1.10:80` ❌

- `telnet localhost 80` o `telnet 127.0.0.1 80`: prueba tu propio equipo.
- `0.0.0.0` significa «todas las interfaces» cuando un servidor **escucha**. **No es un destino** válido.
- El cliente Telnet no viene activado en Windows. Alternativa: `Test-NetConnection 192.168.1.10 -Port 80`.

## 🔑 Resumen ultra-rápido

- **mstsc** = escritorio remoto (RDP, **3389**). **lusrmgr.msc** = usuarios locales. **netplwiz** = cuentas. **magnify** = lupa. **rstrui** = restaurar.
- **ncpa.cpl** = `control netconnections` = conexiones de red. **firewall.cpl** = cortafuegos.
- `.msc` = consola; `.cpl` = panel de control.
- **`telnet ip puerto`**, con espacio. Puerto 23, sin cifrar.
