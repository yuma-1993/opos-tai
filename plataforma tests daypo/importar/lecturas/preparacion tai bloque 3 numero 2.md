> [!abstract] Qué vas a leer
> «Preparación TAI bloque 3 número 2» es un test de **cultura general del Bloque III**. Pregunta cinco cosas: **UML** y las últimas versiones de los sistemas, qué es un **framework** y los de escritorio (**.NET MAUI**, **Blazor Hybrid**, **JavaFX**, **WebView**), el reparto **HTML5 / CSS3 / JavaScript**, la **accesibilidad** y la **usabilidad** (sus tres normas, sus dos normas técnicas, Nielsen, UI y UX) y quién inventó el **espectro ensanchado**. Casi todo son siglas y nombres: el truco es saber de dónde viene cada uno.

> [!note] De dónde sale cada cosa
> Esta lectura la ha escrito Claude con **conocimiento general**. Buena parte ya está en tus notas: UML 2.5.1 en **B3-T4.2**, MAUI y Blazor en **B3-T5.3**, WebView y las apps híbridas en **B2-T4.2**, el RD 1112/2018, la EN 301 549 y Nielsen en **B3-T8**, y Hedy Lamarr en **B4-T6.2**. Lo que faltaba se ha añadido como complemento naranja en **B3-T8 Accesibilidad** (normas, usabilidad, UI/UX), **B3-T7.4 Scripting front** (Java y JavaScript), **B3-T5.1 Java** (JavaFX) y **B2-T4.2** (versiones de iOS y macOS).

## 1. UML y las últimas versiones

**UML** = ***Unified Modeling Language*** = **Lenguaje Unificado de Modelado**. Es una **notación** gráfica (no una metodología: esa es RUP) para modelar sistemas orientados a objetos. La crearon Booch, Rumbaugh y Jacobson en Rational y la estandarizó el **OMG** (*Object Management Group*) en 1997. Su **última versión es la 2.5.1** (2017), y es también norma ISO/IEC 19505.

> [!tip] Las trampas de las siglas
> - **Modeling** (de modelar), nunca *Unicorn* ni nada parecido. En inglés británico se escribe *Modelling*, con dos eles; el nombre oficial lleva una.
> - En castellano es **Modelado**, no *Mantenimiento*. La M de UML no es de mantenimiento.

Las otras tres «últimas versiones» del test, **tal como estaban cuando se escribió (finales de 2025)**:

| Sistema | Última versión (según el test) | Lo que hay que saber |
|---|---|---|
| **UML** | **2.5.1** | No cambia desde 2017 |
| **Android** | **16** (y la **17** en desarrollo) | Android 16 salió en junio de 2025. Desde la 10 ya no lleva nombre de postre en público |
| **macOS** | **Tahoe 26.2** | En 2025 Apple pasó de la 15 (Sequoia) a la **26**: ahora el número es el **año siguiente** |
| **iOS** | **26.2** | Mismo salto: de iOS 18 a **iOS 26** |

> [!important] Comprueba las versiones antes del examen
> Estas cifras caducan cada año. A la fecha de esta lectura (diciembre de 2026) es probable que ya hayan salido Android 17, macOS 27 e iOS 27. Lo estable es la regla de Apple: **todos sus sistemas llevan el mismo número, el del año siguiente** (iOS 26, macOS Tahoe 26, watchOS 26… salieron en 2025).

## 2. Frameworks y apps de escritorio

### 2.1 Qué es un framework

Un **framework** (**marco de trabajo**, no *de transacciones*) es un conjunto de herramientas, librerías y reglas ya programadas que sirven de **esqueleto** para construir una aplicación. La analogía del test: sin framework, fabricas los ladrillos y mezclas el cemento; con framework, la estructura y las tuberías ya están y tú eliges las paredes y los muebles.

> [!tip] Librería frente a framework
> **Tú llamas a la librería; el framework te llama a ti.** Con una librería, tu código manda y la usa cuando la necesita. Con un framework, el framework controla el flujo y llama a tu código en los huecos que deja (**inversión de control**). Tu nota de B3-T7.1 explica la diferencia entre librería, API y framework.

