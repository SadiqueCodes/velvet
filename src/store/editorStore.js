import { create } from "zustand";
import { templates } from "../data/templates";

const baseConfig = {
  shape: "flat",
  title: "You're Invited",
  subtitle: "Celebrate with us",
  body: "Saturday, July 18, 2026\n7:00 PM\nYour Dream Venue",
  fontFamily: "Georgia, serif",
  primaryColor: "#ffffff",
  secondaryColor: "#c9a94f",
  gradientA: "#faf6ea",
  gradientB: "#dfcfaa",
  backgroundTexture: "none",
  decorations: {
    flowers: true,
    lights: true,
    particles: true
  },
  animationPreset: "cardOpen",
  imageDataUrl: "",
  imageScale: 1
};

export const useEditorStore = create((set, get) => ({
  ...baseConfig,
  templates,
  cameraIntro: true,
  previewMode: true,
  shareLink: "",
  isRecording: false,
  setField: (field, value) => set({ [field]: value }),
  setDecoration: (key, value) =>
    set((state) => ({
      decorations: {
        ...state.decorations,
        [key]: value
      }
    })),
  applyTemplate: (templateId) => {
    const template = get().templates.find((item) => item.id === templateId);
    if (!template) return;
    set({ ...template.config });
  },
  resetScene: () => set({ ...baseConfig, shareLink: "" }),
  setShareLink: (link) => set({ shareLink: link }),
  setRecording: (value) => set({ isRecording: value })
}));
