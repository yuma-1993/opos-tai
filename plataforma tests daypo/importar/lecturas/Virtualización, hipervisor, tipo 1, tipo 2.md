> [!abstract] Qué vas a leer
> Es el test más largo de los de Daypo (91 preguntas) y va mucho más allá de «tipo 1 o tipo 2». Esta lectura lo ordena así: **qué es un hipervisor** y sus **tipos** (con sinónimos y el híbrido); **cada producto en su tipo**; **paravirtualización, anillos y emulación**; los **«sabores»** de la virtualización (máquina, contenedor, escritorio, almacenamiento, red); **Docker y la orquestación**; **VDI frente a escritorio remoto**; y un repaso de lo que se cuela de otros temas (serialización, YAML, gestión de la configuración, clúster y grid).

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. La base ya está en **B4-T3.2.1 Virtualización** (tipos, VT-x, almacenamiento, VDI, OVF/OVA, contenedores, Kubernetes) y en **B4-T3.2.2 Docker**. Lo que faltaba (sinónimos, híbrido, paravirtualización y anillos, emulación, el catálogo de productos, VDI frente a escritorio remoto, consolidación, orquestación y coreografía) se ha añadido en **B4-T3.2.1** como complemento naranja.

## 1. Qué es un hipervisor

Un **hipervisor** (*hypervisor*) o **monitor de máquina virtual** (**VMM**, ***Virtual Machine Monitor***) es una **capa de software** que **virtualiza el hardware** para que en un mismo ordenador funcionen **a la vez varios sistemas operativos** (o uno solo). El nombre amplía el de **«supervisor»**, que era como se llamaba antes al núcleo del sistema operativo: el hipervisor está **por encima** de los supervisores.

- Hoy **hipervisor y VMM son sinónimos**. El test hace un matiz: al de **tipo 1** se le suele llamar **hipervisor** (muy pequeño, hace pocas cosas) y al de **tipo 2**, **VMM** (hace bastantes más). Los distractores dan la vuelta a esa pareja.
- ¿Qué virtualiza? **Las dos respuestas valen**: por **debajo** virtualiza **hardware**; visto **desde fuera**, lo que se ve es un **sistema operativo** funcionando.
- Lo **común a todas** las tecnologías de virtualización es la **ocultación de los detalles técnicos** mediante **encapsulación**: el usuario no tiene que conocerlos (**transparencia**). No es «simular el hardware completo», porque los contenedores no lo hacen.

> [!tip] La máquina virtual de Java también es virtualización
> La **JVM** virtualiza un **procesador imaginario** que ejecuta ***bytecode***. Por eso el mismo `.class` funciona en Windows, Linux o Mac.

## 2. Los tipos de hipervisor

| Tipo | Sinónimos | Dónde se ejecuta | Más próximo al hardware |
|---|---|---|---|
| **Tipo 1** | **Nativo**, ***bare metal*** (**metal desnudo**), *unhosted* | **Directamente sobre el hardware**. Las máquinas virtuales van encima y todo acceso al hardware pasa por él | **El hipervisor** |
| **Tipo 2** | ***Hosted***, **alojado** | Como una **aplicación** dentro de un **sistema operativo anfitrión** (*host*) | **El sistema operativo anfitrión** |
| **Híbrido** | — | Hay un SO anfitrión **y** un hipervisor que **unas veces** va directo al hardware (como el tipo 1) y **otras** usa los servicios del anfitrión (como el tipo 2) | — |

Los dos enfoques más habituales para virtualizar servidores o puestos son, por tanto, **alojado (*hosted*) y *bare metal***, cada uno con su tipo de hipervisor. Ni «paralela», ni «balanceada», ni «*full metal*».

> [!tip] Cómo no liarse con los sinónimos
> ***Hosted*** = «hospedado» = tiene un **anfitrión** (un SO debajo) → **tipo 2**. ***Bare metal*** = va sobre el «metal desnudo», sin nada debajo → **tipo 1**. Y **virtualización parcial** **no** es sinónimo de tipo 2: es otra cosa (ver el apartado 4).

## 3. Cada producto en su tipo

