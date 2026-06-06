import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/product")({
  component: () => {
    useEffect(() => { window.location.replace("/product.html" + window.location.search); }, []);
    return null;
  },
});
