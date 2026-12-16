<!-- LDAP, directorio activo, factores de autenticación y DICAT | B4-T4 (LDAP), B4-T5 (seguridad) y B1-T8 (ENS) -->
> [!abstract] Qué vas a leer
> Cómo sabe una red **quién eres y qué puedes hacer**: el **servicio de directorio** (LDAP, Active Directory), los **factores de autenticación**, las cinco **dimensiones de seguridad** del ENS con el ataque que rompe cada una, y la protección de los puestos (EPP, EDR, XDR).

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes LDAP en **B4-T4**, la seguridad en **B4-T5** y el ENS en **B1-T8**.

## 1. El servicio de directorio

Es una **base de datos centralizada y jerárquica** con los usuarios, grupos, equipos y recursos de la red. Sirve para identificar, autenticar y dar permisos desde un solo sitio. Está pensada para **leer mucho y escribir poco**.

**Qué entra en el directorio**: lo que está **conectado a la red**: ordenadores, móviles, impresoras, servidores, NAS, routers, cámaras IP, lectores de huella, dispositivos IoT… y los usuarios. **Qué no**: un ratón, un escáner o una cámara enchufados por USB a un PC, porque no son recursos de la red, sino de ese equipo.

> [!tip] Permisos por grupos
> Para que diez personas impriman en color no se toca a las diez: se meten en el grupo «impresión en color» y el permiso se da **al grupo**.

### LDAP

**LDAP** = *Lightweight Directory Access Protocol*, el protocolo para **consultar** el directorio. Es la versión ligera de **DAP**, el protocolo del estándar **X.500**.

| Puerto | Uso |
|---|---|
| **389** | LDAP **en claro**. Se recomienda protegerlo con **STARTTLS**, que cifra la conexión ya abierta en el mismo puerto |
| **636** | **LDAPS**: LDAP sobre TLS desde el principio |

Los permisos se guardan en **ACL** (*Access Control List*): una tabla de **quién puede hacer qué** sobre un recurso.

### Productos

**Active Directory** (Microsoft), **OpenLDAP**, **Apache Directory Server**, **Red Hat Directory Server**, **Apple Open Directory**, **Oracle Internet Directory**, **Samba** (puede hacer de controlador de dominio) y **Azure Active Directory**, que desde 2023 se llama **Microsoft Entra ID**.

### Dos significados de «dominio»

| Dominio de Active Directory | Dominio de Internet |
|---|---|
| Conjunto de equipos, usuarios y recursos que comparten **directorio y políticas** | Nombre en la jerarquía **DNS** (`administracion.gob.es`) |

El **controlador de dominio** es el servidor, físico o virtual, que ejecuta **AD DS**: atiende los inicios de sesión, guarda las cuentas y aplica las políticas.

## 2. Entrar en un sistema: tres pasos

1. **Identificarse**: decir quién eres (usuario, DNI).
2. **Autenticarse**: **demostrarlo** (contraseña, certificado, OTP).
3. **Autorización**: el sistema decide **qué puedes hacer** según tu rol.

### Los factores

| Factor | Ejemplos |
|---|---|
| **Algo que sabes** | Contraseña, PIN |
| **Algo que tienes** | DNIe, tarjeta criptográfica, móvil que recibe un OTP |
| **Algo que eres** | Huella, cara, iris, retina |

> [!important] Un segundo factor tiene que ser de otro tipo
> Dos contraseñas no son 2FA; huella y cara, tampoco. Valen **contraseña + OTP** o **huella + PIN**.

- **OTP** (*One-Time Password*): contraseña **de un solo uso**.
- No se usan diez factores porque **la seguridad compite con la usabilidad**.
- **Mochila** o ***dongle***: aparato que hay que enchufar para que un programa funcione. ***Appliance***: equipo dedicado a una sola función.

## 3. DICAT: las cinco dimensiones del ENS

| Dimensión | Qué garantiza | Ataque que la rompe |
|---|---|---|
| **D**isponibilidad | Los autorizados acceden **cuando lo necesitan** | **DoS / DDoS** |
| **I**ntegridad | Nadie lo ha **alterado** sin permiso | ***Tampering*** |
| **C**onfidencialidad | No se **revela** a no autorizados | ***Eavesdropping*** (escucha) |
| **A**utenticidad | La entidad **es quien dice ser** y el origen de los datos es el que consta | **Suplantación** (*spoofing*) |
| **T**razabilidad | Se sabe **quién hizo qué y cuándo** | **Borrado o alteración de logs** |

> [!tip] La pareja que se confunde
> **Integridad** = el **contenido** no ha cambiado. **Autenticidad** = el **origen** es verdadero.

La firma electrónica suma integridad y autenticidad, y añade un efecto jurídico: el **no repudio** (no puedes negar que firmaste). «Resiliencia» no es una dimensión del ENS.

## 4. Proteger los puestos

Un ***endpoint*** es el equipo final del usuario: PC, portátil, móvil.

| Sigla | Significado | Idea |
|---|---|---|
| **EPP** | *Endpoint Protection Platform* | **Prevención**: antivirus por firmas. No ve bien el *malware* de **día cero** |
| **EDR** | *Endpoint Detection and Response* | **Detectar y responder** según el **comportamiento** |
| **XDR** | *eXtended Detection and Response* | Como EDR, pero cruza también red, correo, nube e identidades |

> [!note] Matiz
> El test describe el EDR como «ejecutar en una *sandbox*». Es una técnica posible, pero lo que define a un EDR es **vigilar de forma continua** lo que pasa en el equipo y **poder reaccionar** (aislarlo, matar el proceso).

**WSUS** (*Windows Server Update Services*) reparte actualizaciones de Windows. **SCCM** (*System Center Configuration Manager*) gestiona grandes parques: equipos, aplicaciones y despliegues. Pasó a llamarse **MECM** (*Microsoft Endpoint Configuration Manager*) y hoy Microsoft lo llama **Configuration Manager**.

## 5. Un poco de derecho

- **RGPD** = **Reglamento (UE) 2016/679**. Protege datos de **personas físicas**, no jurídicas. Su **artículo 9** regula las **categorías especiales** (salud, ideología, biometría…).
- **Asociación**: unión de **personas** para un fin lícito. **Fundación**: un **patrimonio** afectado a un fin de interés general. Las dos son **sin ánimo de lucro**, a diferencia de las sociedades de capital.

## 🔑 Resumen ultra-rápido

- Directorio = base de datos **jerárquica** y centralizada. **LDAP** deriva de **DAP / X.500**. **389** en claro (con STARTTLS) y **636** LDAPS.
- El **controlador de dominio** ejecuta AD DS. Azure AD = **Entra ID**.
- Identificar → autenticar → autorizar.
- Factores: sabes, tienes, eres. 2FA exige **tipos distintos**. OTP = un solo uso.
- **DICAT**: DoS ataca D; *tampering*, I; *eavesdropping*, C; suplantación, A; borrar logs, T.
- **EPP** previene por firmas; **EDR** detecta por comportamiento y responde; **XDR** lo extiende.
- SCCM → MECM → Configuration Manager.
- RGPD = 2016/679; categorías especiales = **art. 9**; solo personas físicas.
