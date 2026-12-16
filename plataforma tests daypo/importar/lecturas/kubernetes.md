<!-- Kubernetes: piezas y comandos kubectl | B4-T3.2.2 Docker (apartado 3) y B4-T3.3 Microservicios -->
> [!abstract] Qué vas a leer
> Las órdenes básicas de **`kubectl`** y las piezas que manejan (nodo, pod, deployment). Los comandos siguen una gramática fija, así que con aprender los verbos basta. Al final, **DevOps** frente a **SRE**.

> [!note] De dónde sale cada cosa
> Lectura escrita por Claude con **conocimiento general**. Tienes `kubectl` en **B4-T3.2.2**, apartado 3, y la orquestación en **B4-T3.3**.

## 1. Qué es Kubernetes

Docker arranca contenedores en **una** máquina. **Kubernetes** (**K8s**) los reparte y vigila en **muchas**: es un **orquestador**. Tú declaras lo que quieres («tres copias de esta web») y él lo mantiene: si una cae, levanta otra.

| Pieza | Qué es |
|---|---|
| **Clúster** | El conjunto de máquinas |
| **Nodo** | Cada máquina, física o virtual |
| **Pod** | La **unidad mínima**: uno o varios contenedores que comparten red y almacenamiento |
| **Deployment** | Declara cuántas copias de un pod debe haber y cómo se actualizan |
| **Service** | Dirección estable para llegar a un grupo de pods, que van y vienen |
| **Namespace** | División lógica del clúster |

**Plano de control**: **API server** (la puerta de entrada), **etcd** (guarda el estado), **scheduler** (elige nodo) y **controller manager** (corrige desviaciones). En cada nodo: **kubelet** (ejecuta los pods) y **kube-proxy** (red).

## 2. La gramática de kubectl

`kubectl` + **verbo** + **tipo de recurso** + **nombre**

| Quiero… | Comando |
|---|---|
| **Listar** | `kubectl get pods` · `get nodes` · `get deployments` |
| Ver **detalle y eventos** de uno | `kubectl describe pod mi-pod` |
| Ver lo que escribe la aplicación | `kubectl logs mi-pod` (`-f` para seguirlo) |
| **Entrar** en él | `kubectl exec -it mi-pod -- /bin/bash` |
| **Borrar** | `kubectl delete pod mi-pod` |
| **Crear o cambiar** desde un archivo | `kubectl apply -f archivo.yaml` |
| Información del clúster | `kubectl cluster-info` |
| Versión del cliente | `kubectl version --client` |

> [!tip] Verbos inventados que usa el test
> No existen `list`, `push`, `erase`, `desc`, `translate` ni `traceroute`. Para listar es **get**; para borrar, **delete**; para el detalle, **describe** entero.

> [!important] exec no es run
> **`exec`** ejecuta algo en un pod que **ya existe**. **`run`** **crea** uno nuevo. El `--` separa las opciones de kubectl del comando que se lanza dentro.

> [!example] Qué pasa si borras un pod de un deployment
> Aparece otro al momento: el deployment ve que falta una copia y la repone. Para quitarlo de verdad, borra el deployment o ponlo a cero: `kubectl scale deployment web --replicas=0`.

### Imperativo y declarativo

`kubectl delete` o `run` son **imperativos**: dices **qué hacer**. `kubectl apply -f` es **declarativo**: el YAML dice **cómo debe quedar**, y Kubernetes calcula los cambios. Se puede repetir sin riesgo.

## 3. DevOps y SRE

| | **DevOps** | **SRE** (*Site Reliability Engineering*) |
|---|---|---|
| Qué es | **Cultura** que une desarrollo y operaciones | **Disciplina de ingeniería**, nacida en Google |
| Objetivo | Entregar **rápido y a menudo** | **Fiabilidad** y escalabilidad |
| Herramienta | **CI/CD** | **SLI, SLO** y presupuesto de error |

- **SLI** (*indicator*): lo que se **mide** (99,95 % de peticiones correctas).
- **SLO** (*objective*): la **meta interna** (99,9 %).
- **SLA** (*agreement*): el **contrato** con el cliente, con penalización.
- CI/CD: integración continua, entrega continua (*delivery*) y despliegue continuo (*deployment*).

## 🔑 Resumen ultra-rápido

- Pod = unidad mínima; nodo = máquina; deployment = cuántas copias; service = dirección estable.
- `kubectl get` (listar), `describe` (detalle), `logs`, `exec -it … -- /bin/bash` (entrar), `delete`, `apply -f` (declarativo).
- `kubectl cluster-info`, `kubectl version --client`, `kubectl get nodes`.
- `exec` entra en un pod existente; `run` crea uno.
- DevOps = cultura, entrega rápida, CI/CD. SRE = ingeniería de fiabilidad. SLI mide, SLO es la meta, SLA el contrato.
