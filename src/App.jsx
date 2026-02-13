import { useMemo, useState } from "react";
import "./App.css";

/* ===== OOP: Base + Derived classes ===== */
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = Number(age);
  }

  // base method
  getRole() {
    return "Person";
  }

  // base method that will be overridden
  getDetails() {
    return `${this.name} (${this.age}) - ${this.getRole()}`;
  }
}

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  // overriding
  getRole() {
    return "Student";
  }

  // overriding (polymorphism demo)
  getDetails() {
    return `${this.name} (${this.age}) - ${this.getRole()} | Course: ${this.course}`;
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  // overriding
  getRole() {
    return "Teacher";
  }

  // overriding (polymorphism demo)
  getDetails() {
    return `${this.name} (${this.age}) - ${this.getRole()} | Subject: ${this.subject}`;
  }
}

export default function App() {
  // create instances (objects)
  const initialPeople = useMemo(
    () => [
      new Person("Aman", 20),
      new Student("Vartika", 19, "CSE (AIML)"),
      new Teacher("Neha", 32, "Database Systems"),
    ],
    []
  );

  const [people, setPeople] = useState(initialPeople);

  // form states
  const [type, setType] = useState("Student");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [extra, setExtra] = useState("");

  function addPerson(e) {
    e.preventDefault();

    const n = name.trim();
    const a = Number(age);
    const x = extra.trim();

    if (!n) return alert("Name is required");
    if (!Number.isFinite(a) || a <= 0) return alert("Enter a valid age");

    let obj;
    if (type === "Student") {
      if (!x) return alert("Course is required");
      obj = new Student(n, a, x);
    } else if (type === "Teacher") {
      if (!x) return alert("Subject is required");
      obj = new Teacher(n, a, x);
    } else {
      obj = new Person(n, a);
    }

    setPeople((prev) => [obj, ...prev]);
    setName("");
    setAge("");
    setExtra("");
  }

  function removeIndex(index) {
    setPeople((prev) => prev.filter((_, i) => i !== index));
  }

  const extraLabel =
    type === "Student" ? "Course" : type === "Teacher" ? "Subject" : "Extra";

  const extraPlaceholder =
    type === "Student"
      ? "e.g., CSE (AIML)"
      : type === "Teacher"
      ? "e.g., Operating Systems"
      : "Not needed for Person";

  const showExtra = type !== "Person";

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <h1>Person Class Hierarchy</h1>
          <p>
            OOP in JavaScript: <b>Inheritance</b>, <b>Method Overriding</b>,{" "}
            <b>Polymorphism</b>
          </p>
        </header>

        <section className="panel">
          <h2>Add New Entity</h2>

          <form className="form" onSubmit={addPerson}>
            <div className="row">
              <label>
                Type
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="Person">Person</option>
                  <option value="Student">Student</option>
                  <option value="Teacher">Teacher</option>
                </select>
              </label>

              <label>
                Name
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                />
              </label>

              <label>
                Age
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter age"
                />
              </label>

              {showExtra && (
                <label>
                  {extraLabel}
                  <input
                    value={extra}
                    onChange={(e) => setExtra(e.target.value)}
                    placeholder={extraPlaceholder}
                  />
                </label>
              )}

              <button className="btn" type="submit">
                Add
              </button>
            </div>
          </form>
        </section>

        <section className="list">
          <h2>Rendered Instances (Polymorphism)</h2>
          <p className="hint">
            We call <code>getDetails()</code> on every object. Each class returns
            a different output (method overriding).
          </p>

          <div className="grid">
            {people.map((p, index) => (
              <div className="card" key={index}>
                <div className="badge">{p.getRole()}</div>

                <h3 className="title">{p.name}</h3>
                <p className="text">Age: {p.age}</p>

                <p className="details">{p.getDetails()}</p>

                <button className="btn danger" onClick={() => removeIndex(index)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}