"use client";

import { createStore } from "./store";

export const ageStore = createStore<{ verified: boolean; at: number | null }>("mbb-age", { verified: false, at: null });
