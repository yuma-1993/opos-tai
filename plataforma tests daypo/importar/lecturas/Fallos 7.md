<!-- Clases de red en Java, WCAG, lecturas sucias y firma digital | B3-T5.1, B3-T8, B3-T3 y B4-T7 -->
> [!abstract] Qué vas a leer
> Diez fallos de **programación, accesibilidad y criptografía**. El emparejamiento de las clases de Java estaba descolocado: aquí lo tienes bien.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general** para cubrir lo que pregunta este test. Si algo no coincide con tu nota, manda la nota.

## 1. Clases de Java

| Clase | Para qué |
|---|---|
| `Socket` | Extremo **cliente** de una conexión **TCP** |
| `ServerSocket` | **Espera** conexiones entrantes |
| `DatagramSocket`, `MulticastSocket` | Enviar y recibir datagramas **UDP** |
| `ArrayList`, `LinkedList` | **Colecciones** en lista |
| `HashMap` | Pares clave-valor **sin orden** |
| `TreeMap` | Pares **ordenados por la clave** |

> [!warning] Clave corregida
> En el test, cuatro de las seis parejas estaban cruzadas. Ya está arreglado en la web.

> [!tip] El nombre ayuda
> **Data**gram → UDP. **Server** → espera. **Tree** → ordenado, como un árbol de búsqueda.

## 2. Accesibilidad

El nivel que exige la ley a las webs públicas es **AA**.

| Principio | Pautas en WCAG 2.1 |
|---|---|
| 1 **Perceptible** | Alternativas de texto, medios tempodependientes, adaptable, **distinguible** |
| 2 **Operable** | Teclado, tiempo, convulsiones, navegable, modalidades de entrada |
| 3 **Comprensible** | **Legible, previsible, asistencia** a la entrada de datos |
| 4 **Robusto** | Compatible |

> [!important] La trampa
> «**Distinguible**» parece de comprensible, pero va de **ver y oír**: es **perceptible**.

## 3. Problemas de concurrencia

| Fenómeno | Qué pasa |
|---|---|
| ***Dirty read*** | Lees algo **no confirmado** |
| ***Non-repeatable read*** | La **misma fila** cambia entre dos lecturas |
| ***Phantom read*** | **Aparecen o desaparecen filas** |

> [!tip] Fantasma
> El fantasma es una **fila nueva** que antes no estaba.

## 4. Firma digital

1. El emisor calcula el **hash** y lo cifra con su clave **privada**: eso es la firma.
2. Si además quiere secreto, cifra mensaje y firma con la **pública del receptor**.
3. El receptor descifra con su **privada**.
4. Compara **dos hashes**: el que saca de la firma con la **pública del emisor** y el que **calcula** él.

> [!warning] ¿Por qué se firma el hash?
> El test responde «porque los algoritmos asimétricos solo aceptan entradas de longitud fija y pequeña». Es parte de la verdad: RSA opera sobre bloques limitados. La razón principal es la **eficiencia**: es muy lento, y firmar 32 bytes cuesta lo mismo para una carta que para una película.

## 5. Sueltas

- Una **DTD** define la **estructura** de un documento XML.
- Un **trigger** tiene disparador, **evento** y acción.
- MIME convierte binario en texto con **Base64**.

## 🔑 Resumen ultra-rápido

- `ServerSocket` espera; `Socket` conecta; `DatagramSocket` UDP; `TreeMap` ordenado.
- Ley: AA. Distinguible = perceptible.
- Sucia: sin confirmar. No repetible: cambia la fila. Fantasma: filas nuevas.
- Firma: hash con mi privada. Secreto: pública del otro.
