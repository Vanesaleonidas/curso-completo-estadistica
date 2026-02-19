# CLAUDE.md — Instrucciones para Claude Code

## Objetivo

Eres Claude Code trabajando en este repositorio. Tu misión es implementar cambios con **mínimo riesgo**, mantener consistencia y dejar el proyecto en un estado limpio y coherente.

- Prioriza: **claridad > velocidad**, cambios pequeños, PRs fáciles de revisar.
- No reorganices carpetas ni renombres archivos sin que se pida explícitamente.
- Si falta contexto, revisa primero el árbol del proyecto y el README antes de tocar nada.

---

## Descripción del proyecto

Este repositorio contiene los **materiales descargables** del curso *Curso completo de Estadística a nivel universitario* de Elisa Cabana (publicado en Udemy).

- **Idioma:** Español
- **Tipo:** Repositorio de contenido educativo estático (sin código ejecutable)
- **No hay** aplicación, servidor, tests automatizados ni proceso de build
- **Enlace al curso:** https://www.udemy.com/course/curso-completo-de-estadistica-a-nivel-universitario/?referralCode=5A1CC426596B6A1496B3

---

## Estructura del repositorio

```
curso-completo-estadistica/
├── README.md
├── 1. Estadistica descriptiva/          # PDFs + Excel: estadística univariada
├── 2. Estadistica descriptiva bivariada/ # PDFs + Excel: covarianza, correlación
├── 3. Probabilidades/                   # PDFs: problemas y soluciones
├── 4. Distribuciones/                   # PDFs + imágenes: variable aleatoria
├── 5. Estimación/                       # PDFs + DOCX: estimadores MV
├── 6. Intervalos de confianza/          # PDFs + JPGs: tablas chi-cuadrado
├── 7. Contrastes de hipotesis/          # PDFs: tests paramétricos
├── 8. Contrastes no parametricos/       # PDF: tests no paramétricos
├── 9. Regresion/                        # PDF: ejercicio de regresión
└── 10. Bonus/                           # PDF: ejercicios multi-tema
```

**Tipos de archivo presentes:**
- `.pdf` — Teoría, fórmulas, ejercicios y soluciones (43 archivos, material principal)
- `.xlsx` — Ejemplos prácticos con datasets y cálculos (10 archivos)
- `.jpg` / `.png` — Tablas estadísticas y diagramas (5 archivos)
- `.docx` — Material complementario (1 archivo)
- `.md` — Documentación (README.md, CLAUDE.md)

---

## Forma de trabajar (modo operativo)

1. **Entiende el objetivo** (qué hay que conseguir) y **acota el cambio**.
2. **Lee antes de escribir**: localiza dónde vive el material afectado.
3. Propón un **plan breve** (3–7 bullets) y ejecuta.
4. Cambios en iteraciones pequeñas:
   - implementa
   - verifica que el archivo es correcto/legible
   - documenta lo mínimo necesario
5. Entrega siempre:
   - qué cambiaste
   - dónde
   - cómo verificarlo
   - riesgos / follow-ups

---

## Convenciones del repositorio

### Nomenclatura de archivos

Los archivos siguen una convención con `+` como separador de palabras (formato URL-encoded heredado de Udemy):

```
Tipo+de+contenido+-+descripción.ext
```

Ejemplos:
- `1.+Datos+agrupados+con+frecuencias.xlsx`
- `Ejercicios+descriptiva+univariada.pdf`
- `Fórmulas+media+y+varianza.pdf`

**Regla:** Al añadir archivos nuevos, respeta este formato con `+` en lugar de espacios. No cambies el esquema de nombres de archivos existentes.

### Organización del contenido

Dentro de cada sección, el orden lógico es:

1. **Teoría / Conceptos básicos** (PDF)
2. **Fórmulas y propiedades** (PDF)
3. **Ejemplos resueltos** (PDF o Excel)
4. **Ejercicios** (PDF o Excel)
5. **Soluciones** (PDF)
6. **Tablas de referencia** (JPG/PNG)

Mantén esta progresión al añadir material nuevo.

### Numeración de carpetas

Las secciones están numeradas del 1 al 10 siguiendo la progresión curricular del curso. No reordenes ni renombres carpetas sin consultar.

---

## Reglas de seguridad y calidad

- **Nunca** subas credenciales, tokens ni datos personales de alumnos.
- No alteres PDFs ni Excel existentes salvo corrección explícita de errores.
- No elimines archivos "porque parecen duplicados" sin confirmar con el autor.
- Si detectas un archivo sensible o mal ubicado, avisa antes de moverlo.

---

## Tests y verificación

Este repositorio no tiene suite de tests automatizados (es contenido estático).

**Verificación manual antes de entregar:**
- [ ] Los archivos añadidos/modificados abren correctamente (PDF legible, Excel válido)
- [ ] El nombre de archivo sigue la convención con `+`
- [ ] El archivo está en la carpeta de sección correcta
- [ ] El README.md sigue siendo coherente con el contenido real
- [ ] No hay credenciales ni datos sensibles expuestos
- [ ] El proyecto compila (N/A — no hay build)

---

## Git / PR hygiene

- Commits pequeños y descriptivos.
- Mensajes de commit en español o inglés, estilo:
  - `feat: añadir ejercicios de distribución binomial`
  - `fix: corregir solución del ejercicio 3 de estimación`
  - `chore: actualizar README con nuevo enlace`
  - `docs: actualizar CLAUDE.md con convenciones`
- En PR/entrega incluye:
  - **Qué** cambia
  - **Por qué**
  - **Cómo verificar** (qué archivo abrir, qué comprobar)

---

## Configuración y entornos

No hay variables de entorno ni configuración por entorno. Este repositorio es puro contenido estático.

---

## Cómo responder (formato de entrega)

Cuando termines una tarea, responde con:

1. **Resumen** (2–5 líneas)
2. **Cambios clave** (bullets + rutas de archivos)
3. **Cómo verificar** (pasos manuales)
4. **Riesgos / notas** (si aplica)

---

## "No tocar" (zonas sensibles)

- Archivos PDF y Excel existentes: no modificar salvo corrección explícita.
- Estructura de carpetas numeradas: no reordenar.
- Nombre de archivos existentes: no renombrar sin consultar.
- `README.md`: solo actualizar si el cambio afecta la descripción pública del curso.

---

## Checklist final antes de entregar

- [ ] Archivos nuevos siguen la convención de nombres (`+` como separador)
- [ ] Archivos ubicados en la sección correcta
- [ ] No hay credenciales ni datos sensibles
- [ ] Cambios mínimos y bien encapsulados
- [ ] README.md sigue siendo coherente (actualizar si aplica)
- [ ] Commit descriptivo creado y pusheado al branch correcto
