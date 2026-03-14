import axios from 'axios'

const creatApi = () => axios.create({
    baseURL: 'https://41f1b1c3ed16c9aa.mokky.dev',
    headers: {
        'Content-Type':'application.json'
    }
})

const classicApi = creatApi()

export { classicApi }