| Producto | Tipo | Notas |
|---|---|---|
| **VMware ESXi** | **1** | El hipervisor de VMware |
| **VMware vSphere** | **1** | La **suite** de VMware: ESXi + vCenter para gestionarlo |
| **VMware Workstation** (y Player) | **2** | Windows y Linux. Player es la versión gratuita y es de máquinas virtuales, **no** de VDI |
| **VMware Fusion** | **2** | Para **Mac** |
| **Parallels Desktop** | **2** | Windows en **Mac**. Es de la empresa **Parallels**, no de VMware: «VMware Parallels» **no existe** |
| **Oracle VirtualBox** (Oracle VM VirtualBox) | **2** | El hipervisor doméstico típico |
| **Oracle VM** (Server) | **1** | Basado en Xen. No confundir con VirtualBox |
| **Xen** | **1** | Nació en la **Universidad de Cambridge**. Desde 2013 es el **Xen Project** de la Linux Foundation (libre) |
| **Citrix Hypervisor** (antes XenServer) | **1** | Basado en Xen |
| **KVM** | **1** | Ver abajo |
| **Proxmox VE** | **1** | Libre; combina KVM y contenedores LXC |
| **Red Hat Enterprise Virtualization (RHEV)** | **1** | Basado en KVM |
| **Hyper-V** (Microsoft) | **1** (el test admite «1 y 2») | Ver aviso |
| **QEMU** | **2** | Emulador y virtualizador. Con KVM pone la parte de usuario |
| **OpenStack** | (el test dice **1**) | En realidad no es un hipervisor, sino una **plataforma de nube** que gestiona hipervisores (normalmente KVM) |

> [!important] Hyper-V: tu nota dice tipo 1
> El test admite «12» (tipo 1 y tipo 2 a la vez) porque Hyper-V existe en servidores y también se activa en un Windows de escritorio, donde «parece» de tipo 2. Pero en los dos casos Hyper-V se coloca **debajo** de Windows, sobre el hardware. Tu nota de **B4-T3.2.1** lo dice así: **Hyper-V = tipo 1**. En el examen, tipo 1.

### KVM

**KVM** (***Kernel-based Virtual Machine***, máquina virtual basada en el núcleo) convierte el **núcleo de Linux** en un hipervisor para hacer **virtualización completa**. Es un **módulo del núcleo** llamado **`kvm.ko`** (no `kvm.io`) más herramientas en el espacio de usuario, todo **software libre**. Está en Linux **desde la versión 2.6.20**. Lo creó Qumranet, empresa que **compró Red Hat** (de ahí RHEV).

A veces se piensa que es de tipo 2 porque hay un Linux «debajo», pero el hipervisor **es el propio núcleo**: por eso se clasifica como **tipo 1**.

### Los de código abierto

**Proxmox VE**, el **Xen Project** y XenServer (la versión libre) son **de código abierto**. **VMware** y **PowerVM** (de IBM) son **propietarios**. La **versión comercial** de XenServer también es propietaria.

**Virtuozzo** es una **empresa** de virtualización. Su solución es *bare metal* (tipo 1) y junta **contenedores**, **máquinas virtuales basadas en KVM** y **almacenamiento definido por software**. No hay que confundirla con los gestores documentales del mismo test: **Alfresco** (que además es un BPM), **Nuxeo**, **Documentum** y **Magnolia**.

Y las dos invenciones que pone el test: **VJava** no es una plataforma de virtualización, ni **PackerBox** una tecnología de contenedores (es una empresa de alquiler de contenedores **físicos**).

## 4. Cómo se virtualiza: completa, parcial, paravirtualización y emulación

