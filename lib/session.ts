"use client";

import { useSyncExternalStore } from "react";

export type User = { name: string };

const KEY = "av_user";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

// The raw string is the snapshot: it stays equal between reads, unlike a parsed object.
function getSnapshot() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

const getServerSnapshot = () => null;

function parseUser(raw: string | null): User | null {
  try {
    const value = JSON.parse(raw ?? "null");
    return typeof value?.name === "string" ? { name: value.name } : null;
  } catch {
    return null;
  }
}

export function useUser() {
  return parseUser(useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot));
}

export function signIn(name: string) {
  const user: User = {
    name: (name.trim() || "PLAYER1").toUpperCase().slice(0, 10),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(user));
  } catch {
    // Storage blocked: the visitor stays signed out.
  }
  listeners.forEach((l) => l());
}

export function signOut() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Storage blocked: there is no session to remove.
  }
  listeners.forEach((l) => l());
}
