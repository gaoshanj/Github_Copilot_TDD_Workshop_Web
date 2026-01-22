import { create } from 'zustand'

export interface Exercise {
  id: string
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  mode: 'tdd' | 'skills'
  completed: boolean
}

interface AppStore {
  currentExerciseId: string | null
  exercises: Exercise[]
  setCurrentExerciseId: (id: string | null) => void
  markExerciseCompleted: (id: string) => void
}

export const useAppStore = create<AppStore>((set) => ({
  currentExerciseId: null,
  exercises: [
    {
      id: 'string-reversal',
      title: '字符串反转',
      description: '使用 TDD 方式实现一个字符串反转函数',
      difficulty: 'beginner',
      mode: 'tdd',
      completed: false,
    },
    {
      id: 'calculator',
      title: '简单计算器',
      description: '用 Skills 方式构建一个基础计算器组件',
      difficulty: 'beginner',
      mode: 'skills',
      completed: false,
    },
    {
      id: 'todo-list',
      title: '待办事项列表',
      description: '综合运用 TDD 和 Skills 的完整应用',
      difficulty: 'intermediate',
      mode: 'tdd',
      completed: false,
    },
  ],
  setCurrentExerciseId: (id) =>
    set({ currentExerciseId: id }),
  markExerciseCompleted: (id) =>
    set((state) => ({
      exercises: state.exercises.map((ex) =>
        ex.id === id ? { ...ex, completed: true } : ex,
      ),
    })),
}))
