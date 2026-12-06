<template>
  <div class="app-container home">
    <el-card shadow="never" class="workspace-header">
      <div class="workspace-head-row">
        <div>
          <div class="workspace-title">天问体育管理工作台</div>
          <div class="workspace-sub">选择下方真实业务模块进入赛事推荐管理、用户资产核算与系统运维审计。</div>
        </div>
        <button
          id="btnWorkbenchRefresh"
          type="button"
          class="ks-icon-btn"
          :class="{ 'is-loading': refreshing }"
          :disabled="refreshing"
          title="刷新工作台状态"
          aria-label="刷新工作台状态"
          @click="refreshWorkbench"
        >
          <svg class="ks-refresh-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
        </button>
      </div>
    </el-card>

    <el-row :gutter="16" class="workspace-grid">
      <el-col v-for="item in modules" :key="item.path" :xs="24" :sm="12" :md="6">
        <el-card shadow="hover" class="module-card" @click.native="navigateTo(item.path)">
          <div class="module-top">
            <span class="module-tray" :class="item.trayClass" aria-hidden="true">
              <svg v-if="item.iconKind === 'chart'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 19V5" />
                <path d="M4 19h16" />
                <path d="M8 15l4-4 3 3 5-6" />
              </svg>
              <svg v-else-if="item.iconKind === 'wallet'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="6" width="18" height="13" rx="3" />
                <path d="M16 12h5" />
              </svg>
              <svg v-else-if="item.iconKind === 'shield'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
                <path d="M9.5 12l2 2 3.5-4" />
              </svg>
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <polyline points="14 3 14 8 19 8" />
                <line x1="9" y1="13" x2="15" y2="13" />
                <line x1="9" y1="17" x2="13" y2="17" />
              </svg>
            </span>
            <span class="ks-ext-badge" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="8 7 17 7 17 16" />
              </svg>
            </span>
          </div>
          <div class="module-name">{{ item.title }}</div>
          <div class="module-desc">{{ item.desc }}</div>
          <div class="module-foot">进入模块</div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
/**
 * 天问管理后台首页工作台，遵循 Luminous 浅色紫靛视觉标准与彩色圆角托盘图标规范。
 */
export default {
  name: 'Index',
  data() {
    return {
      refreshing: false,
      modules: [
        {
          title: 'AI 推荐与赛事',
          desc: '查看双模型赛前推荐、盘口赔率与完场结算状态。',
          iconKind: 'chart',
          trayClass: 'tray-indigo',
          path: '/tianwen/recommend'
        },
        {
          title: '用户与资产管理',
          desc: '检索注册用户、核对 USDT 余额及调整免费查看次数。',
          iconKind: 'wallet',
          trayClass: 'tray-emerald',
          path: '/tianwen/user'
        },
        {
          title: '后台账号权限',
          desc: '维护管理员账号、角色权限与菜单访问控制。',
          iconKind: 'shield',
          trayClass: 'tray-blue',
          path: '/system/user'
        },
        {
          title: '操作与登录日志',
          desc: '审计后台关键操作记录与管理员登录会话。',
          iconKind: 'log',
          trayClass: 'tray-amber',
          path: '/monitor/operlog'
        }
      ]
    }
  },
  methods: {
    /**
     * 刷新工作台视图并执行至少 280ms 旋转反馈。
     */
    refreshWorkbench() {
      if (this.refreshing) {
        return
      }
      this.refreshing = true
      const startTs = Date.now()
      const done = () => {
        const wait = Math.max(0, 280 - (Date.now() - startTs))
        setTimeout(() => {
          this.refreshing = false
        }, wait)
      }
      if (this.$tab && typeof this.$tab.refreshPage === 'function') {
        Promise.resolve(this.$tab.refreshPage(this.$route)).finally(done)
        return
      }
      done()
    },
    /**
     * 跳转至指定后台业务路由。
     * @param {string} path 目标路由路径
     */
    navigateTo(path) {
      this.$router.push(path).catch(() => {})
    }
  }
}
</script>

<style scoped lang="scss">
.home {
  padding: 20px;
  min-height: calc(100vh - 90px);
  background: #FAF8FF;
}

.workspace-header {
  margin-bottom: 18px;
}

.workspace-head-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.workspace-title {
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #131B2E;
}

.workspace-sub {
  margin-top: 6px;
  font-size: 13px;
  color: #64748B;
}

.workspace-grid {
  row-gap: 16px;
}

.module-card {
  cursor: pointer;
  margin-bottom: 16px;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #A5B4FC !important;
  }
}

.module-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.module-tray {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 12px -5px rgba(19, 27, 46, 0.32), inset 0 1px 1px rgba(255, 255, 255, 0.58);

  &.tray-indigo {
    background: linear-gradient(135deg, #7C74FF 0%, #5347EE 100%);
  }

  &.tray-emerald {
    background: linear-gradient(135deg, #34D399 0%, #059669 100%);
  }

  &.tray-blue {
    background: linear-gradient(135deg, #60A5FA 0%, #2563EB 100%);
  }

  &.tray-amber {
    background: linear-gradient(135deg, #FB923C 0%, #EA580C 100%);
  }
}

.module-name {
  font-size: 16px;
  font-weight: 700;
  color: #131B2E;
}

.module-desc {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.55;
  color: #64748B;
  min-height: 40px;
}

.module-foot {
  margin-top: 12px;
  font-size: 13px;
  font-weight: 700;
  color: #635BFF;
}
</style>
