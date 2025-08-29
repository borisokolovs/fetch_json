const DATA_URL = "./json/data.json"; // ruta del JSON
const container = document.getElementById("container"); // div donde vamos a mostrar la info

function showData(data) {
  const students = data.students; // accedemos al array dentro del JSON
  for (const item of students) {
    container.innerHTML += `<p>${item.name} ${item.lastname}</p>`;
  }
}


fetch(DATA_URL)
  .then(response => response.json())   // convertimos la respuesta en JSON
  .then(data => showData(data))        // mostramos los datos usando la función
  .catch(error => console.error("Error cargando el JSON:", error));
