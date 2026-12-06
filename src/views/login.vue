<template>
  <main class="login-gate">
    <section class="login-card" aria-label="管理员登录">
      <div class="brand-emblem" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 19V5" />
          <path d="M4 19h16" />
          <path d="M8 15l4-4 3 3 5-6" />
        </svg>
      </div>
      <h1 class="title">{{ title }}</h1>

      <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form">
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            type="text"
            auto-complete="off"
            placeholder="管理员账号"
          >
            <svg-icon slot="prefix" icon-class="user" class="el-input__icon input-icon" />
          </el-input>
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            auto-complete="off"
            placeholder="登录密码"
            @keyup.enter.native="handleLogin"
          >
            <svg-icon slot="prefix" icon-class="password" class="el-input__icon input-icon" />
          </el-input>
        </el-form-item>

        <el-form-item v-if="captchaEnabled" prop="code">
          <div class="captcha-row">
            <el-input
              v-model="loginForm.code"
              auto-complete="off"
              placeholder="验证码"
              @keyup.enter.native="handleLogin"
            >
              <svg-icon slot="prefix" icon-class="validCode" class="el-input__icon input-icon" />
            </el-input>
            <button type="button" class="login-code" title="点击刷新验证码" @click="getCode">
              <img v-if="codeUrl" :src="codeUrl" class="login-code-img" alt="验证码" />
            </button>
          </div>
        </el-form-item>

        <el-form-item style="width: 100%; margin-bottom: 0;">
          <el-button
            :loading="loading"
            size="medium"
            type="primary"
            class="login-submit"
            @click.native.prevent="handleLogin"
          >
            <span v-if="!loading">登录</span>
            <span v-else>登录中...</span>
          </el-button>
        </el-form-item>
      </el-form>
    </section>
  </main>
</template>

<script>
import { getCodeImg } from '@/api/login'
import Cookies from 'js-cookie'
import { encrypt, decrypt } from '@/utils/jsencrypt'

/**
 * 天问管理后台极简居中登录门禁（Luminous 浅色紫靛卡），配合 index.html noindex 避免信息外泄。
 */
export default {
  name: 'Login',
  data() {
    return {
      title: '天问管理后台',
      codeUrl: '',
      loginForm: {
        username: '',
        password: '',
        rememberMe: false,
        code: '',
        uuid: ''
      },
      loginRules: {
        username: [
          { required: true, trigger: 'blur', message: '请输入管理员账号' }
        ],
        password: [
          { required: true, trigger: 'blur', message: '请输入登录密码' }
        ],
        code: [{ required: true, trigger: 'change', message: '请输入验证码' }]
      },
      loading: false,
      captchaEnabled: true,
      redirect: undefined
    }
  },
  watch: {
    $route: {
      handler(route) {
        this.redirect = route.query && route.query.redirect
      },
      immediate: true
    }
  },
  created() {
    this.getCode()
    this.getCookie()
  },
  methods: {
    /** 拉取登录图形验证码并更新 UUID。 */
    getCode() {
      getCodeImg().then(res => {
        this.captchaEnabled = res.captchaEnabled === undefined ? true : res.captchaEnabled
        if (this.captchaEnabled) {
          this.codeUrl = 'data:image/gif;base64,' + res.img
          this.loginForm.uuid = res.uuid
        }
      })
    },
    /** 从本地 Cookie 恢复上次保存的登录账号与密文密码。 */
    getCookie() {
      const username = Cookies.get('username')
      const password = Cookies.get('password')
      const rememberMe = Cookies.get('rememberMe')
      this.loginForm = {
        ...this.loginForm,
        username: username === undefined ? this.loginForm.username : username,
        password: password === undefined ? this.loginForm.password : decrypt(password),
        rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
      }
    },
    /** 校验表单并提交管理员登录请求。 */
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (!valid) {
          return
        }
        this.loading = true
        if (this.loginForm.rememberMe) {
          Cookies.set('username', this.loginForm.username, { expires: 30 })
          Cookies.set('password', encrypt(this.loginForm.password), { expires: 30 })
          Cookies.set('rememberMe', this.loginForm.rememberMe, { expires: 30 })
        } else {
          Cookies.remove('username')
          Cookies.remove('password')
          Cookies.remove('rememberMe')
        }
        this.$store.dispatch('Login', this.loginForm).then(() => {
          this.$router.push({ path: this.redirect || '/' }).catch(() => {})
        }).catch(() => {
          this.loading = false
          if (this.captchaEnabled) {
            this.getCode()
          }
        })
      })
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.login-gate {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px 16px;
  background-color: #FAF8FF;
  background-image:
    radial-gradient(at 10% 8%, rgba(99, 91, 255, 0.13) 0px, transparent 50%),
    radial-gradient(at 90% 10%, rgba(0, 212, 255, 0.12) 0px, transparent 48%),
    radial-gradient(at 52% 92%, rgba(121, 40, 202, 0.08) 0px, transparent 52%);
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid #E2E7FF;
  border-radius: 20px;
  padding: 34px 28px 30px;
  box-shadow: 0 24px 56px -14px rgba(99, 91, 255, 0.16), 0 8px 24px rgba(19, 27, 46, 0.06);
  text-align: center;
}

.brand-emblem {
  width: 52px;
  height: 52px;
  border-radius: 15px;
  margin: 0 auto 16px;
  background: linear-gradient(135deg, #635BFF 0%, #5347EE 52%, #7928CA 100%);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 26px -8px rgba(99, 91, 255, 0.48), inset 0 1px 1px rgba(255, 255, 255, 0.55);
}

.title {
  margin: 0 0 24px;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #131B2E;
}

.login-form {
  text-align: left;

  ::v-deep .el-input__inner {
    height: 44px;
    border-radius: 12px;
    border: 1px solid #E2E7FF;
    background: #FAF8FF;
    color: #131B2E;
    transition: border-color 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;

    &:focus {
      background: #FFFFFF;
      border-color: #635BFF;
      box-shadow: 0 0 0 3px rgba(99, 91, 255, 0.15);
    }
  }

  .input-icon {
    height: 44px;
    width: 14px;
    margin-left: 2px;
    color: #64748B;
  }
}

.captcha-row {
  display: flex;
  align-items: center;
  gap: 10px;

  .el-input {
    flex: 1;
  }
}

.login-code {
  width: 112px;
  height: 44px;
  padding: 0;
  border-radius: 12px;
  border: 1px solid #E2E7FF;
  background: #FAF8FF;
  overflow: hidden;
  cursor: pointer;
  flex-shrink: 0;
}

.login-code-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.login-submit {
  width: 100%;
  height: 44px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
  background: linear-gradient(135deg, #635BFF 0%, #5347EE 50%, #7928CA 100%) !important;
  border: none !important;
  box-shadow: 0 10px 24px -8px rgba(99, 91, 255, 0.48);
}
</style>
