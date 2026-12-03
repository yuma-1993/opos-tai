# Uso responsable y riesgos

> Tema 6 del Bloque II del temario de TAI (Técnico Auxiliar de Informática), Parte I — Inteligencia artificial. Apartado 6 de 10.


### 6.1 Riesgos

| Riesgo | En qué consiste | Cómo se mitiga |
|---|---|---|
| **Sesgos y discriminación** | El modelo reproduce o amplifica los sesgos de los datos con que se entrenó (p. ej. penalizar a un colectivo en una selección de personal) | Datos representativos, auditorías de equidad, supervisión humana |
| **Alucinaciones** | Respuestas falsas con apariencia de verdad | Contrastar con fuentes, RAG, revisión humana |
| **Opacidad** («caja negra») | No se sabe por qué el modelo decide algo | **IA explicable** (XAI), documentación |
| **Privacidad** | Datos personales en el entrenamiento o en lo que se le pregunta; inferir datos sensibles | RGPD: minimización, EIPD, no subir datos personales a servicios no autorizados |
| **Seguridad** | **Inyección de instrucciones** (*prompt injection*), **envenenamiento de datos** (*data poisoning*), ejemplos adversarios, robo del modelo | Validar entradas y salidas, limitar permisos, pruebas de ataque (*red teaming*) |
| **Desinformación y *deepfakes*** | Contenidos falsos realistas (texto, imagen, voz, vídeo) | Marcado y etiquetado del contenido sintético (art. 50 del Reglamento de IA) |
| **Propiedad intelectual** | Entrenar con obras protegidas; resultados parecidos a obras existentes | Respetar licencias y la exclusión de los titulares |
| **Dependencia y pérdida de control** | Delegar decisiones sin revisarlas («sesgo de automatización») | **Supervisión humana** efectiva |
| **Impacto ambiental** | Mucho consumo de energía y agua para entrenar y ejecutar modelos | Modelos más eficientes, centros de datos sostenibles |
| **Empleo** | Automatización de tareas | Formación y recualificación (alfabetización en IA) |

### 6.2 Principios de una IA fiable

- **Directrices éticas para una IA fiable** del grupo de expertos de alto nivel de la Comisión Europea (2019). Una IA fiable es **lícita, ética y robusta**, y cumple **7 requisitos**:
  1. Acción y **supervisión humanas**.
  2. **Solidez técnica** y seguridad.
  3. Gestión de la **privacidad** y de los datos.
  4. **Transparencia** (incluida la explicabilidad).
  5. **Diversidad, no discriminación y equidad**.
  6. **Bienestar social y ambiental**.
  7. **Rendición de cuentas**.
- Estos principios pasaron al **Reglamento de IA** (enfoque basado en el riesgo, prácticas prohibidas, obligaciones de alto riesgo y de transparencia): ver B1-T7.

> [!tip] Uso responsable en el puesto de trabajo (lo práctico)
> No meter datos personales ni información clasificada en herramientas de IA no autorizadas por la organización; revisar siempre lo que genera antes de usarlo; decir cuándo un texto o una decisión se ha hecho con IA; y recordar que la responsabilidad sigue siendo de la persona, no de la herramienta.
