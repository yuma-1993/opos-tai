<!-- Los patrones creacionales y estructurales con casos | B3-T4.1 -->
> [!abstract] Qué vas a leer
> El test da un **problema** y pide el **patrón**. Aquí tienes los creacionales y estructurales de GoF con la frase que los delata, y después los casos que más se confunden.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Las tres familias GoF

| Familia | Pregunta que resuelve |
|---|---|
| **Creacionales** | ¿Cómo **creo** los objetos? |
| **Estructurales** | ¿Cómo los **encajo**? |
| **Comportamiento** | ¿Cómo se **comunican**? |

## 2. Creacionales

| Patrón | Frase que lo delata |
|---|---|
| **Singleton** | Una **única instancia** con acceso global |
| **Factory Method** | Las **subclases** deciden qué clase se crea |
| **Abstract Factory** | Crea **familias** de objetos relacionados |
| **Builder** | Separa la **construcción** de la representación; paso a paso |
| **Prototype** | Crea copiando (**clonando**) un objeto |

> [!important] Factory Method frente a Abstract Factory
> **Factory Method**: **un producto, un método**. **Abstract Factory**: **una familia, varios métodos** (silla, mesa y sofá del mismo estilo).

## 3. Estructurales

| Patrón | Frase que lo delata | Imagen |
|---|---|---|
| **Adapter** | Convierte una interfaz en la que el cliente espera | Adaptador de enchufe |
| **Bridge** | Desacopla abstracción e implementación | Mando y televisor |
| **Composite** | Trata igual al individual y al grupo | Archivos y carpetas |
| **Decorator** | Añade responsabilidades **dinámicamente** | Capas de ropa |
| **Facade** | Interfaz sencilla ante un subsistema complejo | Recepción de un hotel |
| **Flyweight** | Comparte lo común para ahorrar memoria | Letras de una imprenta |
| **Proxy** | Sustituto que **controla el acceso** | Portero |

## 4. Los casos del test

| Si lees… | Responde |
|---|---|
| Simplificar un sistema heredado sin ocultarlo del todo | **Facade** |
| Carpetas que contienen archivos y carpetas | **Composite** |
| Bordes, sombras y *scroll* combinables sin explosión de subclases | **Decorator** |
| Miles de caracteres que comparten fuente, tamaño y color | **Flyweight** |
| Un Logger que escribe en archivo, correo… encadenados | **Decorator** |
| Formas × dispositivos de dibujo, sin multiplicar clases | **Bridge** |
| La biblioteca da una interfaz y mi sistema espera otra | **Adapter** |
| Objeto remoto caro que solo se crea cuando hace falta | **Proxy virtual** |
| Grupos de formas y muchas formas repetidas | **Composite + Flyweight** |
| Simplificar varios servicios y además controlar quién entra | **Facade** y **Proxy** |

> [!example] Intrínseco y extrínseco (Flyweight)
> En un editor, la fuente y el tamaño de la «a» son estado **intrínseco**: se comparte. La posición en la página es **extrínseco**: cambia en cada aparición y se pasa desde fuera.

## 5. Los que se parecen

| Pareja | Diferencia |
|---|---|
| **Adapter / Bridge** | Adapter arregla algo **ya hecho**; Bridge se diseña **desde el principio** |
| **Decorator / Proxy** | Decorator **añade** funciones; Proxy **controla** el acceso |
| **Facade / Adapter** | Facade **simplifica**; Adapter **traduce** |
| **Decorator / Composite** | Decorator envuelve **uno**; Composite agrupa **muchos** |

## 🔑 Resumen ultra-rápido

- Creacionales: Singleton, Factory Method, Abstract Factory, Builder, Prototype.
- Estructurales: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy.
- Un producto = Factory Method; familia = Abstract Factory.
- Traducir = Adapter. Dos jerarquías = Bridge. Árbol = Composite. Capas = Decorator.
- Simplificar = Facade. Compartir memoria = Flyweight. Controlar acceso = Proxy.
