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

      <div class="sso-actions">
        <el-button
          :loading="loading"
          size="medium"
          type="primary"
          class="login-submit"
          @click.native.prevent="handleGoogleSso"
        >
          <span class="google-g-pill" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
            </svg>
          </span>
          <span v-if="!loading">使用 Google 账号登录</span>
          <span v-else>正在验证权限...</span>
        </el-button>
        <div v-if="errorMsg" class="auth-err" role="alert">{{ errorMsg }}</div>
      </div>
    </section>
  </main>
</template>

<script>
const DEFAULT_SSO_BASE_URL = 'https://auth.kitspry.com'

/**
 * 天问管理后台极简居中 Google SSO 登录门禁（Luminous 浅色紫靛卡），配合 index.html noindex 避免信息外泄。
 */
export default {
  name: 'Login',
  data() {
    return {
      title: '天问管理后台',
      loading: false,
      errorMsg: '',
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
    this.handleSsoCallback()
  },
  methods: {
    /**
     * 跳转到统一认证中心发起管理员 Google 账号登录。
     */
    handleGoogleSso() {
      if (this.loading) {
        return
      }
      const ssoBase = (process.env.VUE_APP_SSO_BASE_URL || DEFAULT_SSO_BASE_URL).replace(/\/+$/, '')
      const returnUrl = new URL('/login', window.location.origin)
      if (this.redirect) {
        returnUrl.searchParams.set('redirect', this.redirect)
      }
      window.location.href = `${ssoBase}/login?return_to=${encodeURIComponent(returnUrl.toString())}&prompt=select_account`
    },

    /**
     * 处理统一认证中心回跳携带的 sso_token 或错误状态，交换后台管理员 JWT。
     */
    handleSsoCallback() {
      const query = (this.$route && this.$route.query) || {}
      const errorCode = query.error
      if (errorCode === 'forbidden') {
        this.errorMsg = '当前账号暂无访问权限'
        return
      }
      if (errorCode === 'invalid') {
        this.errorMsg = 'Google 登录验证未通过，请重试'
        return
      }
      const ssoToken = query.sso_token || query.ssoToken
      if (!ssoToken) {
        return
      }
      const cleanQuery = { ...query }
      delete cleanQuery.sso_token
      delete cleanQuery.ssoToken
      this.$router.replace({ path: '/login', query: cleanQuery }).catch(() => {})

      this.loading = true
      this.errorMsg = ''
      this.$store.dispatch('SsoLogin', ssoToken).then(() => {
        this.$router.push({ path: this.redirect || '/' }).catch(() => {})
      }).catch(err => {
        this.loading = false
        this.errorMsg = (err && err.message) || '当前账号暂无访问权限'
      })
    }
  }
}
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.login-gate {
  box-sizing: border-box;
  min-height: 100vh;
  min-height: 100dvh;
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

.sso-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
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

  ::v-deep > span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
}

.google-g-pill {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.auth-err {
  min-height: 20px;
  font-size: 13px;
  font-weight: 600;
  color: #E11D48;
  text-align: center;
}
</style>
