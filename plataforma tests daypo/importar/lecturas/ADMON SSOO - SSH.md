<!-- Instalación, ficheros y claves de SSH | B4-T1.1 y B4-T7 -->
> [!abstract] Qué vas a leer
> **SSH** en Linux: qué paquete instala qué, qué fichero configura a quién y dónde vive cada **clave**. La trampa del test es siempre la misma: ¿esto está en el **cliente** o en el **servidor**?

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Qué es

**SSH** (*Secure Shell*) abre una sesión remota **cifrada**. Usa el puerto **22/TCP** y sustituyó a Telnet (23), que viaja en claro.

| Pieza | Papel |
|---|---|
| `ssh` | Programa **cliente** |
| `sshd` | *Daemon* **servidor**, que espera conexiones |

> [!tip] La «d» final
> `sshd` lleva la **d** de *daemon*: es el que escucha. Lo mismo pasa con `httpd` o `crond`.

## 2. Instalar

- `apt install openssh-server` instala **sshd**, para que la máquina **reciba** conexiones.
- `apt install openssh-client` instala el cliente, para **conectarse** a otras.

## 3. Los ficheros de configuración

| Fichero | Configura |
|---|---|
| `/etc/ssh/ssh_config` | El **cliente** |
| `/etc/ssh/sshd_config` | El **servidor** |
| `~/.ssh/config` | El cliente, solo para ese usuario |

> [!important] Una letra lo cambia todo
> `ssh_config` es el cliente y `sshd_config` es el servidor. En el segundo están `Port`, `PermitRootLogin` y `PasswordAuthentication`.

Tras cambiar el del servidor hay que recargarlo: `systemctl restart ssh` (o `sshd`, según la distribución).

## 4. Las claves

| Fichero | Dónde vive | Qué guarda |
|---|---|---|
| `~/.ssh/id_rsa` | **Cliente** | Clave **privada**. Nunca se comparte |
| `~/.ssh/id_rsa.pub` | Cliente, y se copia | Clave **pública** |
| `~/.ssh/authorized_keys` | **Servidor**, en el *home* del usuario | Claves públicas de quien puede entrar **sin contraseña** |
| `~/.ssh/known_hosts` | **Cliente** | Huellas de los servidores ya conocidos |

> [!example] Cómo entras sin contraseña
> 1. En tu equipo: `ssh-keygen` crea la pareja de claves.
> 2. `ssh-copy-id usuario@servidor` añade tu pública a su `authorized_keys`.
> 3. Al conectar, el servidor te plantea un reto que solo resuelve quien tiene la privada.

**`known_hosts`** protege del ataque *Man-in-the-Middle*: si la huella de un servidor cambia de golpe, SSH avisa. Puede ser una reinstalación legítima o alguien suplantándolo.

> [!tip] Para no cruzarlos
> **authorized_keys** = a quién **dejo entrar** (servidor). **known_hosts** = a qué máquinas **conozco** (cliente).

> [!note] Hoy
> Las versiones recientes de OpenSSH crean por defecto claves **Ed25519** (`id_ed25519`) en lugar de RSA. El reparto es idéntico.

## 🔑 Resumen ultra-rápido

- SSH, puerto 22, cifrado. `sshd` es el servidor.
- `ssh_config` cliente; `sshd_config` servidor.
- `id_rsa` privada, no sale del cliente; `id_rsa.pub` pública, se copia.
- `authorized_keys` en el servidor; `known_hosts` en el cliente, contra MitM.
