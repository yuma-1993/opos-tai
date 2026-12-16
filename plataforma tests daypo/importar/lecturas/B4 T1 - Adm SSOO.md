<!-- IaC, LVM, DAS/NAS/SAN y copias | B4-T1.1 y B4-T3 -->
> [!abstract] Qué vas a leer
> Cuatro asuntos de administración de sistemas: **automatizar** (IaC y CCA), ampliar discos con **LVM**, los tres modelos de **almacenamiento** y las **copias** con RPO y RTO.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Automatizar

| Sigla | Qué es |
|---|---|
| **IaC** | *Infrastructure as Code*: la infraestructura se **define en código** (Terraform) |
| **CCA** | *Continuous Configuration Automation*: automatiza la **configuración** de los equipos (Ansible, Puppet, Chef, SaltStack) |

| Herramienta | ¿Agente? |
|---|---|
| **SaltStack** | Sí, el *minion*, instalado **en los nodos** |
| Puppet, Chef | Sí |
| **Ansible** | **No**: entra por SSH |

## 2. LVM

*Logical Volume Manager*: una capa entre los discos y los sistemas de archivos que permite **cambiar tamaños** sin reparticionar.

| Nivel | Sigla | Qué es |
|---|---|---|
| Físico | **PV** | El disco o la partición |
| Grupo | **VG** | La bolsa que suma varios PV |
| Lógico | **LV** | El trozo que se formatea y se monta |

> [!tip] Imagen
> Los PV son **botellas**, el VG es la **jarra** donde las viertes y los LV son los **vasos** que sirves.

> [!important] Ampliar un LV
> 1. `lvextend`: crece el volumen.
> 2. `resize2fs`: crece el **sistema de archivos** (ext4). En XFS es `xfs_growfs`.

> [!warning] No ejecutes `mkfs`
> La respuesta del test sigue con `mkfs.ext4` y `mount`. Son los pasos de un volumen **nuevo**. Al **ampliar**, `mkfs` **borraría los datos**. En el test márcala, porque es la única que empieza bien; en un supuesto, no lo escribas.

## 3. DAS, NAS y SAN

| | **DAS** | **NAS** | **SAN** |
|---|---|---|---|
| Conexión | Directa a **un** servidor | Red local | Red **dedicada** al almacenamiento |
| Acceso | **Bloque** | **Fichero** | **Bloque** |
| Protocolos | SATA, SAS | NFS, SMB/CIFS | Fibre Channel, iSCSI |

> [!tip] La «N» de NAS
> **NAS** sirve ficheros: es la única de las tres que no trabaja por bloques.

En la SAN:

- **HBA**: la tarjeta del servidor. Se identifica con un **WWN** de **64 bits**, parecido a una MAC.
- **Zoning**: en el **switch**, quién ve a quién.
- **LUN masking**: en la **cabina**, qué discos lógicos ve cada servidor.

> [!note] ZFS y LTFS
> **LTFS** es el sistema de ficheros de las **cintas** (LTO). El test asocia **ZFS** a la NAS; muchas cabinas lo usan, aunque no es obligatorio.

## 4. Copias de seguridad

| Sigla | Pregunta | Mira hacia |
|---|---|---|
| **RPO** | ¿Cuántos **datos** puedo perder? | **Antes** del desastre |
| **RTO** | ¿Cuánto **tiempo** puedo tardar en volver? | **Después** |

> [!example] Copia nocturna
> Copias a las 00:00 y el fallo es a las 10:00: pierdes 10 horas de datos, que es lo que mide el RPO. Si vuelves a las 13:00, has tardado 3 horas: eso lo mide el RTO.

**Rotación GFS** (abuelo, padre, hijo): copias diarias, semanales y mensuales que se reutilizan. El esquema del test son **21 cintas**, rotando cada **5 días**, y cubre **un año**.

## 🔑 Resumen ultra-rápido

- IaC define en código; CCA configura equipos. SaltStack: agente en los nodos. Ansible: sin agente.
- LVM: PV → VG → LV. Ampliar: `lvextend` y `resize2fs`, sin `mkfs`.
- DAS y SAN por bloque; NAS por fichero.
- WWN de 64 bits. *Zoning* en el switch; *LUN masking* en la cabina.
- RPO antes (datos); RTO después (tiempo). Cintas: LTFS.
