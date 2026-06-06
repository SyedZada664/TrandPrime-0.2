import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/admin")({
  component: () => {
    useEffect(() => { window.location.replace("/admin.html"); }, []);
    return null;
  },
});
