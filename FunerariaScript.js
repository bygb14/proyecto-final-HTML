// Buscar botones con cualquiera de estas clases
const botones = document.querySelectorAll(".boton, .btn-primary, .compra");

botones.forEach((btn) => {
  btn.addEventListener("click", function () {
    alert("Se a mandado tu formulario con exito!");
  });
});
