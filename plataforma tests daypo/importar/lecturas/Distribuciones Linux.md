<!-- Familias, filosofías y rasgos de cada distribución | B2-T4.3 -->
> [!abstract] Qué vas a leer
> Las **distribuciones Linux** del test. Aprende las **tres grandes familias** y el rasgo único de cada una; casi todo lo demás se deduce.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Las familias

| Familia | Paquetes | Derivadas |
|---|---|---|
| **Debian** | `.deb`, `apt` | **Ubuntu**, Whonix, MX Linux |
| **Ubuntu**, hija de Debian | `.deb`, `apt` | **Mint**, Kubuntu, Pop!_OS, Trisquel |
| **Red Hat** | `.rpm`, `dnf` | Fedora, **RHEL**, CentOS |
| **Arch** | `pacman` | **Manjaro** |
| Independientes | El suyo | Slackware, Gentoo, **Solus**, openSUSE |

> [!tip] El árbol que más cae
> **Debian → Ubuntu → Mint.** Y **Fedora → RHEL → CentOS.**

## 2. El rasgo único de cada una

| Distribución | Lo que la identifica |
|---|---|
| **Ubuntu** | Sencilla, gran comunidad, escritorio GNOME |
| **Kubuntu** | Ubuntu con **KDE Plasma**; personalización |
| **Linux Mint** | Escritorio fácil; creó **Cinnamon** |
| **Debian** | **Estabilidad** y seguridad |
| **Fedora** | Comunidad con apoyo de Red Hat; para desarrollo |
| **RHEL** | **Empresarial**, con soporte comercial de pago |
| **openSUSE** | KDE o GNOME; usa RPM y la herramienta YaST |
| **Arch** | ***Rolling release***, filosofía **KISS**, para expertos |
| **Manjaro** | Arch, pero **fácil** |
| **Gentoo** | Compila desde el código fuente con **Portage**; difícil |
| **Slackware** | De las más **antiguas**; estable |
| **Solus** | Desde cero; paquetes **eopkg**, derivado de PiSi |
| **Puppy** | Muy **ligera**, para equipos viejos (JWM, Openbox) |
| **Whonix** | Anonimato: **dos** máquinas virtuales, una de ellas pasarela **Tor** |
| **Pop!_OS** | De System76, con GNOME |

> [!important] *Rolling release*
> No hay «versión 12» que instalar: el sistema se actualiza **de forma continua**. Es lo contrario de las versiones fijas de Debian o Ubuntu LTS.

## 3. Android

Usa el **kernel Linux**, pero **no** es una distribución tradicional: no lleva las herramientas GNU ni sus gestores de paquetes. Está pensado para móviles y sistemas embebidos.

## 4. Errores del test

> [!warning] Dos respuestas corregidas en la web
> - **Ubuntu sí está basada en Debian.** El test lo daba por incorrecto.
> - **RHEL sí es Linux.** El test marcaba «no está basado en Linux» como correcta.

> [!warning] MX Linux
> El test la empareja con Cinnamon. Su escritorio principal es **Xfce**. En esa pregunta se deduce por descarte: Trisquel es la basada en Ubuntu y Pop!_OS la de GNOME.

## 🔑 Resumen ultra-rápido

- Debian → Ubuntu → Mint y Kubuntu. Fedora → RHEL → CentOS. Arch → Manjaro.
- Arch: *rolling release*, KISS, expertos. Gentoo: Portage, código fuente.
- Solus: eopkg (viene de PiSi). Puppy: ligera. Whonix: Tor y dos máquinas.
- Kubuntu = KDE. Mint = Cinnamon. Slackware = antigua.
- Android: kernel Linux, pero no distribución tradicional.
