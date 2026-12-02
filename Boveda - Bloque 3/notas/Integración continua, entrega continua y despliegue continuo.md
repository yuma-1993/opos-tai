Son los **tres niveles** de automatización de una *pipeline* de CI/CD, y la diferencia está en **si el cambio llega solo a producción**:

- **Integración continua** (CI): cada cambio que se sube al repositorio se **compila y se prueba** automáticamente. Los desarrolladores integran **a menudo**, al menos a diario. **No** llega a producción.
- **Entrega continua** (*continuous delivery*): además, el software queda **siempre listo para desplegar**: se empaqueta y se despliega en entornos de prueba o preproducción. **No** llega solo: el paso a producción es **manual** (alguien lo aprueba).
- **Despliegue continuo** (*continuous deployment*): todo cambio que pasa las pruebas va **a producción automáticamente**, sin intervención humana.

Ojo con la sigla: **«CD» puede significar entrega o despliegue continuo**. El PDF del temario usa «CD» para el **despliegue** continuo (pasos 1–5 del circuito de Jenkins), y «CI» para los pasos 1–4.

Buenas prácticas de CI: un único repositorio y una rama principal estable, integrar al menos una vez al día, construcción y pruebas automáticas y **rápidas**, arreglar **de inmediato** una construcción rota. Herramientas: Jenkins, GitLab CI/CD, GitHub Actions, Azure DevOps Pipelines, Argo CD.

[[DevOps]] (la cultura que une desarrollo y operaciones con esta automatización)
[[B3 - T9 METODOLOGIAS Y VERSIONADO]]
