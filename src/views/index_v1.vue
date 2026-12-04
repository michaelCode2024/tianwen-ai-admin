<template>
  <div class="app-container home">
    <el-card shadow="never" class="workspace-header">
      <div class="workspace-title">天问体育管理工作台</div>
      <div class="workspace-sub">选择下方业务模块进入推荐管理、用户资产与系统运维。</div>
    </el-card>

    <el-row :gutter="16" class="workspace-grid">
      <el-col v-for="item in modules" :key="item.path" :xs="24" :sm="12" :md="6">
        <el-card shadow="hover" class="module-card" @click.native="navigateTo(item.path)">
          <div class="module-icon">
            <i :class="item.icon" />
          </div>
          <div class="module-name">{{ item.title }}</div>
          <div class="module-desc">{{ item.desc }}</div>
          <el-button type="text" size="small" class="module-link">进入模块 ›</el-button>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
/**
 * 天问管理后台概览工作台，提供真实业务模块快捷入口。
 */
export default {
  name: 'IndexV1',
  data() {
    return {
      modules: [
        {
          title: 'AI 推荐与赛事',
          desc: '查看双模型赛前推荐、盘口赔率与完场结算状态。',
          icon: 'el-icon-s-data',
          path: '/tianwen/recommend'
        },
        {
          title: '用户与资产管理',
          desc: '检索注册用户、核对 USDT 余额及调整免费查看次数。',
          icon: 'el-icon-user',
          path: '/tianwen/user'
        },
        {
          title: '后台账号权限',
          desc: '维护管理员账号、角色权限与菜单访问控制。',
          icon: 'el-icon-setting',
          path: '/system/user'
        },
        {
          title: '操作与登录日志',
          desc: '审计后台关键操作记录与管理员登录会话。',
          icon: 'el-icon-document',
          path: '/monitor/operlog'
        }
      ]
    }
  },
  methods: {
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
}
.workspace-header {
  margin-bottom: 18px;
}
.workspace-title {
  font-size: 20px;
  font-weight: 700;
  color: #1f2937;
}
.workspace-sub {
  margin-top: 6px;
  font-size: 13px;
  color: #6b7280;
}
.workspace-grid {
  row-gap: 16px;
}
.module-card {
  cursor: pointer;
  margin-bottom: 16px;
}
.module-icon {
  font-size: 24px;
  color: #409eff;
  margin-bottom: 10px;
}
.module-name {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
}
.module-desc {
  margin-top: 6px;
  font-size: 13px;
  line-height: 1.5;
  color: #6b7280;
  min-height: 40px;
}
.module-link {
  margin-top: 8px;
  padding-left: 0;
}
</style>
