<template>
  <div class="login-gate">
    <aside class="brand-pane" aria-hidden="true">
      <div class="brand-top">
        <div class="brand-emblem brand-emblem--sm">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19V5" />
            <path d="M4 19h16" />
            <path d="M8 15l4-4 3 3 5-6" />
          </svg>
        </div>
        <span class="brand-top-name">天问体育 Console</span>
      </div>
      <div class="brand-visual">
        <svg viewBox="0 0 260 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="twShieldA" x1="60" y1="24" x2="210" y2="196" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.96" />
              <stop offset="52%" stop-color="#DDD8FF" stop-opacity="0.88" />
              <stop offset="100%" stop-color="#A5B4FC" stop-opacity="0.72" />
            </linearGradient>
            <linearGradient id="twPrism" x1="34" y1="96" x2="128" y2="176" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95" />
              <stop offset="55%" stop-color="#C4B5FD" stop-opacity="0.85" />
              <stop offset="100%" stop-color="#7C74FF" stop-opacity="0.78" />
            </linearGradient>
          </defs>
          <ellipse cx="136" cy="196" rx="76" ry="12" fill="rgba(99,91,255,0.14)" />
          <path d="M148 24L212 49V106C212 149 183 182 148 194C113 182 84 149 84 106V49L148 24Z" fill="url(#twShieldA)" stroke="rgba(255,255,255,0.9)" stroke-width="2.5" />
          <path d="M148 42L196 61V105C196 138 174 164 148 174C122 164 100 138 100 105V61L148 42Z" fill="#635BFF" fill-opacity="0.16" stroke="rgba(99,91,255,0.32)" stroke-width="1.5" />
          <path d="M133 108L144 119L166 95" stroke="#5347EE" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
          <polygon points="78,94 124,158 38,164" fill="url(#twPrism)" stroke="rgba(255,255,255,0.92)" stroke-width="2" />
        </svg>
      </div>
      <div class="brand-foot">
        <h2>{{ title }}</h2>
        <p>统一身份认证与体育赛事运营安全管理入口</p>
        <div class="brand-pills">
          <div class="brand-pill"><span class="brand-pill-ico">✓</span><span>全链路操作审计</span></div>
          <div class="brand-pill"><span class="brand-pill-ico">✓</span><span>企业级会话加密</span></div>
          <div class="brand-pill"><span class="brand-pill-ico">✓</span><span>多端协同安全验证</span></div>
        </div>
      </div>
    </aside>
    <main class="form-pane">
      <section class="login-card" aria-label="管理员登录">
        <div class="brand-emblem mobile-emblem" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19V5" />
            <path d="M4 19h16" />
            <path d="M8 15l4-4 3 3 5-6" />
          </svg>
        </div>
        <h1 class="title">欢迎回来</h1>
        <p class="sub-tip">请使用授权 Google 账号完成安全登录</p>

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
        <div class="sec-foot">受统一身份认证保护 · 仅限授权管理员访问</div>
      </section>
    </main>
  </div>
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
  display: grid;
  grid-template-columns: minmax(420px, 46%) 1fr;
  background-color: #FFFFFF;
}

.brand-pane {
  position: relative;
  overflow: hidden;
  background: linear-gradient(155deg, #F5F3FF 0%, #EDE9FF 52%, #E6EBFF 100%);
  border-right: 1px solid #E5E8FA;
  padding: 40px 46px 42px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.brand-top {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.brand-top-name {
  font-size: 16px;
  font-weight: 800;
  color: #131B2E;
}

.brand-visual {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px 0;

  svg {
    width: min(250px, 66%);
    height: auto;
    filter: drop-shadow(0 24px 36px rgba(99, 91, 255, 0.2));
  }
}

.brand-foot {
  h2 {
    margin: 0 0 8px;
    font-size: 28px;
    font-weight: 800;
    color: #131B2E;
    letter-spacing: -0.025em;
  }

  p {
    margin: 0 0 20px;
    font-size: 14px;
    color: #55607A;
  }
}

.brand-pills {
  display: flex;
  flex-direction: column;
  gap: 9px;
  align-items: flex-start;
}

.brand-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 7px 14px 7px 9px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(226, 231, 255, 0.95);
  font-size: 13px;
  font-weight: 600;
  color: #25304A;
  box-shadow: 0 6px 18px -6px rgba(99, 91, 255, 0.14);
}

.brand-pill-ico {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: linear-gradient(135deg, #7C74FF 0%, #5347EE 100%);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
}

.form-pane {
  background: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px 24px;
}

.login-card {
  width: 100%;
  max-width: 396px;
  background: transparent;
  border: none;
  border-radius: 0;
  padding: 8px 4px;
  box-shadow: none;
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

  &--sm {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    margin: 0;
  }
}

.mobile-emblem {
  display: none;
}

.title {
  margin: 0 0 8px;
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #131B2E;
}

.sub-tip {
  margin: 0 0 26px;
  font-size: 13.5px;
  color: #55607A;
}

.sec-foot {
  margin-top: 22px;
  font-size: 12px;
  color: #7B869E;
}

@media (max-width: 880px) {
  .login-gate {
    grid-template-columns: 1fr;
    background: linear-gradient(155deg, #F5F3FF 0%, #FAF8FF 100%);
  }
  .brand-pane {
    display: none;
  }
  .form-pane {
    background: transparent;
    padding: 24px 16px;
  }
  .login-card {
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid #E2E7FF;
    border-radius: 20px;
    padding: 32px 24px 26px;
    box-shadow: 0 24px 56px -14px rgba(99, 91, 255, 0.16);
  }
  .mobile-emblem {
    display: inline-flex;
  }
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
