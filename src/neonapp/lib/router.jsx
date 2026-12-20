// @ts-nocheck
import { useCallback } from "react";
import { useLocation, useNavigate as useReactNavigate } from "react-router-dom";
export { Link, Navigate, Outlet } from "react-router-dom";
// Keeps the original page navigation contract while using a standard SPA router.
export function useNavigate() {
  const navigate = useReactNavigate();
  return useCallback(
    (options) =>
      navigate(
        typeof options === "string" ? options : options.to,
        typeof options === "object" ? { replace: options.replace } : undefined,
      ),
    [navigate],
  );
}
export function useRouterState({ select }) {
  return select({ location: useLocation() });
}
