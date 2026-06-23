// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { describe, it, expect, beforeAll } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./lib/theme";
import { AppShell } from "./components/AppShell";
import Cockpit from "./screens/Cockpit";
import History from "./screens/History";
import Settings from "./screens/Settings";
import { seedIfEmpty } from "./db/seed";

function wrap(node: React.ReactNode, route = "/") {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return (
    <QueryClientProvider client={qc}>
      <ThemeProvider>
        <MemoryRouter initialEntries={[route]}>
          <AppShell>{node}</AppShell>
        </MemoryRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

describe("screens render without throwing", () => {
  beforeAll(async () => {
    await seedIfEmpty();
  });

  it("cockpit computes and shows a verdict band", async () => {
    render(wrap(<Cockpit />));
    // headline index NDX → green verdict in fixture mode
    await waitFor(() => expect(screen.getByText("TAKE THE TRADE")).toBeTruthy(), { timeout: 4000 });
  });

  it("history renders the ledger with seeded trades", async () => {
    render(wrap(<History />, "/history"));
    await waitFor(() => expect(screen.getByText(/closed ·/)).toBeTruthy());
    expect(screen.getAllByText("NASDAQ").length).toBeGreaterThan(0);
  });

  it("settings renders the editable panels", async () => {
    render(wrap(<Settings />, "/settings"));
    await waitFor(() => expect(screen.getByText("override rules")).toBeTruthy());
    expect(screen.getByText("indices watched")).toBeTruthy();
  });
});
