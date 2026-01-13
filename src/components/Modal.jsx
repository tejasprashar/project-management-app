import { createPortal } from "react-dom";
import { useImperativeHandle, useRef } from "react";
import Button from "./Button.jsx";

export default function Modal({ ref, buttonCaption, children }) {
  const dialogRef = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      dialogRef.current.showModal();
    },
  }));

  return createPortal(
    <dialog
      ref={dialogRef}
      className="backdrop:bg-[rgba(17,45,78,0.5)] px-6 py-4 rounded-lg shadow-lg
                 bg-[rgb(249,247,247)] border border-[rgb(219,226,239)]"
    >
      {children}
      <form method="dialog" className="mt-4 text-right">
        <Button>{buttonCaption}</Button>
      </form>
    </dialog>,
    document.querySelector("#modal-root")
  );
}
