class Activity {
  constructor(id, title, description, imgUrl) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.imgUrl = imgUrl;
  }
}

class Repository {
  constructor() {
    this.activities = [];
    this.id = 0;
  }

  getAllActivities() {
    return [...this.activities];
  }

  createActivity({ title, description, imgUrl }) {
    this.id++;
    const activity = new Activity(this.id, title, description, imgUrl);
    this.activities.push(activity);
  }

  deleteActivity(id) {
    this.activities = this.activities.filter((activity) => activity.id !== id);
  }
}

const repository = new Repository();

const activityToElement = ({ id, title, description, imgUrl }) => {
  const cardContainer = document.createElement("div");
  cardContainer.classList.add("activity-card-container");

  const cardTitle = document.createElement("h3");
  const cardDescription = document.createElement("p");
  const cardImg = document.createElement("img");

  cardTitle.textContent = title;
  cardDescription.textContent = description;
  cardImg.src = imgUrl;
  cardImg.alt = title;

  const button = document.createElement("button");
  button.textContent = "Eliminar";
  button.addEventListener("click", () => {
    repository.deleteActivity(id);
    addToDOM(); // 
  });

  cardContainer.append(cardImg, cardTitle, cardDescription, button);

  return cardContainer;
};

const addToDOM = () => {
  const activitiesContainer = document.getElementById("contenedorActividades"); 

  activitiesContainer.innerHTML = ""; 

  const activities = repository.getAllActivities();
  const activitiesToElements = activities.map(activityToElement);
  activitiesToElements.forEach((element) =>
    activitiesContainer.appendChild(element),
  );
};

const actividadesForm = document.getElementById("actividadesForm"); 

const submitHandler = (event) => {
  event.preventDefault();

  const formData = new FormData(actividadesForm); // ✅ F mayúscula
  const { title, description, imgUrl } = Object.fromEntries(formData);

  if (!title || !description || !imgUrl)
    return alert("Titulo, descripción y URL son obligatorios");

  repository.createActivity({ title, description, imgUrl });

  addToDOM();
};

actividadesForm.addEventListener("submit", submitHandler);

const confirmarNombre = document.getElementById("confirmarNombre");

if (confirmarNombre) {
  confirmarNombre.addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value;
    if (!nombre) return alert("Por favor ingresá tu nombre.");
    document.getElementById("nombreVisitante").textContent = nombre;
  });
}