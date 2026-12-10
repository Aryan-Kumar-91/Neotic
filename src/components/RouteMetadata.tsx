import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyRouteMetadata, getRouteMetadata } from "@/lib/routeMetadata";

export default function RouteMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    applyRouteMetadata(getRouteMetadata(pathname));
  }, [pathname]);

  return null;
}
