import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/config";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      const savedUser = localStorage.getItem("gameshop_demo_user");
      if (savedUser) setUser(JSON.parse(savedUser));
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const register = async (name, email, password) => {
    if (!isFirebaseConfigured || !auth) {
      const demoUser = { uid: Date.now().toString(), displayName: name || email.split("@")[0], email };
      localStorage.setItem("gameshop_demo_user", JSON.stringify(demoUser));
      setUser(demoUser);
      return demoUser;
    }
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await updateProfile(cred.user, { displayName: name });
    }
    setUser({ ...cred.user, displayName: name || email.split("@")[0] });
    return cred.user;
  };

  const login = async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      const demoUser = { uid: "demo-1", displayName: email.split("@")[0], email };
      localStorage.setItem("gameshop_demo_user", JSON.stringify(demoUser));
      setUser(demoUser);
      return demoUser;
    }
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  };

  const logout = async () => {
    if (!isFirebaseConfigured || !auth) {
      localStorage.removeItem("gameshop_demo_user");
      setUser(null);
      return;
    }
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, isFirebaseConfigured }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
