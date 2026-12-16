# Onboarding CSL Plasma — Proyecto Scrum en Jira (1 mes)

**Proyecto:** CSL Onboarding (clave CSL) en fquirosb.atlassian.net · **Periodo:** 16 dic 2026 – 15 ene 2027 · **Sprints:** 4 · **Capacidad de referencia:** ~15 pts por sprint normal

## Objetivo
Estar 100 % operativo en el proyecto CSL DAPP al 15 de enero: con accesos activos, formación obligatoria completa, el proyecto entendido, el ambiente local funcionando y un primer entregable hecho.

## Sprints
| Sprint | Fechas | Objetivo del sprint | Pts |
|---|---|---|---|
| FO Sprint 1 | 16–22 dic | **Prepararse sin credenciales:** montar el tablero, investigar CSL, entender DAPP, preparar el equipo local | 15 |
| FO Sprint 2 | 23 dic – 4 ene | **Activar accesos** (correo, Teams, self training). Capacidad reducida por feriados (24, 25 dic y 1 ene) | 7 |
| FO Sprint 3 | 5–8 ene | **Formación y contexto:** cursos obligatorios, stakeholders, repositorios | 15 |
| FO Sprint 4 | 11–15 ene | **Integrarse y entregar:** ambiente local, ceremonias reales, primera tarea | 15 |

## Épicas
1. Gestión del onboarding (Scrum)
2. Accesos y credenciales CSL — *depende del cliente*
3. Self training y cumplimiento CSL
4. Conocimiento del negocio y proyecto CSL DAPP
5. Entorno técnico
6. Integración al equipo y primer entregable

## Reglas del tablero
- Columnas: **Por hacer → En curso → Bloqueado → Hecho**.
- La etiqueta `bloqueado-cliente` marca lo que depende de las credenciales CSL. Si no llegan, esas tareas pasan al siguiente sprint (y lo comentas en la retro).
- **Definition of Done:** completado, con evidencia (captura, certificado o nota) y con las horas en Tempo.
- **Daily (10 min):** ¿qué hice?, ¿qué haré?, ¿qué me bloquea?

## Cómo importar en Jira
1. Primero crea los sprints en el Backlog: FO Sprint 1 ya existe; crea FO Sprint 2, 3 y 4 con las fechas de arriba.
2. **Importa el CSV `backlog_onboarding_csl.csv`:**
   - **Proyecto team-managed:** menú `···` del proyecto → *Importar elementos de trabajo* (Import work items) → CSV.
   - **Proyecto company-managed:** ⚙️ → Sistema → *Importación de sistemas externos* → CSV.
3. **Mapeo de columnas:**
   - Issue Id → *Issue Id* (o *Work item Id*)
   - Parent Id → *Parent Id* (enlaza cada historia con su épica)
   - Issue Type → *Issue type*
   - Summary → *Summary*
   - Description → *Description*
   - Story Points → *Story point estimate*
   - Sprint → *Sprint*
   - Due Date → *Due date* (formato `yyyy-MM-dd`)
   - Labels → *Labels*
4. Si Jira no asigna los sprints, filtra el backlog por etiqueta o arrastra las tareas a su sprint (están ordenadas por sprint).
