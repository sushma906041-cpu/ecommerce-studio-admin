import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authApi } from '../api/storeAdminApi';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => sessionStorage.getItem('storeAdminToken'));
  const [user, setUser] = useState(() => { try { return JSON.parse(sessionStorage.getItem('storeAdminUser') || 'null'); } catch { return null; } });
  const [checking, setChecking] = useState(Boolean(token));
  useEffect(() => {
    const expired = () => { setToken(null); setUser(null); };
    window.addEventListener('store-admin-session-expired', expired);
    return () => window.removeEventListener('store-admin-session-expired', expired);
  }, []);
  useEffect(() => {
    let active = true;
    if (!token) { setChecking(false); return; }
    authApi.me().then(({data}) => { if (active) { setUser(data); sessionStorage.setItem('storeAdminUser', JSON.stringify(data)); } })
      .catch(() => { if (active) { sessionStorage.removeItem('storeAdminToken'); sessionStorage.removeItem('storeAdminUser'); setToken(null); setUser(null); } })
      .finally(() => active && setChecking(false));
    return () => { active = false; };
  }, []);
  const login = async (email, password) => {
    const {data} = await authApi.login({email, password});
    if (!data?.accessToken || data?.role !== 'STORE_ADMIN') throw new Error('The backend response is missing an accessToken or does not identify this account as STORE_ADMIN.');
    sessionStorage.setItem('storeAdminToken', data.accessToken);
    sessionStorage.setItem('storeAdminUser', JSON.stringify(data));
    setToken(data.accessToken); setUser(data);
    try { const profile = await authApi.me(); setUser(profile.data); sessionStorage.setItem('storeAdminUser', JSON.stringify(profile.data)); } catch { /* Dashboard will show the API error on its next protected request. */ }
    return data;
  };
  const logout = () => { sessionStorage.removeItem('storeAdminToken'); sessionStorage.removeItem('storeAdminUser'); setToken(null); setUser(null); };
  const value = useMemo(() => ({token,user,checking,login,logout,isAuthenticated:Boolean(token)}), [token,user,checking]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
