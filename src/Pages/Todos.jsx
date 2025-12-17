import Container from "../components/ui/Container";
import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { TodoModal } from "../components/Todo/TodoModal";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTodo = async () => {
    try {
      const res = await fetch("http://localhost:5000/todos");
      const allTodos = await res.json();
      setTodos(...allTodos);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  return (
    <Container>
      <div className="flex justify-between mt-32 px-4">
        <div className="flex items-center gap-3">
          <SearchIcon />
          <Input placeholder="Search" />
        </div>
        <div>
          <TodoModal
            setIsLoading={setIsLoading}
            setError={setError}
            setTodos={setTodos}
            todos={todos}
          />
        </div>
      </div>
      <div className="border-b border-gray-200 my-5" />
      <div className="space-y-3">
        {todos.map((item) => (
          <div
            className="border border-gray-300 px-3 py-2 rounded-md flex items-center gap-2"
            key={item._id}
          >
            <Checkbox />
            <p className="font-semibold">{item.todo}</p>
            <div className="bg-red-500 size-4 rounded-full" />
          </div>
        ))}
      </div>
    </Container>
  );
};

export default Todos;
