const projects = [
  {
    title: "Analizador de archivos (Python)",
    description: "Script en Python que analiza archivos de texto desde la línea de comandos.",
    link: "https://github.com/JP-PA/file-analyzer"
  },
  {
    title: "Gestor de gastos",
    description: "Aplicación para registrar gastos usando Node.js y JavaScript.",
    link: "https://github.com/JP-PA/control-gastos"
  }
];

const container = document.getElementById("projects-container");

projects.forEach(project => {
  const div = document.createElement("div");
  div.classList.add("project");

  div.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.link}" target="_blank">Ver en GitHub</a>
  `;

  container.appendChild(div);
});
