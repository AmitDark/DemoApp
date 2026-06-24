import { useAppDispatch, useAppSelector } from './store';

export function useAuth() {
  const auth = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  return { auth, dispatch };
}

export function useUser() {
  const user = useAppSelector((state) => state.auth.user);
  return user;
}

export function useIsAdmin() {
  const user = useAppSelector((state) => state.auth.user);
  return user?.role === 'admin';
}

export function useIsManager() {
  const user = useAppSelector((state) => state.auth.user);
  return user?.role === 'manager';
}

export function useIsEmployee() {
  const user = useAppSelector((state) => state.auth.user);
  return user?.role === 'employee';
}
