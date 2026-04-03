import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

const API_URL = '/api/channels'

export const useCounterStore = defineStore('counter', () => {
  //define state
  const count = ref(0)
  //define methods (action)
  const increment = () => {
    count.value++
  }

  //getter
  const doubleCount = computed(() => count.value * 2)

  //async
  const list = ref([])
  const getList = async () => {
    const res = await axios.get(API_URL)
    list.value = res.data
  }

  //return as object
  return {
    count,
    increment,
    doubleCount,
    list,
    getList,
  }
})
