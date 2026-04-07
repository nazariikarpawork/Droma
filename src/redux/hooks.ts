import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

/**
 * Typed versions of the react-redux hooks. The plain ones know nothing about
 * this store: `useDispatch()` rejects thunks and `useSelector` hands back an
 * `unknown` state, which is where most of the dashboard's type errors came from.
 */
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
