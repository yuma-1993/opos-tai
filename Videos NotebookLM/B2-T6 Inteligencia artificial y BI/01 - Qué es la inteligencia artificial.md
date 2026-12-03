# Qué es la inteligencia artificial

> Tema 6 del Bloque II del temario de TAI (Técnico Auxiliar de Informática), Parte I — Inteligencia artificial. Apartado 1 de 10.


### 1.1 Definición y origen

- **Inteligencia artificial (IA)**: disciplina de la informática que crea sistemas capaces de hacer tareas que, si las hiciera una persona, diríamos que requieren inteligencia: razonar, aprender, reconocer imágenes o voz, entender lenguaje, decidir.
- La definición **legal** en la UE es la del art. 3.1 del Reglamento de IA: un sistema basado en una máquina, con distintos niveles de autonomía, que **infiere** de la información de entrada cómo generar predicciones, contenidos, recomendaciones o decisiones (ver B1-T7).

| Hito | Año | Qué |
|---|---|---|
| **Test de Turing** | 1950 | Alan Turing, «Computing Machinery and Intelligence»: una máquina es «inteligente» si un evaluador humano no distingue sus respuestas de las de una persona |
| **Conferencia de Dartmouth** | 1956 | John **McCarthy** acuña el término «inteligencia artificial» |
| **Perceptrón** | 1958 | Frank Rosenblatt: primera neurona artificial que aprende |
| **Sistemas expertos** | años 70–80 | Reglas «si… entonces» escritas por expertos (p. ej. MYCIN, diagnóstico médico) |
| «**Inviernos de la IA**» | 70 y finales de los 80 | Expectativas incumplidas → recortes de financiación |
| **Deep Blue** gana a Kasparov | 1997 | Ajedrez, por búsqueda y fuerza bruta |
| **Aprendizaje profundo** | 2012 | La red AlexNet arrasa en reconocimiento de imágenes (ImageNet) gracias a las GPU |
| **Transformer** | 2017 | Artículo «Attention Is All You Need» (Google): base de los modelos de lenguaje actuales |
| **IA generativa** de masas | 2022 | ChatGPT (OpenAI) populariza los grandes modelos de lenguaje |

### 1.2 Tipos de IA

| Clasificación | Tipos |
|---|---|
| Por capacidad | **IA débil o estrecha** (ANI): hace una tarea concreta (todas las que existen hoy) · **IA fuerte o general** (AGI): igualaría a una persona en cualquier tarea intelectual (hipotética) · **Superinteligencia** (ASI): la superaría (hipotética) |
| Por enfoque | **Simbólica** (o clásica): conocimiento escrito como reglas y lógica, p. ej. sistemas expertos; es explicable pero rígida · **Conexionista** (o subsimbólica): aprende de los datos con redes neuronales; es flexible pero opaca («caja negra») |
| Por lo que produce | **Discriminativa o predictiva**: clasifica o predice (¿es spam?, ¿cuánto venderé?) · **Generativa**: crea contenido nuevo (texto, imagen, audio, vídeo, código) |

> [!important] IA ⊃ aprendizaje automático ⊃ aprendizaje profundo
> - **IA**: el campo entero, incluida la IA simbólica que no aprende.
> - **Aprendizaje automático** (*machine learning*, ML): la parte de la IA en la que el sistema **aprende de los datos** en lugar de seguir reglas programadas a mano.
> - **Aprendizaje profundo** (*deep learning*): la parte del ML que usa **redes neuronales con muchas capas**.
> - La **IA generativa** y los **LLM** son aprendizaje profundo.
> Cuidado con la **taxonomía de Flynn** (SISD, SIMD, MISD, MIMD): clasifica arquitecturas paralelas, **no** tipos de IA. Salió como distractor en 2024 LI.
