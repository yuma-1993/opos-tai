<!-- Topologías de red: reconocerlas y compararlas | B4-T10 Redes LAN -->
> [!abstract] Qué vas a leer
> El test enseña ocho dibujos y hay que poner nombre a cada uno. Aquí tienes cómo reconocerlos, qué pasa si se corta un cable en cada caso y las cuentas de la malla.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes las redes locales en **B4-T10**.

## 1. Cómo reconocer cada una

| Topología | Qué se ve | Si falla… |
|---|---|---|
| **Bus** | Un cable común del que cuelgan todos, con **terminadores** en los extremos | El cable → cae **toda** la red |
| **Estrella** | Todos unidos a un **centro** (*switch* o *hub*) | Un cable → cae un equipo. El centro → caen todos |
| **Anillo** | Cada uno con el siguiente, en **círculo** | Un enlace → se rompe el anillo |
| **Doble anillo** | Dos círculos en sentidos **opuestos** (FDDI) | Un corte → se cierra por el otro anillo |
| **Árbol** | Estrellas **en jerarquía**, por niveles | Un nodo → se aísla lo que cuelga de él |
| **Malla** (parcial) | **Varios** caminos, pero no todos con todos | Hay rutas alternativas |
| **Totalmente conexa** (malla completa) | **Todos** con **todos** | Muy resistente |
| **Mixta** (híbrida) | Mezcla: por ejemplo, estrellas unidas por un bus | Depende |

> [!tip] Malla o totalmente conexa
> Busca dos nodos **sin línea directa** entre ellos. Si los hay, es malla **parcial**. Si no hay ninguno, es **totalmente conexa**.

## 2. Cuántos cables hacen falta

Con *n* equipos:

| Topología | Enlaces | Con 10 equipos |
|---|---|---|
| Estrella | **n** (sin contar el centro) | 10 |
| Anillo | **n** | 10 |
| Malla completa | **n(n − 1)/2** | **45** |

En la malla completa cada equipo necesita **n − 1** tarjetas. Es la misma fórmula que la de las **claves simétricas**.

## 3. Física y lógica

> [!important] Pueden no coincidir
> La topología **física** es cómo van los cables; la **lógica**, cómo circulan los datos.
> - **Ethernet con *hub***: física en **estrella**, lógica en **bus**.
> - ***Token Ring***: física en **estrella** (todos a una MAU), lógica en **anillo**.

| Tecnología | Topología típica |
|---|---|
| Ethernet con coaxial (10BASE2, 10BASE5) | Bus |
| Ethernet con *switch* | Estrella |
| Token Ring (802.5) | Anillo lógico |
| FDDI | **Doble anillo** de fibra |
| Internet, WAN | Malla parcial |

## 🔑 Resumen ultra-rápido

- **Bus**: un cable para todos. **Estrella**: centro. **Anillo**: círculo. **Doble anillo**: FDDI. **Árbol**: estrellas en jerarquía.
- **Malla**: varios caminos. **Totalmente conexa**: todos con todos, **n(n − 1)/2** enlaces.
- El punto débil de la estrella es el **centro**; el del bus, el **cable**.
- Hub = estrella física y **bus lógico**. Token Ring = estrella física y **anillo lógico**.
