import axios from 'axios'
import { Message } from 'element-ui'

const service = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  }
})

service.interceptors.request.use(
  config => {
    const token = window.localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

const getErrorMessage = error => {
  const response = error && error.response
  const data = response && response.data
  return (data && data.message) || error.message || '网络异常，请稍后重试'
}

service.interceptors.response.use(
  response => {
    const { status, data } = response
    if (status >= 200 && status < 300) {
      if (data && typeof data === 'object' && Object.prototype.hasOwnProperty.call(data, 'code')) {
        if (data.code === 0 || data.code === 200) {
          return data.data
        }
        Message.error(data.message || '请求失败')
        return Promise.reject(data)
      }
      return data
    }
    Message.error(response.statusText || '请求失败')
    return Promise.reject(response)
  },
  error => {
    const msg = getErrorMessage(error)
    Message.error(msg)
    return Promise.reject(error)
  }
)

const request = options => service(options)

const get = (url, params = {}, config = {}) =>
  service({
    method: 'get',
    url,
    params,
    ...config
  })

const post = (url, data = {}, config = {}) =>
  service({
    method: 'post',
    url,
    data,
    ...config
  })

const put = (url, data = {}, config = {}) =>
  service({
    method: 'put',
    url,
    data,
    ...config
  })

const patch = (url, data = {}, config = {}) =>
  service({
    method: 'patch',
    url,
    data,
    ...config
  })

const del = (url, params = {}, config = {}) =>
  service({
    method: 'delete',
    url,
    params,
    ...config
  })

export default {
  request,
  get,
  post,
  put,
  patch,
  delete: del,
  service
}

