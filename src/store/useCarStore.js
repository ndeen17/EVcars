import { create } from 'zustand'
import { CAR_COLORS, CAR_MODELS } from '../lib/colors'

export const useCarStore = create((set) => ({
  activeColor:    CAR_COLORS[0],
  activeModel:    'deepal',
  setActiveColor: (color) => set({ activeColor: color }),
  setActiveModel: (key)   => set({ activeModel: key }),
}))
