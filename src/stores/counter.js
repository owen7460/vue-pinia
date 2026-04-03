import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  //define state
  const count = ref(0)
  //define methods (action)
  const increment = () => {
    count.value++
  }

  //return as object
  return {
    count,
    increment,
  }
})
