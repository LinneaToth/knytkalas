"use client";
import { useRef } from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export default function DateField(props: Props) {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <input
      {...props}
      ref={ref}
      onFocus={() => {
        //feature check; showPicker() is a newer date picking API to automatically open calendar. If it isn't available, user will just get to enter their date/time in a regular date picker that doesn't open automatically
        if (typeof ref.current?.showPicker === "function") {
          ref.current.showPicker();
        }
      }}
    />
  );
}
