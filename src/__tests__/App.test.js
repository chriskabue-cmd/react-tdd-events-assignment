import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";

// Test the initial state of the checkbox and toppings list
test("pizza checkbox is initially unchecked", () => {
  render(<App />);

  const addPepperoni = screen.getByRole("checkbox", { name: /add pepperoni/i });
  expect(addPepperoni).not.toBeChecked();
});

test("toppings list initially contains only cheese", () => {
  render(<App />);

  expect(screen.getAllByRole("listitem").length).toBe(1);
  expect(screen.getByText("Cheese")).toBeInTheDocument();
  expect(screen.queryByText("Pepperoni")).not.toBeInTheDocument();
});

// Test interactions with the checkbox and toppings list
test("checkbox appears as checked when user clicks it", async () => {
  render(<App />);
  const user = userEvent.setup();

  const addPepperoni = screen.getByRole("checkbox", { name: /add pepperoni/i });
  await user.click(addPepperoni);

  expect(addPepperoni).toBeChecked();
});

test("topping appears in toppings list when checked", async () => {
  render(<App />);
  const user = userEvent.setup();

  const addPepperoni = screen.getByRole("checkbox", { name: /add pepperoni/i });
  await user.click(addPepperoni);

  expect(screen.getAllByRole("listitem").length).toBe(2);
  expect(screen.getByText("Cheese")).toBeInTheDocument();
  expect(screen.getByText("Pepperoni")).toBeInTheDocument();
});

test("selected topping disappears when checked a second time", async () => {
  render(<App />);
  const user = userEvent.setup();

  const addPepperoni = screen.getByRole("checkbox", { name: /add pepperoni/i });

  // First click - add pepperoni
  await user.click(addPepperoni);
  expect(addPepperoni).toBeChecked();
  expect(screen.getByText("Pepperoni")).toBeInTheDocument();

  // Second click - remove pepperoni
  await user.click(addPepperoni);
  expect(addPepperoni).not.toBeChecked();
  expect(screen.queryByText("Pepperoni")).not.toBeInTheDocument();
});
