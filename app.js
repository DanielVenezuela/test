// Estructura base de retos por nivel (listos para ampliar luego con tus problemas)
const CHALLENGES_BY_LEVEL = {
  junior: [
    {
      id: "jr-1",
      type: "Ejercicio de código",
      title: "Sumar dos números",
      description:
        "Escribe una función llamada `sumar(a, b)` que devuelva la suma de `a` y `b`.",
      starterCode: "function sumar(a, b) {\n  // Escribe tu código aquí\n}",
      hints: [
        "Usa la palabra clave `return` dentro de la función.",
        "Ejemplo esperado: `return a + b;`."
      ],
      // Valida ejecutando la función contra casos de prueba
      testCode(userCode) {
        const runner = new Function(`${userCode}\nreturn typeof sumar === "function" ? sumar(2, 3) : undefined;`);
        const res23 = runner();
        const runnerNeg = new Function(`${userCode}\nreturn typeof sumar === "function" ? sumar(-4, 10) : undefined;`);
        const resNeg = runnerNeg();

        if (res23 === 5 && resNeg === 6) {
          return {
            ok: true,
            output: "Pruebas pasadas: sumar(2, 3) -> 5 | sumar(-4, 10) -> 6"
          };
        }
        return {
          ok: false,
          output: `Resultado obtenido con (2, 3): ${String(res23)}`
        };
      }
    },
    {
      id: "jr-2",
      type: "Pregunta / Código",
      title: "Comprobar si un número es par",
      description:
        "Crea una función `esPar(n)` que devuelva `true` si `n` es par y `false` si es impar.",
      starterCode: "function esPar(n) {\n  // Tu código\n}",
      hints: [
        "El operador módulo `%` devuelve el resto de una división.",
        "Un número es par cuando `n % 2 === 0`."
      ],
      testCode(userCode) {
        const check = (val) =>
          new Function(`${userCode}\nreturn typeof esPar === "function" ? esPar(${val}) : undefined;`)();

        if (check(4) === true && check(7) === false) {
          return { ok: true, output: "Pruebas pasadas: esPar(4) -> true | esPar(7) -> false" };
        }
        return { ok: false, output: `esPar(4)=${check(4)}, esPar(7)=${check(7)}` };
      }
    }
  ],
  intermedio: [
    {
      id: "int-1",
      type: "Ejercicio de código",
      title: "Filtrar números mayores que 10",
      description:
        "Escribe `mayoresQueDiez(arr)` que reciba un array de números y devuelva solo los mayores que 10.",
      starterCode: "function mayoresQueDiez(arr) {\n  // Tu código\n}",
      hints: [
        "Puedes usar `.filter()` sobre el array.",
        "La condición dentro de `.filter()` es `num > 10`."
      ],
      testCode(userCode) {
        const res = new Function(
          `${userCode}\nreturn typeof mayoresQueDiez === "function" ? mayoresQueDiez([3, 12, 10, 25, 1]) : null;`
        )();
        const pass = Array.isArray(res) && res.length === 2 && res[0] === 12 && res[1] === 25;
        return {
          ok: pass,
          output: `Salida para [3, 12, 10, 25, 1]: ${JSON.stringify(res)}`
        };
      }
    }
  ],
  senior: [
    {
      id: "sr-1",
      type: "Pregunta de criterio",
      title: "Concurrencia y orden de ejecución",
      description:
        "Explica brevemente en una frase por qué una Promesa resuelta (`Promise.resolve().then(...)`) se ejecuta antes que `setTimeout(..., 0)` en JavaScript.",
      starterCode: "",
      hints: [
        "Piensa en la diferencia entre microtask queue y task/macrotask queue en el Event Loop.",
        "Menciona que la cola de microtareas se vacía por completo antes de tomar la siguiente macrotarea."
      ],
      // Validación de respuesta escrita (se ampliará con criterios más precisos)
      testCode(userText) {
        const clean = userText.trim().toLowerCase();
        const hasEventLoopConcept =
          clean.includes("microtask") ||
          clean.includes("microtarea") ||
          clean.includes("event loop") ||
          clean.includes("cola");

        if (clean.length >= 25 && hasEventLoopConcept) {
          return {
            ok: true,
            output: "Respuesta aceptada: identifica el mecanismo de colas del Event Loop."
          };
        }
        return {
          ok: false,
          output: "Aún falta detallar el concepto de cola de microtareas / Event Loop."
        };
      }
    }
  ]
};

// Estado de la aplicación
let currentLevel = "junior";
let currentIndex = 0;
let isCurrentSolved = false;
let hintsUsedCount = 0;

