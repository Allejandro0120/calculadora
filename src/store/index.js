import { createStore } from 'vuex'

const isFiniteNumber = (n) => Number.isFinite(n) && !Number.isNaN(n)

export default createStore({
    state: {
        expr: '',
        result: '0'
    },
    getters: {
        display: (s) => s.expr || s.result,
    },
    mutations: {
        APPEND(state, payload) {
            state.expr += payload
        },
        CLEAR(state) {
            state.expr = ''
            state.result = '0'
        },
        BACKSPACE(state) {
            state.expr = state.expr.slice(0, -1)
        },
        TOGGLE_SIGN(state) {
            const m = state.expr.match(/(-?\d+\.?\d*)$/)
            if (!m) return
            const start = state.expr.slice(0, -m[0].length)
            const num = parseFloat(m[0])
            state.expr = start + (num * -1).toString()
        },
        PERCENT(state) {
            const m = state.expr.match(/(\d+\.?\d*)$/)
            if (!m) return
            const start = state.expr.slice(0, -m[0].length)
            const num = parseFloat(m[0]) / 100
            state.expr = start + num.toString()
        },
        SET_RESULT(state, value) {
            state.result = value
        }
    },
    actions: {
        append({ commit }, v) { commit('APPEND', v) },
        clear({ commit }) { commit('CLEAR') },
        backspace({ commit }) { commit('BACKSPACE') },
        toggleSign({ commit }) { commit('TOGGLE_SIGN') },
        percent({ commit }) { commit('PERCENT') },
        evaluate({ state, commit }) {
            try {
                const val = Function(`"use strict"; return (${state.expr || 0})`)()
                commit('SET_RESULT', isFiniteNumber(val) ? String(val) : 'Error')
                commit('CLEAR')
                commit('APPEND', String(val))
            } catch {
                commit('SET_RESULT', 'Error')
            }
        }
    }
})
