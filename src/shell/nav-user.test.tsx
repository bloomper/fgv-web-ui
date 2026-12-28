import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NavUser } from "./nav-user.js";
import { LogoutButton } from "./logout-button.js";
import { FgvShellProvider } from "./shell-provider.js";

// The texts' keys, so the tests do not depend on wording
vi.mock("next-intl", () => ({
  useTranslations: (namespace: string) =>
    Object.assign(
      (key: string, values?: Record<string, unknown>) => {
        const name = `${namespace}.${key}`.replace(/^FgvUi\./, "");

        return values ? `${name}:${JSON.stringify(values)}` : name;
      },
      { has: () => false }
    ),
  useLocale: () => "sv",
}));

const auth = vi.hoisted(() => ({
  session: { user: { name: "Anna Andersson", email: "anna@example.com", image: null as string | null } } as null | {
    user: { name: string; email: string; image: string | null };
  },
  signOut: vi.fn(),
}));
const toast = vi.hoisted(() => ({ message: vi.fn() }));

vi.mock("next-themes", () => ({ useTheme: () => ({ theme: "theme-poster" }) }));
vi.mock("sonner", () => ({ toast }));
vi.mock("../ui/sidebar.js", () => ({
  SidebarMenu: ({ children }: { children?: ReactNode }) => <ul>{children}</ul>,
  SidebarMenuItem: ({ children }: { children?: ReactNode }) => <li>{children}</li>,
  SidebarMenuButton: (props: object) => (
    <button
      type="button"
      {...props}
    />
  ),
  useSidebar: () => ({ isMobile: false }),
}));

describe("NavUser", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    auth.session = { user: { name: "Anna Andersson", email: "anna@example.com", image: null } };
    // jsdom cannot navigate, and its Location cannot be stubbed: silence its complaint
    vi.spyOn(console, "error").mockImplementation(() => undefined);
  });

  it("shows the user's name, e-mail and initials", () => {
    render(
      <FgvShellProvider signOut={auth.signOut}>
        <NavUser
          accountUrl="https://auth.example.com/account"
          user={auth.session!.user}
        />
      </FgvShellProvider>
    );

    expect(screen.getByText("Anna Andersson")).toBeInTheDocument();
    expect(screen.getByText("anna@example.com")).toBeInTheDocument();
    expect(screen.getByText("AA")).toBeInTheDocument();
  });

  it("falls back to the e-mail for initials and a question mark without either", () => {
    const { unmount } = render(
      <FgvShellProvider signOut={auth.signOut}>
        <NavUser
          accountUrl="/account"
          user={{ name: "", email: "kalle@example.com", image: null }}
        />
      </FgvShellProvider>
    );

    expect(screen.getByText("KA")).toBeInTheDocument();
    unmount();

    render(
      <FgvShellProvider signOut={auth.signOut}>
        <NavUser
          accountUrl="/account"
          user={{ name: "", email: "", image: null }}
        />
      </FgvShellProvider>
    );
    expect(screen.getByText("?")).toBeInTheDocument();
  });

  it("links to the account and logs out through Keycloak", async () => {
    auth.signOut.mockResolvedValue({ data: { url: "https://auth.example.com/logout" } });
    render(
      <FgvShellProvider signOut={auth.signOut}>
        <NavUser
          accountUrl="https://auth.example.com/account"
          user={auth.session!.user}
        />
      </FgvShellProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: /Anna Andersson/ }));
    expect(await screen.findByRole("link", { name: /myFgvAccount/ })).toHaveAttribute(
      "href",
      "https://auth.example.com/account"
    );

    await userEvent.click(screen.getByRole("menuitem", { name: "logout" }));

    await waitFor(() => expect(toast.message).toHaveBeenCalledWith("loggedOut"));
    expect(auth.signOut).toHaveBeenCalledWith({ disableRedirect: true });
  });

  it("goes home when Keycloak gives no logout address", async () => {
    auth.signOut.mockResolvedValue({ data: null });
    render(
      <FgvShellProvider signOut={auth.signOut}>
        <NavUser
          accountUrl="/account"
          user={auth.session!.user}
        />
      </FgvShellProvider>
    );

    await userEvent.click(screen.getByRole("button", { name: /Anna Andersson/ }));
    await userEvent.click(await screen.findByRole("menuitem", { name: "logout" }));

    await waitFor(() => expect(toast.message).toHaveBeenCalledWith("loggedOut"));
  });

  it("has room for the application's own entries, and a placeholder while the user is loading", async () => {
    const { container, rerender } = render(
      <NavUser
        accountUrl="/account"
        user={undefined}
        loading
      />
    );

    expect(container.querySelector("button")).toBeDisabled();
    rerender(
      <NavUser
        accountUrl="/account"
        user={auth.session!.user}
      >
        <span>Min profil</span>
      </NavUser>
    );
    await userEvent.click(screen.getByRole("button", { name: /Anna Andersson/ }));
    expect(await screen.findByText("Min profil")).toBeInTheDocument();
  });
});

describe("LogoutButton", () => {
  it("signs out with the application's signOut, and does nothing without one", async () => {
    auth.signOut.mockClear();
    auth.signOut.mockResolvedValue({ data: null });
    const { unmount } = render(<LogoutButton />);

    await userEvent.click(screen.getByRole("button", { name: "logout" }));
    expect(auth.signOut).not.toHaveBeenCalled();
    unmount();

    render(
      <FgvShellProvider signOut={auth.signOut}>
        <LogoutButton />
      </FgvShellProvider>
    );
    await userEvent.click(screen.getByRole("button", { name: "logout" }));
    expect(auth.signOut).toHaveBeenCalledWith({ disableRedirect: true });
  });
});