// Referencias del DOM
const levelBtns = document.querySelectorAll(".level-btn");
const stepCounterEl = document.getElementById("stepCounter");
const currentLevelTagEl = document.getElementById("currentLevelTag");
const currentTypeTagEl = document.getElementById("currentTypeTag");
const problemTitleEl = document.getElementById("problemTitle");
const problemDescriptionEl = document.getElementById("problemDescription");
const codeEditorEl = document.getElementById("codeEditor");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");
const resetCodeBtn = document.getElementById("resetCodeBtn");
const helpBtn = document.getElementById("helpBtn");
const helpCountEl = document.getElementById("helpCount");
const helpContentEl = document.getElementById("helpContent");
const feedbackBoxEl = document.getElementById("feedbackBox");
const feedbackStatusEl = document.getElementById("feedbackStatus");
const feedbackMessageEl = document.getElementById("feedbackMessage");
const consoleOutputEl = document.getElementById("consoleOutput");

function getCurrentList() {
  return CHALLENGES_BY_LEVEL[currentLevel] || [];
}

function getCurrentProblem() {
  return getCurrentList()[currentIndex];
}

function renderProblem() {
  const list = getCurrentList();
  const problem = getCurrentProblem();
  if (!problem) return;

  isCurrentSolved = false;
  hintsUsedCount = 0;

  currentLevelTagEl.textContent = `NIVEL ${currentLevel.toUpperCase()}`;
  currentTypeTagEl.textContent = problem.type;
  stepCounterEl.textContent = `Reto ${currentIndex + 1} / ${list.length}`;
  problemTitleEl.textContent = problem.title;
  problemDescriptionEl.textContent = problem.description;
  codeEditorEl.value = problem.starterCode || "";

  helpCountEl.textContent = "Ayudas usadas: 0";
  helpContentEl.textContent = "";
  helpContentEl.classList.add("hidden");

  feedbackBoxEl.className = "feedback-box hidden";
  consoleOutputEl.classList.add("hidden");
  consoleOutputEl.textContent = "";

  // Bloquea el avance hasta que se resuelva correctamente
  nextBtn.disabled = true;
  const isLast = currentIndex >= list.length - 1;
  nextBtn.textContent = isLast ? "🔒 Nivel completado" : "🔒 Siguiente reto";
}

function showFeedback(ok, statusText, messageText, outputText) {
  feedbackBoxEl.className = `feedback-box ${ok ? "success" : "error"}`;
  feedbackStatusEl.textContent = statusText;
  feedbackMessageEl.textContent = messageText;

  if (outputText) {
    consoleOutputEl.textContent = outputText;
    consoleOutputEl.classList.remove("hidden");
  } else {
    consoleOutputEl.classList.add("hidden");
  }
}

function handleCheck() {
  const problem = getCurrentProblem();
  const inputVal = codeEditorEl.value;

  if (!inputVal.trim()) {
    isCurrentSolved = false;
    nextBtn.disabled = true;
    showFeedback(
      false,
      "Entrada vacía",
      "Debes escribir una solución antes de comprobar. No puedes avanzar todavía."
    );
    return;
  }

  try {
    const result = problem.testCode(inputVal);
    if (result.ok) {
      isCurrentSolved = true;
      nextBtn.disabled = false;
      const list = getCurrentList();
      nextBtn.textContent =
        currentIndex < list.length - 1 ? "▶ Siguiente reto (Desbloqueado)" : "✔ Último reto resuelto";

      showFeedback(
        true,
        "¡Correcto!",
        "Has resuelto el reto. Ya se muestra la validación y puedes avanzar.",
        result.output
      );
    } else {
      isCurrentSolved = false;
      nextBtn.disabled = true;
      showFeedback(
        false,
        "Aún no es correcto",
        "Revisa tu solución o pide ayuda. El avance sigue bloqueado hasta resolverlo.",
        result.output
      );
    }
  } catch (err) {
    isCurrentSolved = false;
    nextBtn.disabled = true;
    showFeedback(
      false,
      "Error al ejecutar",
      "Hay un error de sintaxis o ejecución en tu código.",
      err.message
    );
  }
}

function handleHelp() {
  const problem = getCurrentProblem();
  const hints = problem.hints || [];
  if (!hints.length) return;

  if (hintsUsedCount < hints.length) {
    hintsUsedCount += 1;
  }

  helpCountEl.textContent = `Ayudas usadas: ${hintsUsedCount} / ${hints.length}`;
  helpContentEl.innerHTML = hints
    .slice(0, hintsUsedCount)
    .map((h, idx) => `<p><strong>Pista ${idx + 1}:</strong> ${h}</p>`)
    .join("");
  helpContentEl.classList.remove("hidden");
}

function handleNext() {
  if (!isCurrentSolved) return;
  const list = getCurrentList();
  if (currentIndex < list.length - 1) {
    currentIndex += 1;
    renderProblem();
  }
}

levelBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    levelBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentLevel = btn.dataset.level;
    currentIndex = 0;
    renderProblem();
  });
});

checkBtn.addEventListener("click", handleCheck);
nextBtn.addEventListener("click", handleNext);
helpBtn.addEventListener("click", handleHelp);
resetCodeBtn.addEventListener("click", () => {
  const problem = getCurrentProblem();
  codeEditorEl.value = problem.starterCode || "";
});

renderProblem();