| Modelo | Qué hace |
|---|---|
| **Virtualización completa** (la corriente) | Simula **todo el hardware** que hace falta para que funcione un SO invitado **sin modificar** (de la misma CPU). Cada máquina virtual tiene **sus propios recursos**, aisladas entre sí |
| **Virtualización parcial** | Simula **gran parte** del hardware (sobre todo los **espacios de direcciones**), pero **no todo**. Permite compartir recursos y alojar procesos, pero **no** sistemas operativos invitados **separados**. Histórica: CTSS, IBM M44/44X |
| **Virtualización sobre SO** | Un SO anfitrión con una aplicación de virtualización encima; cada máquina virtual es autónoma |
| **Paravirtualización** | El SO invitado **está modificado**: sabe que está virtualizado y, en vez de hablar con un hardware virtual, **pide las cosas directamente al hipervisor** |
| **Emulación** | La máquina virtual es de **otro procesador** (por ejemplo, ARM64 sobre una CPU x86-64): hay que **traducir** cada instrucción |

### Paravirtualización

- **Quién se modifica**: el **invitado** (*guest*, el de arriba), **antes** de instalarlo. No el anfitrión.
- **Para qué**: para **no emular** un hardware completo. Así se gana **rendimiento**, que es en lo que pone el énfasis (no en la compatibilidad, que empeora porque hay que modificar el SO).
- **Aspecto colaborativo**: los invitados modificados **comparten recursos y colaboran**, en vez de que cada uno simule su hardware por su cuenta.
- Suele ir con **virtualización parcial** (recursos compartidos), pero **no siempre**: «siempre» es falso.
- En el modelo cliente/servidor: si cada cliente funciona sobre una **imagen virtual del hardware** con un SO **sin modificar**, es el **modelo de máquina virtual**. Si cada cliente **hace las peticiones al hipervisor** con un SO **modificado**, es el **modelo paravirtual**.

### Llamadas al sistema e hiperllamadas

| Llamada | Quién la hace | A quién |
|---|---|---|
| ***System call*** (llamada al sistema) | Un **programa** de usuario | Al **sistema operativo**, para que haga algo privilegiado |
| ***Hypercall*** (hiperllamada) | Un **sistema operativo invitado** | Al **hipervisor**, para lo que no debe hacer él directamente sobre el hardware |

La *hypercall* es a la virtualización lo que la *system call* es al sistema operativo, y es la herramienta de la **paravirtualización**.

### Los anillos de privilegio

Los procesadores x86 tienen **anillos** de privilegio: en el **anillo 0** va el **núcleo** (todo permitido) y en el **3**, las **aplicaciones**.

- ***Ring deprivileging*** (**quitar privilegios de anillo**): en la virtualización general (tipo 1 y tipo 2), el **núcleo del invitado** se ejecuta en un anillo **menos privilegiado** de lo normal, porque el **anillo 0** ya lo tiene otro: el **hipervisor** en el tipo 1 o el **SO anfitrión** en el tipo 2. Así el invitado **no puede** ejecutar instrucciones privilegiadas, ni tocar el código y los datos del hipervisor, ni manejar el hardware a bajo nivel.
- Con **Intel VT-x** y **AMD-V** esto cambia: el invitado lleva su núcleo en un **anillo 0 «no raíz»** y el hipervisor manda desde el **modo raíz**. Por eso el test dice que no es una regla universal.
- En la **paravirtualización** no hay que engañar al invitado: como está modificado, en vez de ejecutar las instrucciones sensibles hace **hiperllamadas**.

> [!important] VT-x
> Las **extensiones de Intel** para la virtualización son **Intel VT** (**VT-x**). Las de AMD, **AMD-V**. «Intel Hyper-V» no existe: Hyper-V es de Microsoft.

**MMU** (***Memory Management Unit***) es la unidad de gestión de memoria del procesador: **traduce las direcciones virtuales** que usa un programa o un SO a **direcciones físicas** de la RAM. En virtualización hay que traducir dos veces (del invitado al anfitrión y de este a la RAM), y VT-x lo hace por hardware.

### Emulación frente a virtualización

En la **virtualización**, la mayoría de las instrucciones del invitado se ejecutan **directamente** en la CPU real, porque es del mismo tipo. En la **emulación** no hay correspondencia posible: una CPU x86-64 no entiende ARM64, así que hay que **traducir** cada instrucción. Es mucho más lento. Además, un emulador **no** crea hardware virtual.

## 5. Los «sabores» de la virtualización

