import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("la app carga al menos 4 tecnologías emergentes al iniciar", () => {
  render(<App />);
  const items = screen.getAllByRole("listitem");
  expect(items.length).toBeGreaterThanOrEqual(4);
});

test("cada tecnología muestra su nombre en la interfaz", () => {
  render(<App />);
  expect(screen.getByText(/IA Generativa/i)).toBeInTheDocument();
  expect(screen.getByText(/Computación Cuántica/i)).toBeInTheDocument();
  expect(screen.getByText(/Blockchain \(Web3\)/i)).toBeInTheDocument();
  expect(screen.getByText(/Internet de las Cosas \(IoT\)/i)).toBeInTheDocument();
});

test("es posible agregar una nueva tecnología mediante el formulario", () => {
  render(<App />);

  const input = screen.getByPlaceholderText(
    /Edge AI, WebAssembly, Digital Twins/i
  );
  const button = screen.getByRole("button", { name: /agregar/i });

  fireEvent.change(input, { target: { value: "Digital Twins" } });
  fireEvent.click(button);

  expect(screen.getByText(/Digital Twins/i)).toBeInTheDocument();
});

test("al agregar una tecnología, se muestra en la lista sin recargar la página", () => {
  render(<App />);

  const input = screen.getByPlaceholderText(
    /Edge AI, WebAssembly, Digital Twins/i
  );
  const button = screen.getByRole("button", { name: /agregar/i });

  fireEvent.change(input, { target: { value: "Edge AI" } });
  fireEvent.click(button);

  const items = screen.getAllByRole("listitem");
  const textos = items.map((li) => li.textContent);
  expect(textos.join(" ")).toMatch(/Edge AI/i);
});

test("una tecnología puede ser marcada y desmarcada como favorita", () => {
  render(<App />);

  // buscamos el <li> que contiene "IA Generativa"
  const item = screen.getByText(/IA Generativa/i).closest("li");
  expect(item).toHaveClass("fav"); // empieza como favorita

  const button = item.querySelector("button");

  // desmarcar como favorita
  fireEvent.click(button);
  expect(item).not.toHaveClass("fav");

  // volver a marcar como favorita
  fireEvent.click(button);
  expect(item).toHaveClass("fav");
});
