const agregarBtn = document.getElementById("agregarBtn");
const tareaInput = document.getElementById("tareaInput");
const listaTareas = document.getElementById("listaTareas");

agregarBtn.addEventListener("click", agregarTarea);

function agregarTarea() {
  const texto = tareaInput.value.trim();

  if (texto === "") {
    alert("Por favor, escribe una tarea.");
    return;
  }

  const li = document.createElement("li");
  li.className = "tarea";

  li.innerHTML = `
    <span>${texto}</span>
    <div>
      <button class="btn-accion" onclick="marcarRealizada(this)">✅</button>
      <button class="btn-accion" onclick="eliminarTarea(this)">❌</button>
    </div>
  `;

  listaTareas.appendChild(li);
  tareaInput.value = "";
  tareaInput.focus();
}

function marcarRealizada(boton) {
  const tarea = boton.closest("li");
  tarea.classList.toggle("realizada");
}

function eliminarTarea(boton) {
  const tarea = boton.closest("li");
  tarea.remove();
}