| Qué se virtualiza | Se llama |
|---|---|
| Un **sistema operativo completo** | **Máquina virtual** |
| **Solo una aplicación** concreta | **Contenedor** virtual de aplicación (**contenerización**) |
| Un **escritorio** con iconos de acceso a servicios | **Escritorio virtual** = **VDI** (***Virtual Desktop Infrastructure***) |
| El **almacenamiento** | En **servidor**, en **dispositivo de almacenamiento** o en **red** (NAS, SAN) |
| La **red** | **Virtualización de red**; con **SDN** (***Software Defined Networking***), el **control** de la red se separa del hardware que mueve los paquetes y se maneja todo **con software** |

El **escritorio remoto** **no** es un tipo de virtualización (ver el apartado 7). Y «virtualización tipo 1 *bare metal*» **no** es un tipo de virtualización **de almacenamiento**: virtualiza la máquina entera.

**Citrix XenApp** (luego XenApp Server y hoy **Citrix Virtual Apps**) es virtualización **de aplicaciones**, no un hipervisor.

**OVF** (***Open Virtualization Format***) es el estándar abierto para **empaquetar y distribuir** máquinas virtuales y el software que se ejecuta en ellas: el descriptor de la máquina y sus componentes. **OVA** (***Open Virtualization Appliance***) mete un OVF entero en **un único archivo TAR**. Es decir: el OVF empaqueta la máquina y el OVA empaqueta el OVF.

## 6. Contenedores, Docker y orquestación

Un **contenedor** es un **envoltorio** (*wrapper*) donde una aplicación se ejecuta **ella sola**, como **uno o más procesos aislados** del resto del sistema, dentro de un único servidor físico o virtual. **No** virtualiza un SO completo: comparte el núcleo del anfitrión.

**Ventajas**: **portabilidad**, **sencillez**, **flexibilidad** y **ligereza**. No es «altísima complejidad» ni «solo para Java».

### Docker

**Docker** es software **libre y de código abierto** para crear y gestionar **contenedores de aplicaciones**. Es **falso** que sea «una solución **propietaria** de virtualización del SO». Sí es verdad que:

- un contenedor Docker se despliega en **cualquier sistema** que soporte la tecnología;
- **arrancar un contenedor = arrancar un proceso** en el sistema;
- el contenedor lleva **las dependencias** que necesita la aplicación.

| Pieza | Qué es |
|---|---|
| **Dockerfile** | Archivo de **texto** con los **pasos** para construir la imagen. Es como una **receta**: sistema base, ficheros que copiar, paquetes que instalar, comando de arranque |
| **Imagen** | La **plantilla** ya construida |
| **Contenedor** | La imagen **ejecutándose** |
| **Volumen** (*Docker volume*) | La estructura **lógica** para **guardar datos de forma permanente** o compartirlos entre contenedores. No es una partición del disco (eso es almacenamiento físico) ni un SGBD |

### Orquestación y coreografía

Coordinar varios módulos, aplicaciones o contenedores para que trabajen juntos se llama **composición**. Hay dos formas:

| Composición | Cómo |
|---|---|
| **Orquestación** | Hay un **nodo central** que controla y coordina a los demás, **como un árbitro** (o un director de orquesta) |
| **Coreografía** | **No** hay nodo central: los módulos son **iguales** (*peer to peer*) y se coordinan **pasándose mensajes** |

«Abstracción» no es un tipo de composición.

**Para componer y gestionar contenedores**: **Kubernetes** (k8s), **Docker Swarm** y **Portainer** (este es más bien una consola web para gestionarlos). **OpenShift** es la plataforma de Red Hat basada en Kubernetes.

> [!important] Lo que no es de contenedores
> **Jira** y **Bitbucket** son de **Atlassian**: gestión de proyectos y repositorios Git. **TomEE**, **GlassFish** y **WildFly** son **servidores de aplicaciones Java**. Ojo: en Java EE se habla de «contenedor web» o «contenedor de EJB», pero eso **no** tiene nada que ver con Docker. **LXC** (*Linux Containers*) **sí** es de contenedores.

## 7. VDI frente a escritorio remoto

