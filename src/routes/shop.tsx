import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/shop")({
  component: () => {
    useEffect(() => { window.location.replace("/shop.html" + window.location.search); }, []);
    return null;
  },
});
