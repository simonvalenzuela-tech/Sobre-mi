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

const activityMock1 = {
  id: 1,
  title: "Title",
  description: "Description",
  imgUrl: "http://",
};

const activityMock2 = {
  id: 2,
  title: "Title 2",
  description: "Description",
  imgUrl: "http://",
};

describe("Clase Activity", () => {
  it("Debe ser una clase", () => {
    expect(typeof Activity.prototype.constructor).toBe("function");
  });

  it("Debe crear una instancia con las propiedades dadas" , () => {
    const newActivity = new Activity(
      activityMock1.id, 
      activityMock1.title,
      activityMock1.description, 
      activityMock1.imgUrl
    );

    expect(newActivity.id).toBe(activityMock1.id);
    expect(newActivity.title).toBe(activityMock1.title);
    expect(newActivity.description).toBe(activityMock1.description);
    expect(newActivity.imgUrl).toBe(activityMock1.imgUrl);
  });
});

describe("Clase Respository", () => {
  let repository = new Repository();

  beforeEach(() => {
    repository = new Repository();
  });

  it("Debe ser una clase", () => {
     expect(typeof Repository.prototype.constructor).toBe("function");
  });

  it("Se debe crear correctamente una instancia", () => {
    expect(repository instanceof Repository).toBeTrue();
  });

  it("El metodo getAllActivities debe traer un array vacio", () => {
    expect(repository.getAllActivities()).toEqual([]);
  });

  it("El metodo createActivity debe crear una actividad y sumarla al array", () => {
    repository.createActivity(activityMock1);
    const allActivity = repository.getAllActivities();
   
    expect(allActivity.length).toBe(1);
    expect(allActivity[0].id).toBe(activityMock1.id);
    expect(allActivity[0].title).toBe(activityMock1.title);
    expect(allActivity[0].description).toBe(activityMock1.description);
    expect(allActivity[0].imgUrl).toBe(activityMock1.imgUrl);
  });

  it("Cuando se crea una nueva actividad, el id debe ser unico y autoincremental", () => {
    repository.createActivity(activityMock1);
    repository.createActivity(activityMock2);

    const allActivity = repository.getAllActivities();

    expect(allActivity[0].id).toBe(1);
    expect(allActivity[1].id).toBe(2);
  });

  it("El metodo deleteActivity debe eliminar una actividad por ID", () => {
    repository.createActivity(activityMock1);
    repository.createActivity(activityMock2);
    repository.deleteActivity(1);

    const allActivities = repository.getAllActivities();

    expect(allActivities.length).toBe(1);
    expect(allActivities[0].id).toBe(2);
  });
});