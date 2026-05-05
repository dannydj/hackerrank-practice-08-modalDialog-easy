import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "../components/Modal";

function renderModal(overrides: Partial<React.ComponentProps<typeof Modal>> = {}) {
  const onClose = vi.fn();
  const utils = render(
    <Modal
      isOpen
      onClose={onClose}
      title="Confirm action"
      {...overrides}
    >
      <p>Are you sure you want to continue?</p>
    </Modal>,
  );
  return { onClose, ...utils };
}

describe("Modal", () => {
  describe("visibility", () => {
    it("does not render anything when isOpen is false", () => {
      const { container } = render(
        <Modal isOpen={false} onClose={vi.fn()} title="Hidden">
          <p>Should not be visible</p>
        </Modal>,
      );

      expect(container).toBeEmptyDOMElement();
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(screen.queryByText(/should not be visible/i)).not.toBeInTheDocument();
    });

    it("renders the dialog when isOpen is true", () => {
      renderModal();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  describe("content", () => {
    it("renders the title inside the dialog", () => {
      renderModal({ title: "Delete item?" });

      expect(
        screen.getByRole("heading", { name: /delete item\?/i, level: 2 }),
      ).toBeInTheDocument();
    });

    it("renders children inside the dialog body", () => {
      renderModal();

      const body = screen.getByTestId("modal-body");
      expect(body).toBeInTheDocument();
      expect(body).toHaveTextContent(/are you sure you want to continue\?/i);
    });
  });

  describe("accessibility", () => {
    it("uses role=dialog with aria-modal=true", () => {
      renderModal();

      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute("aria-modal", "true");
    });

    it("links the dialog to its title via aria-labelledby", () => {
      renderModal({ title: "Save changes" });

      const dialog = screen.getByRole("dialog");
      const labelledBy = dialog.getAttribute("aria-labelledby");
      expect(labelledBy).toBeTruthy();

      const heading = document.getElementById(labelledBy!);
      expect(heading).not.toBeNull();
      expect(heading).toHaveTextContent(/save changes/i);
    });

    it("renders a close button with an accessible name", () => {
      renderModal();
      expect(
        screen.getByRole("button", { name: /close dialog/i }),
      ).toBeInTheDocument();
    });
  });

  describe("interactions", () => {
    it("calls onClose when the close button is clicked", async () => {
      const user = userEvent.setup();
      const { onClose } = renderModal();

      await user.click(screen.getByRole("button", { name: /close dialog/i }));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("calls onClose when the backdrop is clicked", async () => {
      const user = userEvent.setup();
      const { onClose } = renderModal();

      await user.click(screen.getByTestId("modal-backdrop"));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("does NOT call onClose when clicking inside the dialog content", async () => {
      const user = userEvent.setup();
      const { onClose } = renderModal();

      await user.click(screen.getByTestId("modal-body"));
      await user.click(screen.getByRole("heading", { level: 2 }));

      expect(onClose).not.toHaveBeenCalled();
    });

    it("calls onClose when the Escape key is pressed while open", async () => {
      const user = userEvent.setup();
      const { onClose } = renderModal();

      await user.keyboard("{Escape}");

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it("does NOT call onClose on Escape when the modal is closed", async () => {
      const user = userEvent.setup();
      const onClose = vi.fn();

      render(
        <Modal isOpen={false} onClose={onClose} title="Hidden">
          <p>Hidden body</p>
        </Modal>,
      );

      await user.keyboard("{Escape}");

      expect(onClose).not.toHaveBeenCalled();
    });

    it("does NOT call onClose on non-Escape key presses", async () => {
      const user = userEvent.setup();
      const { onClose } = renderModal();

      await user.keyboard("a");
      await user.keyboard("{Enter}");

      expect(onClose).not.toHaveBeenCalled();
    });
  });
});
