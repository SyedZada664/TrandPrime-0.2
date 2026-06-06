import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  component: RedirectHome,
});

function RedirectHome() {
  useEffect(() => { window.location.replace("/home.html"); }, []);
  return (
    <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", fontFamily: "system-ui" }}>
      <p>Loading LUXE…</p>
    </div>
  );
}
