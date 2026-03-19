import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { HomePage } from "./home-page";

describe("HomePage", () => {
  it("renderiza el mensaje principal", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: /training planner empieza con una base moderna/i,
      }),
    ).toBeInTheDocument();
  });
});