### 2.2 Los cuatro del test

| Nombre | Qué es | De quién |
|---|---|---|
| **.NET MAUI** (*Multi-platform App UI*) | Framework para apps **nativas de escritorio y móvil** (Windows, macOS, Android, iOS) con **C# y XAML**. Sucesor de Xamarin.Forms (2022) | Microsoft |
| **Blazor Hybrid** | Usar lo que sabes de web (**HTML, CSS y C#**) para hacer apps **nativas**. El código corre **en el dispositivo**, no en un navegador, y se pinta en un **WebView** dentro de una app MAUI, WPF o WinForms | Microsoft |
| **JavaFX** | **Biblioteca de Java** para apps de escritorio con interfaces modernas y vistosas (animaciones, gráficos, estilos con CSS). Sucesora de **Swing** | Sun, hoy proyecto libre **OpenJFX** |
| **WebView** | Un **mini-navegador** que vive **dentro** de una app móvil o de escritorio y muestra páginas web | Componente del sistema (Android WebView, WKWebView en iOS, WebView2 en Windows) |

> [!important] La pregunta que ya ha caído
> «¿Qué framework se puede usar para aplicaciones de escritorio nativas .NET?» → **.NET MAUI** (INAP 2022; en 2024 volvió a salir MAUI como marco multiplataforma). No confundir con **Blazor** a secas, que es para **web** con C# en vez de JavaScript.

### 2.3 Navegador, WebView, apps híbridas y renderizar

- **Navegador** (*browser*; en traducción literal, «**hojeador**») o ***user-agent***: el programa del usuario que pide y muestra las páginas (Chrome, Firefox, Edge, Safari). En HTTP, la cabecera `User-Agent` dice qué navegador hace la petición.
- **Apps híbridas**: apps «nativas» por fuera que por dentro abren un **WebView** que carga páginas hechas con HTML, CSS y JavaScript. Ejemplos de tu nota (B2-T4.2): **Apache Cordova**, **PhoneGap**, **Ionic**. Una **app nativa** se programa con el código propio del sistema (Kotlin/Java en Android, Swift en iOS).
- **Renderizar**: generar lo que se ve a partir de unas instrucciones. El navegador **renderiza** una página a partir del HTML y el CSS (con su **motor de renderizado**: Blink, Gecko, WebKit); un programa de vídeo **renderiza** un `.mp4` a partir de un proyecto. *Factorizar* es otra cosa (descomponer en factores, o reorganizar código).

> [!note] Un matiz de conocimiento general
> Tu nota pone **React Native** entre las híbridas. En rigor, React Native no usa WebView: con JavaScript pinta **componentes nativos** del sistema. Si una pregunta distingue «híbrida con WebView» de «multiplataforma nativa», React Native va en la segunda, junto a Flutter y Xamarin/MAUI.

## 3. HTML5, CSS3 y JavaScript

Son las tres capas de una página web, cada una con su trabajo:

| Capa | Qué hace | Siglas | Tipo |
|---|---|---|---|
| **HTML5** | **Estructura y contenido**: qué hay (títulos, párrafos, imágenes, formularios) | ***HyperText Markup Language*** | Lenguaje de **marcado** (no de programación) |
| **CSS3** | **Apariencia**: cómo se ve (colores, tipos de letra, posición) | ***Cascading Style Sheets*** = hojas de estilo en cascada | Lenguaje de **estilos** |
| **JavaScript** | **Comportamiento**: interactividad y dinamismo | Estándar **ECMA-262** (ECMAScript) | Lenguaje de **programación** |

> [!tip] Para no mezclarlas
> **HTML = esqueleto · CSS = piel y ropa · JavaScript = músculos.** Los distractores cambian una palabra de las siglas: *Linking* en vez de *Language*, *Shapes* en vez de *Sheets*.

### 3.1 Java y JavaScript no tienen nada que ver

| | **Java** | **JavaScript** |
|---|---|---|
| Creador | **James Gosling**, en **Sun Microsystems** (1995) | **Brendan Eich**, en **Netscape** (1995, en unos diez días) |
| Nombres anteriores | Oak | **Mocha → LiveScript** |
| Cómo se ejecuta | Se compila a *bytecode* y lo ejecuta la **JVM** | Lo ejecuta el **motor del navegador** (V8, SpiderMonkey…) o Node.js |
| Tipos | Estáticos (declaras el tipo) | Dinámicos |
| Objetos | Basado en **clases** | Basado en **prototipos** |

El nombre fue **marketing**: en 1995 Java estaba de moda y Netscape, que tenía un acuerdo con Sun, rebautizó LiveScript como JavaScript. Por eso la respuesta es «**ni una**: lenguajes distintos, **creados por personas distintas** y con propósitos distintos». El distractor del test cambia justo eso: «aunque creados por las mismas personas».

> [!tip] El dicho
> En inglés: «*Java is to JavaScript as ham is to hamster*» (el jamón y el hámster). El test lo adapta como «el coche es a la escoba».

## 4. Accesibilidad y usabilidad

### 4.1 Las dos palabras

- **Usabilidad**: lo **fácil, eficaz, eficiente y satisfactorio** que es para un **usuario concreto** usar un producto para lograr **un objetivo concreto** en un contexto de uso. Es la definición de la norma **ISO 9241-11**: eficacia, eficiencia y satisfacción.
- **Accesibilidad**: que **cualquier persona** pueda usarlo, **sean cuales sean sus capacidades**. El test la resume como «la usabilidad para personas mayores y con discapacidad», y vale para responder: la normativa nombra «en particular» a esos dos grupos. Pero una web accesible es mejor para todos (con prisa, con el móvil al sol, con un brazo escayolado).

> [!important] El padre de la usabilidad
> Los principios de usabilidad más conocidos son los **10 heurísticos de Jakob Nielsen** (1994). El distractor, **Linus Torvalds**, creó **Linux** y **Git**.

Los 10 heurísticos, por si piden alguno: visibilidad del estado del sistema · relación entre el sistema y el mundo real · control y libertad del usuario · consistencia y estándares · prevención de errores · reconocer antes que recordar · flexibilidad y eficiencia de uso · diseño estético y minimalista · ayudar a reconocer, diagnosticar y recuperarse de los errores · ayuda y documentación.

### 4.2 UI y UX

| Sigla | Significa | Qué es |
|---|---|---|
| **UI** | ***User Interface*** (interfaz de usuario) | **El aspecto y la interacción**: botones, colores, tipografía, menús. Lo que ves y tocas |
| **UX** | ***User eXperience*** (experiencia de usuario) | **La sensación y la lógica de que todo funciona bien**: si consigues lo que querías sin esfuerzo |

La frase del test lo une todo: cuando una **UI** es fácil de usar y se consiguen fácilmente los objetivos, hay muy buena **UX**, y por tanto una adecuada **usabilidad**.

> [!tip] Una imagen
> La **UI** es el volante, los pedales y el salpicadero. La **UX** es lo a gusto que conduces el coche.

### 4.3 Las tres normas

| Norma | Fecha | De qué trata |
|---|---|---|
| **Directiva (UE) 2016/2102** del Parlamento Europeo y del Consejo | **26 de octubre de 2016** | Accesibilidad de los **sitios web y apps móviles de los organismos del sector público** (la europea) |
| **Real Decreto 1112/2018** | **7 de septiembre** | Lo mismo en España: **sitios web y apps móviles del sector público**. Transpone la Directiva 2016/2102 y exige el nivel **AA** |
| **Real Decreto 1494/2007** | **12 de noviembre** | Reglamento sobre las **condiciones básicas de acceso de las personas con discapacidad** a las **tecnologías, productos y servicios de la sociedad de la información y medios de comunicación social**. Es anterior y más general (no solo webs) |

> [!tip] Cómo no mezclar los números
> - La **Directiva** lleva el **año delante** (**2016**/2102), como todas las normas de la UE desde 2015.
> - Los **reales decretos** llevan el **número delante y el año detrás**: 1112/**2018**, 1494/**2007**.
> - **2102 → 1112**: la Directiva de 2016 y su RD de 2018 van juntos. El **1494** es el «viejo» (2007).

### 4.4 Las dos normas técnicas: EN y UNE

| Norma | Ámbito | Qué es |
|---|---|---|
| **EN 301 549** (en España, **UNE-EN 301 549**) | **Europea** | Requisitos de accesibilidad de **productos y servicios TIC**. Es la que remite a las **WCAG** y la que usa el RD 1112/2018. La redactan ETSI, CEN y CENELEC |
| **UNE 139803** | **Española** | «Requisitos de accesibilidad para contenidos en la Web» (2004; versión de 2012 equivalente a WCAG 2.0). Hoy está **sustituida** por la UNE-EN 301 549 |

**EN** = ***European Norm*** (norma europea). **UNE** = «**Una Norma Española**», el nombre histórico de las normas de AENOR; hoy las publica la Asociación Española de Normalización, que se llama así, **UNE**.

> [!tip] Los distractores
> **301 549** (no 801 549) y **139 803** (no 339 803). Truco (inventado, solo para recordar): la europea empieza por **3**, como los **tres** organismos que la redactan (ETSI, CEN y CENELEC). La española, **139803**, en dos trozos: **139** y **803**.

## 5. Hedy Lamarr y el espectro ensanchado

La actriz **Hedy Lamarr** y el compositor **George Antheil** patentaron en **1942** un sistema de **salto de frecuencia** para guiar torpedos sin que el enemigo pudiera interferir la señal: el emisor y el receptor cambiaban de frecuencia a la vez, siguiendo la misma secuencia. Es la base del **espectro ensanchado** (*spread spectrum*; el test dice «expandido») que usan el **Bluetooth** (FHSS), las primeras versiones del **Wi-Fi** y el GPS. Por eso «hay 2 correctas». El distractor, **Richard Stallman**, fundó el proyecto **GNU** y la **Free Software Foundation**.

## 🔑 Resumen ultra-rápido

- **UML** = *Unified Modeling Language* = Lenguaje Unificado de **Modelado**; OMG; última versión **2.5.1**.
- Versiones del test (finales de 2025): **Android 16** (17 en desarrollo), **macOS Tahoe 26.2**, **iOS 26.2**. Apple numera ya por el año siguiente. Compruébalas antes del examen.
- **Framework** = **marco de trabajo**: esqueleto que te llama a ti (la librería la llamas tú).
- **.NET MAUI** = escritorio y móvil nativos con C# y XAML (la de los exámenes). **Blazor Hybrid** = HTML, CSS y C# nativo pintado en un WebView. **JavaFX** = interfaces ricas de escritorio en Java (sucesora de Swing). **WebView** = mini-navegador dentro de una app.
- Apps con páginas web dentro de un WebView = **apps híbridas**. Navegador = *browser* = «hojeador» = ***user-agent***. Generar lo que se ve a partir de instrucciones = **renderizar**.
- **HTML5** estructura · **CSS3** apariencia · **JavaScript** interactividad. HTML = *HyperText Markup Language*; CSS = *Cascading Style Sheets*.
- **Java** (Gosling, Sun) y **JavaScript** (Eich, Netscape) no tienen relación: personas distintas, el nombre fue marketing.
- **Usabilidad** = fácil, eficaz, eficiente y satisfactorio (ISO 9241-11). **Accesibilidad** = para todos, en particular mayores y personas con discapacidad. Principios de usabilidad: **Jakob Nielsen** (10 heurísticos).
- **UI** = *User Interface* (aspecto e interacción). **UX** = *User eXperience* (sensación de que todo funciona). Buena UI → buena UX → buena usabilidad.
- **Directiva (UE) 2016/2102** (26-10-2016) → **RD 1112/2018** (7 de septiembre): webs y apps del sector público, nivel AA. **RD 1494/2007** (12 de noviembre): acceso de las personas con discapacidad a la sociedad de la información.
- **EN 301 549** = norma **europea** (EN = *European Norm*); **UNE 139803** = norma **española** (UNE = «Una Norma Española»), ya sustituida por la UNE-EN 301 549.
- Espectro ensanchado: **Hedy Lamarr** y **George Antheil** (1942). Stallman = GNU; Torvalds = Linux y Git.
