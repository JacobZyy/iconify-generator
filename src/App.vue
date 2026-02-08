<!-- eslint-disable vue/use-v-on-exact -->
<template>
    <div class="flex items-center justify-center min-h-screen bg-white p-4">
        <div class="text-center max-w-md w-full">
            <h1 class="text-2xl font-bold text-black mb-2">{{ hello }}</h1>
            <p class="text-black text-sm mb-6">This starter is created by <a href="https://apek.me" target="_blank" class="text-black underline hover:no-underline">Antonija Pek</a>. If this saved you hours of setup frustration, <a href="https://buymeacoffee.com/antonijapek" target="_blank" class="text-black underline hover:no-underline">buy me a coffee</a> ☕</p>
            <button class="px-3 py-2 rounded-sm text-white bg-black hover:bg-gray-700 transition-colors font-medium cursor-pointer" @click="myMethod">Method Demo</button>
        </div>
    </div>
</template>

<script>
import { useDefaultStore } from './defaultStore'

export default {
    setup() {
        // Access the store
        const defaultStore = useDefaultStore()

        // Set up message handling
        onmessage = async (event) => {
            if (event.data.pluginMessage.type === 'name') {
                console.log('Name triggered')

                // You can use the store inside event handlers as well
                // defaultStore.someAction()
            } else {
                console.log('Else block triggered')
            }
        }

        const myMethod = () => {
            console.log('This is my method!')
        }

        // Return state and actions that should be available in the template
        return {
            // You can add other local reactive data here
            hello: 'Hello Figma coder!',
            whoami: defaultStore.whoami,
            myMethod,
        }
    },
}
</script>
