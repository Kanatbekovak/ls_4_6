import {create} from 'zustand'
import { classicApi } from '../api/axios'

export const useProductsStore = create((set,get) => ({
    data:[],
    loading: false,
    error: null,
    oneProduct: null,

    loadData: async ()=> {
        set({loading: true, error: null})
        const {data} = await classicApi.get('/products')
        // const products = await JSON.parse(data)
        set({data, loading: false})
    },

    loadDataOneProduct: async (id)=>{
        set({loading: true, error: null,oneProduct: null})
        const {data} = await classicApi.get(`/products/${id}`)
        // const products = await JSON.parse(data)
        set({oneProduct:data, loading: false})
    }
}))