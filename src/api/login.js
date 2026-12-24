import request from '@/utils/request'

/**
 * 使用统一登录中心颁发的短期 sso_token 换取若依后台管理员 JWT。
 *
 * @param {string} ssoToken auth.kitspry.com 下发的短期断言令牌
 * @returns {Promise<object>} 包含 token 的认证结果
 */
export function ssoLogin(ssoToken) {
  return request({
    url: '/auth/sso-login',
    headers: {
      isToken: false,
      repeatSubmit: false
    },
    method: 'post',
    data: { ssoToken }
  })
}

// 兼容历史引用：密码登录入口已在服务端停用
export function login(username, password, code, uuid) {
  const data = {
    username,
    password,
    code,
    uuid
  }
  return request({
    url: '/login',
    headers: {
      isToken: false,
      repeatSubmit: false
    },
    method: 'post',
    data: data
  })
}

// 兼容历史引用：注册方法
export function register(data) {
  return request({
    url: '/register',
    headers: {
      isToken: false
    },
    method: 'post',
    data: data
  })
}

// 获取用户详细信息
export function getInfo() {
  return request({
    url: '/getInfo',
    method: 'get'
  })
}

// 解锁屏幕
export function unlockScreen(password) {
  return request({
    url: '/unlockscreen',
    method: 'post',
    data: { password }
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/logout',
    method: 'post'
  })
}

// 获取验证码
export function getCodeImg() {
  return request({
    url: '/captchaImage',
    headers: {
      isToken: false
    },
    method: 'get',
    timeout: 20000
  })
}