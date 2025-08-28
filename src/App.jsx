import { useState, useEffect } from "react";
import "./App.css";
import Closing from "./components/closing";
import Input from "./components/input";
import RadioGroup from "./components/radioGroup";
import Button from "./components/button";
import Card from "./components/card";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [form, setForm] = useState({
    title: "",
    desc: "",
    status: "To do",
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.title || !form.desc) return;
    if (editIndex !== null) {
      // Edit mode
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = form;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      // Add mode
      setTodos([...todos, form]);
    }
    setForm({ title: "", desc: "", status: "To do" });
  };

  const handleEdit = (index) => {
    setForm(todos[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
    // Jika sedang edit item yang dihapus, reset form
    if (editIndex === index) {
      setForm({ title: "", desc: "", status: "To do" });
      setEditIndex(null);
    }
  };

  return (
    <>
      <div className="app-container">
        <div style={{ marginBottom: "2rem" }}>
          <Closing text="To do List" />
        </div>

        <Input
          label="Judul"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Masukan judul..."
        />
        <Input
          label="Deskripsi"
          name="desc"
          type="textarea"
          value={form.desc}
          onChange={handleChange}
          placeholder="Masukan deskripsi."
        />
        <RadioGroup
          label="Status"
          name="status"
          options={["To do", "In Progress", "Done"]}
          value={form.status}
          onChange={handleChange}
        />
        <Button
          onClick={handleSubmit}
          style={{ width: "100%", marginTop: "1rem" }}
        >
          {editIndex !== null ? "Simpan" : "Tambah"}
        </Button>

        <div className="cards-list">
          {todos.map((todo, i) => (
            <Card
              key={i}
              title={todo.title}
              desc={todo.desc}
              status={todo.status}
              onEdit={() => handleEdit(i)}
              onDelete={() => handleDelete(i)}
            />
          ))}
        </div>
      </div>
      <div style={{ marginTop: "2rem", textAlign: "center" }}>
        <Closing text="Copyright 2025" />
      </div>
    </>
  );
}

export default App;
