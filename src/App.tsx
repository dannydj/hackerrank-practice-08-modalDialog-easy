import { useState } from "react";
import { Modal } from "./components/Modal";

export function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="app">
      <h1>Modal Dialog Demo</h1>
      <p>
        Use this playground to manually verify your <code>Modal</code>{" "}
        implementation. The automated tests are the source of truth.
      </p>

      <button type="button" onClick={() => setIsOpen(true)}>
        Open modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Confirm action"
      >
        <p>Are you sure you want to continue?</p>
        <button type="button" onClick={() => setIsOpen(false)}>
          Confirm
        </button>
      </Modal>
    </main>
  );
}
