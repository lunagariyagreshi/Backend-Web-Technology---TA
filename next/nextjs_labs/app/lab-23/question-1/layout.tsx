

import type { ReactNode } from "react";

export default function Question1Layout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <div>

        {/* children displays the normal page.
            modal displays the intercepted route inside the modal slot. */}

      {children}
      {modal}
    </div>
  );
}