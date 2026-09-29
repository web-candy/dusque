import { defineStore } from 'pinia'

export const useSiteName = defineStore('sitename', () => {
  //const sitename = ref('http://localhost:3000/') // for accessing local files during development
  const sitename = ref('https://dusque.net/')  // for accessing files on the live site
  
  return { sitename }
})

