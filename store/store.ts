export const useStore = defineStore('store', {
  state: () => ({ 
    color: false,
    width: 10,
  }),
  getters: {
    
  },
  actions: {
    changeColor() {
      this.color = !this.color
    },

    increase() {
      if(this.width < 100)
      this.width = this.width + 10
    },

    decrease() {
      if(this.width > 0)
      this.width = this.width - 10
    },
  },
})