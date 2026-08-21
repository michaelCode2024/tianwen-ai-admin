import request from '@/utils/request'

export function listTianwenUsers(params) {
  return request({ url: '/tianwen/users', method: 'get', params })
}

export function adjustTianwenUser(data) {
  return request({ url: '/tianwen/users/adjust', method: 'post', data })
}
