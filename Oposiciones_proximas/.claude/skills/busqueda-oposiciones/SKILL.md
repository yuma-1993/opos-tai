---
name: busqueda-oposiciones
description: Pasada de búsqueda de oposiciones y bolsas TIC (TAI y afines) en BOE, DOE, BOP, SES, UEx, ayuntamientos y portales de empleo público, con prioridad Cáceres y Extremadura. Úsalo cuando el usuario diga "busca oposiciones", "qué hay vigente", "haz una pasada" o "actualiza el panel".
---

# Pasada de búsqueda de oposiciones

Eres el orquestador. Lee `CLAUDE.md` (raíz de esta carpeta) entero antes de empezar: perfil, filtro territorial, fuentes y reglas de veracidad.

## Pasos

1. **Prepara**: fecha de hoy; crea `busquedas/AAAA-MM-DD/`; lista los ids ya cargados en el panel (`ArtifactData`, colección `convocatorias`, URL en el apartado 9 de CLAUDE.md) para no duplicar y para detectar cambios.
2. **Lanza en paralelo** un `rastreador-oposiciones` por grupo de fuentes (un solo mensaje con varias llamadas al agente). Pásale a cada uno: grupo, fecha, carpeta de salida e ids conocidos.
   - **A. Estatal**: BOE II.B, OEP de la AGE, convocatorias TAI / Gestión de Sistemas e Informática / Superior TIC, organismos autónomos (Seguridad Social, AEAT, SEPE, Justicia, Interior…). Mirar dónde están las plazas de destino.
   - **B. Junta de Extremadura**: DOE, portal de empleo público de la Junta, OEP autonómica, personal laboral y bolsas.
   - **C. SES y UEx**: Servicio Extremeño de Salud (TIC y bolsas), Universidad de Extremadura (PAS informático), Asamblea.
   - **D. Local**: BOP de Cáceres y de Badajoz, Diputaciones, Ayuntamiento de Cáceres (prioritario), Mérida, Badajoz, Plasencia y municipios grandes.
   - **E. Aviso temprano**: portales de academias y comunidades de opositores TAI, solo para descubrir y luego contrastar con el boletín. Dentro de esto, mira también ofertas de empleo público de otras comunidades **solo** para dejarlas anotadas como descartadas por destino si salen destacadas.
3. **Funde** los JSON, quita duplicados y aplica de nuevo el filtro duro (CLAUDE.md apartados 3 y 5). Ordena por urgencia.
4. **Verifica**: lanza `verificador-oposiciones` sobre todo lo que no esté `DESCARTADA` (y sobre una muestra de las descartadas por destino). Corrige los errores; lo no verificable se marca o se quita. Registra en el informe qué se corrigió.
5. **Carga en el panel** con `ArtifactData` (`batch`, colección `convocatorias`, `doc_id` = `id`). No sobreescribas campos que el usuario haya cambiado a mano (estado): si el doc ya existe, usa `update` solo sobre datos objetivos.
6. **Tareas**: crea en `acciones` las tareas con fecha (p. ej. "preparar solicitud de X antes del cierre", "confirmar plazas en Cáceres con el órgano convocante"), con `prioridad` alta/media/baja y `convocatoria` = id.
7. **Prioridades** del panel: asigna `prioridad` 1-9 a las vivas según: destino (Cáceres > Extremadura) → plazo próximo → encaje y elegibilidad → solape con TAI.

## Respuesta en el chat (máximo 12 líneas)

1. **Lista corta por urgencia**: lo vigente primero, con cierre, destino, plazas en Extremadura y la decisión recomendada (`PRESENTAR` / `ESTUDIAR` / `ESPERAR` / `DESCARTAR`).
2. Novedades respecto a la pasada anterior (nuevas, cambiadas, cerradas).
3. Qué se verificó y qué errores se corrigieron.
4. Cualquier fuente que no se pudo abrir.
5. Fecha de corte.

## No hacer

- No dar por vigente nada sin ver las bases y la fecha de cierre.
- No presentar, pagar tasas ni acceder a sedes con credenciales.
- No incluir en recomendados nada con destino fuera de Extremadura.
- No rellenar el panel con datos sin verificar.
