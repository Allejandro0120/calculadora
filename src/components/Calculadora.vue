<template>
    <div class="min-h-screen grid place-items-center bg-base-200 p-4">
        <div class="card bg-base-100 shadow-xl/30 rounded-lg/10 [--calc-w:12rem]">
            <div class="card-body gap-2">
                <div class="flex justify-end h-32">
                    <input class="input input-ghost text-right text-4xl font-mono h-full pt-16 w-[var(--calc-w)] [min-height:unset]" :value="display" readonly />
                </div>

                <!-- <div class="grid grid-cols-4 gap-2 w-[var(--calc-w)]"> -->
                <div class="grid grid-cols-4 gap-2 w-[var(--calc-w)]">
                    <button class="btn btn-neutral btn-circle shadow-xl/30" @click="clear">AC</button>
                    <button class="btn btn-neutral btn-circle shadow-xl/30" @click="toggleSign">±</button>
                    <button class="btn btn-neutral btn-circle shadow-xl/30" @click="percent">%</button>
                    <button class="btn btn-warning btn-circle shadow-xl/30" @click="append('/')">÷</button>
                </div>
                <div class="grid grid-cols-4 gap-2 w-[var(--calc-w)]">
                    <button class="btn btn-circle shadow-xl/30" @click="append('7')">7</button>
                    <button class="btn btn-circle shadow-xl/30" @click="append('8')">8</button>
                    <button class="btn btn-circle shadow-xl/30" @click="append('9')">9</button>
                    <button class="btn btn-circle btn-warning shadow-xl/30" @click="append('*')">×</button>
                </div>
                <div class="grid grid-cols-4 gap-2 w-[var(--calc-w)]">
                    <button class="btn btn-circle shadow-xl/30" @click="append('4')">4</button>
                    <button class="btn btn-circle shadow-xl/30" @click="append('5')">5</button>
                    <button class="btn btn-circle shadow-xl/30" @click="append('6')">6</button>
                    <button class="btn btn-circle btn-warning shadow-xl/30" @click="append('-')">−</button>
                </div>
                <div class="grid grid-cols-4 gap-2 w-[var(--calc-w)]">
                    <button class="btn btn-circle shadow-xl/30" @click="append('1')">1</button>
                    <button class="btn btn-circle shadow-xl/30" @click="append('2')">2</button>
                    <button class="btn btn-circle shadow-xl/30" @click="append('3')">3</button>
                    <button class="btn btn-circle btn-warning shadow-xl/30" @click="append('+')">+</button>
                </div>
                <div class="grid grid-cols-4 gap-2 w-[var(--calc-w)]">
                    <button class="btn col-span-2 rounded-full shadow-xl/30" @click="append('0')">0</button>
                    <button class="btn btn-circle shadow-xl/30" @click="append('.')">.</button>
                    <button class="btn btn-circle btn-warning shadow-xl/30" @click="evaluate">=</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { computed } from 'vue'
    import { useStore } from 'vuex'

    const store = useStore()
    const display = computed(() => store.getters.display)

    const append = (v) => store.dispatch('append', v)
    const clear = () => store.dispatch('clear')
    const backspace = () => store.dispatch('backspace')
    const toggleSign = () => store.dispatch('toggleSign')
    const percent = () => store.dispatch('percent')
    const evaluate = () => store.dispatch('evaluate')
</script>
