import { defineStore } from 'pinia'

export const useDefaultStore = defineStore('default', {
    state: () => ({
        whoami: 'This starter is created by Antonija Pek.',
    }),
    actions: {},
})
