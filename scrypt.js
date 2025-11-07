
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("tareaInput");
  const btnAgregar = document.getElementById("btnAgregar");
  const lista = document.getElementById("listaTareas");

  btnAgregar.addEventListener("click", () => {
    const texto = input.value.trim();

    
    if (texto === "") {
      alert("Por favor, escribe una tarea antes de agregarla.");
      return;
    }

    // Crear elementos
    const li = document.createElement("li");
    const span = document.createElement("span");
    const btnEliminar = document.createElement("button");

    span.textContent = texto;
    btnEliminar.textContent = "x";
    btnEliminar.classList.add("btn-eliminar");

    span.addEventListener("click", () => {
      span.classList.toggle("completada");
    });

    btnEliminar.addEventListener("click", () => {
      li.remove();
    });

    
    li.appendChild(span);
    li.appendChild(btnEliminar);
    lista.appendChild(li);

  
    input.value = "";
  });
});