| | **Escritorio virtual (VDI)** | **Escritorio remoto** (*terminal server*) |
|---|---|---|
| Qué es | **Separar** el escritorio del usuario (sus datos y programas), que **ya no es físico**, de la **máquina** que hace el procesamiento, en remoto | **Conectarse a otro ordenador** por la red y manejarlo desde el tuyo. El escritorio de destino **es físico** |
| Para qué | Dar a cada usuario un escritorio **controlado y aislado** (*sandbox*): accede a lo que le dejan, sin tocar el registro ni nada crítico | Asistencia remota, trabajar en tu PC de la oficina desde casa |
| Productos y protocolos | **Citrix** (software comercial de VDI), **VMware Horizon** | **RDP** (*Remote Desktop Protocol*, Microsoft), **VNC** (***Virtual Network Computing***, el equivalente libre en Linux), TeamViewer |

> [!important] No son lo mismo
> VDI **es** virtualización; el escritorio remoto **no**. Lo que aporta la VDI es **aislamiento sobre los recursos y control sobre los puestos**. Los distractores: VDI **no** se basa solo en Citrix XenApp; la VDI **no** crea un SO en el ordenador **local** (todo está en el servidor); y no da «ratios de 10 a 1 respecto a servidores de terminales».

Las siglas: **VDI** = ***Virtual Desktop Infrastructure*** (infraestructura de escritorios virtuales). Ni *Interface*, ni *Domain*, ni *Drive*, ni «DVI» (eso es un conector de vídeo).

## 8. Por qué se virtualiza: consolidación de servidores

Antes de la virtualización, los **CPD** estaban llenos de servidores físicos **desaprovechados**. El primer paso de casi todo proyecto de virtualización es la **consolidación de servidores**: reestructurar el CPD para pasar de **muchos servidores físicos a pocos**, cada uno con varias máquinas virtuales. Así se reducen costes (mantenimiento, energía, administración) y se gana control. Se consigue con la **virtualización**, no solo de máquinas virtuales: también de contenedores, escritorios, etc.

| Ventaja | ¿Sí o no? |
|---|---|
| Reducción de los **costes de administración** | **Sí** |
| **Eficiencia energética** | **Sí** |
| Mayor **aprovechamiento** de los servidores | **Sí** |
| **Gestión agrupada** (*pooled*) de recursos en todo el CPD | **Sí** |
| **Más rendimiento** de las aplicaciones | **No**: una aplicación virtualizada nunca va más rápida que en una máquina dedicada |
| **Poca RAM** | **No**: la **RAM** es justo el **cuello de botella** para meter más máquinas virtuales en un servidor |

Al **dimensionar** los servidores de una infraestructura virtualizada hay que tener en cuenta el **almacenamiento**, la **ubicación física** (la consolidación ocupa menos espacio) y la **RAM**. La **red LAN** es lo que **menos** influye, según el test: basta con buen ancho de banda, y las máquinas virtuales de un mismo servidor se comunican sin salir a la LAN.

La virtualización **no es nueva**: ya se usaba en los **mainframes** mucho antes de llegar a x86.

## 9. Lo que se cuela de otros temas

| Concepto | Qué es |
|---|---|
| **Serialización** | Convertir un objeto en una **secuencia de bytes** para guardarlo (memoria, BD, archivo) o transmitirlo. Sirve para **guardar el estado del objeto** y recrearlo después (**deserialización**) |
| **YAML** | Formato de **serialización de datos legible por humanos**, inspirado en **XML** (no HTML), C, Python, Perl y el formato del correo electrónico. Hoy significa *YAML Ain't Markup Language* |
| **XML** / **JSON** | *eXtensible Markup Language* / *JavaScript Object Notation*: también para compartir datos |
| **SCCM** → **MECM** | *System Center Configuration Manager*, de Microsoft, para gestionar la configuración y el software de equipos y móviles. Desde la **versión 1910** se llama ***Microsoft Endpoint Configuration Manager*** (MECM), y con **Intune** gestiona también macOS, Linux, Android e iOS |
| **Gestión de la configuración** | **Nix**: libre. **Puppet, Ansible, Chef, Terraform y Salt**: con versión libre **y** versión propietaria |
| **Clúster** | Ordenadores **cercanos y homogéneos**, unidos por una **LAN rápida**, que funcionan como **un solo supercomputador** |
| **Grid** (computación en malla) | Ordenadores **lejanos y heterogéneos**, unidos por una **red amplia** (Internet), que funcionan como uno solo |
| **Deduplicación** | Técnica de copia de seguridad que **elimina los bloques repetidos** y guarda una sola copia |
| **Mockup** (maqueta) | **Borrador visual** de una web o aplicación en la fase de diseño |
| **Maqueta virtual** (según el test) | Programa que **simula una terminal de mainframe**. No es lo mismo que una máquina virtual, un contenedor ni un VDI |
| **Telnet / SSH** | Shell remoto **inseguro** (puerto **23**, sin cifrar) / **seguro** (puerto **22**, cifrado) |
| **X11** | El sistema gráfico de **Unix/Linux**, no de Microsoft |

