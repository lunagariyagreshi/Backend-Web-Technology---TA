export const instant = false;

import CloseButton from "../../CloseButton";

export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "white",
          color: "black",
          padding: "30px",
          borderRadius: "10px",
        }}
      >
        <h1>Photo {id}</h1>
        <p>This photo is displayed in a modal.</p>

        <CloseButton />
      </div>
    </div>
  );
}