## 🔑 Resumen ultra-rápido

- Hipervisor = VMM (*Virtual Machine Monitor*): capa de software que virtualiza el hardware para varios SO a la vez. Por debajo virtualiza hardware; desde fuera, un SO. Lo común a toda virtualización: ocultar los detalles (encapsulación, transparencia).
- **Tipo 1** = nativo, *bare metal*, metal desnudo, *unhosted*: sobre el hardware. **Tipo 2** = *hosted*, alojado: sobre un SO anfitrión. **Híbrido**: a veces uno y a veces otro.
- Tipo 1: ESXi, vSphere, Xen (Cambridge; Xen Project, libre), Citrix Hypervisor, Oracle VM, KVM (`kvm.ko`, Linux 2.6.20), Proxmox VE, RHEV, **Hyper-V** (tu nota: tipo 1; el test admite «12»). Tipo 2: Workstation/Player, Fusion (Mac), Parallels (Mac, no es de VMware), VirtualBox, QEMU.
- **Paravirtualización**: el **invitado se modifica** y hace **hypercalls** al hipervisor en vez de usar hardware virtual → **rendimiento**. Suele ir con virtualización parcial, pero no siempre.
- Completa = todo el hardware, SO sin modificar, recursos propios. Parcial = parte del hardware (espacios de direcciones), sin SO separados. **Emulación** = otra CPU (traducir instrucciones).
- *Ring deprivileging*: el núcleo del invitado sale del anillo 0 (lo tiene el hipervisor en el tipo 1 o el anfitrión en el tipo 2). Con **VT-x / AMD-V**: anillo 0 «no raíz». MMU = traduce direcciones virtuales a físicas.
- SO completo = **máquina virtual**; una aplicación = **contenedor**; escritorio = **VDI** (*Virtual Desktop Infrastructure*). Almacenamiento: en servidor, en dispositivo, en red. **SDN** = la red controlada por software. **OVF** empaqueta la máquina; **OVA** = OVF en un TAR.
- Contenedores: portables, sencillos, flexibles, ligeros. **Docker** = libre (no propietario); Dockerfile (receta) → imagen (plantilla) → contenedor (ejecutándose); **volumen** = persistencia. Orquestadores: Kubernetes, Docker Swarm, Portainer. No son de contenedores: Jira, Bitbucket, TomEE, GlassFish, WildFly.
- Composición: **orquestación** (nodo central) frente a **coreografía** (entre iguales, con mensajes).
- **VDI ≠ escritorio remoto**: VDI separa el escritorio de la máquina y aporta aislamiento y control (Citrix, Horizon); el remoto maneja un PC físico (RDP, **VNC** = *Virtual Network Computing*).
- Consolidación de servidores = primer paso. Ventajas: costes, energía, aprovechamiento, gestión agrupada. **No**: más rendimiento ni poca RAM (la RAM es el cuello de botella). Lo menos crítico al dimensionar: la LAN.
- Clúster = cercanos y homogéneos (LAN); grid = lejanos y heterogéneos (Internet). SCCM → MECM (1910). Telnet 23 inseguro, SSH 22 seguro.
