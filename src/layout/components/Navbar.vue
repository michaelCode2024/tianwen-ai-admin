<template>
  <div class="navbar" :class="'nav' + navType">
    <hamburger v-if="device === 'mobile'" id="hamburger-container" :is-active="sidebar.opened" class="hamburger-container" @toggleClick="toggleSideBar" />

    <breadcrumb v-if="navType == 1" id="breadcrumb-container" class="breadcrumb-container" />
    <top-nav v-if="navType == 2" id="topmenu-container" class="topmenu-container" />
    <template v-if="navType == 3">
      <logo v-show="showLogo" :collapse="false"></logo>
      <top-bar id="topbar-container" class="topbar-container" />
    </template>
    <div class="right-menu">
      <template v-if="device !== 'mobile'">
        <search id="header-search" class="right-menu-item" />

        <screenfull id="screenfull" class="right-menu-item hover-effect" />

        <el-tooltip content="消息通知" effect="dark" placement="bottom">
          <header-notice id="header-notice" class="right-menu-item hover-effect" />
        </el-tooltip>
      </template>

      <button
        id="btnAdminRefresh"
        type="button"
        class="ks-icon-btn navbar-refresh-btn"
        :class="{ 'is-loading': refreshing }"
        :disabled="refreshing"
        title="刷新当前视图"
        aria-label="刷新当前视图"
        @click="refreshCurrentPage"
      >
        <svg class="ks-refresh-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <polyline points="21 3 21 9 15 9" />
        </svg>
      </button>

      <el-dropdown class="avatar-container right-menu-item" trigger="click">
        <button type="button" class="ks-account-chip" title="打开个人中心菜单">
          <img v-if="avatar" :src="avatar" class="user-avatar" alt="" />
          <span v-else class="user-avatar-fallback">{{ avatarInitial }}</span>
          <span class="user-nickname">{{ nickName || '管理员' }}</span>
        </button>
        <el-dropdown-menu slot="dropdown">
          <router-link to="/user/profile">
            <el-dropdown-item>个人中心</el-dropdown-item>
          </router-link>
          <el-dropdown-item v-if="setting" @click.native="setLayout">
            <span>布局设置</span>
          </el-dropdown-item>
          <el-dropdown-item @click.native="lockScreen">
            <span>锁定屏幕</span>
          </el-dropdown-item>
          <el-dropdown-item divided @click.native="logout">
            <span>退出登录</span>
          </el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Breadcrumb from '@/components/Breadcrumb'
import TopNav from './TopNav'
import TopBar from './TopBar'
import Logo from './Sidebar/Logo'
import Hamburger from '@/components/Hamburger'
import Screenfull from '@/components/Screenfull'
import Search from '@/components/HeaderSearch'
import HeaderNotice from './HeaderNotice'

/**
 * 天问管理后台 Luminous 吸顶导航栏，集成 36x36 旋转刷新按钮与顶栏右上角交互式个人中心芯片。
 */
export default {
  components: {
    Breadcrumb,
    Logo,
    TopNav,
    TopBar,
    Hamburger,
    Screenfull,
    Search,
    HeaderNotice
  },
  data() {
    return {
      refreshing: false
    }
  },
  computed: {
    ...mapGetters([
      'sidebar',
      'avatar',
      'device',
      'nickName'
    ]),
    avatarInitial() {
      const name = String(this.nickName || '管').trim()
      return name ? name.charAt(0).toUpperCase() : '管'
    },
    setting: {
      get() {
        return this.$store.state.settings.showSettings
      }
    },
    navType: {
      get() {
        return this.$store.state.settings.navType
      }
    },
    showLogo: {
      get() {
        return this.$store.state.settings.sidebarLogo
      }
    }
  },
  methods: {
    /** 切换左侧导航栏展开/折叠状态。 */
    toggleSideBar() {
      this.$store.dispatch('app/toggleSideBar')
    },
    /** 触发当前激活标签页刷新并保持至少 280ms 旋转防连击反馈。 */
    refreshCurrentPage() {
      if (this.refreshing) {
        return
      }
      this.refreshing = true
      const startTs = Date.now()
      const finish = () => {
        const wait = Math.max(0, 280 - (Date.now() - startTs))
        setTimeout(() => {
          this.refreshing = false
        }, wait)
      }
      try {
        if (this.$tab && typeof this.$tab.refreshPage === 'function') {
          Promise.resolve(this.$tab.refreshPage(this.$route)).finally(finish)
          return
        }
      } catch (e) {
        // 回退路由重定向刷新
      }
      this.$router.replace({ path: '/redirect' + this.$route.fullPath }).catch(() => {}).finally(finish)
    },
    /** 打开右侧布局设置抽屉。 */
    setLayout() {
      this.$emit('setLayout')
    },
    /** 锁定当前后台会话并跳转至锁屏页。 */
    lockScreen() {
      const currentPath = this.$route.fullPath
      this.$store.dispatch('lock/lockScreen', currentPath).then(() => {
        this.$router.push('/lock')
      })
    },
    /** 确认并注销当前管理员登录态。 */
    logout() {
      this.$confirm('确定注销并退出系统吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$store.dispatch('LogOut').then(() => {
          location.href = '/index'
        })
      }).catch(() => {})
    }
  }
}
</script>

<style lang="scss" scoped>
.navbar.nav3 {
  .hamburger-container {
    display: none !important;
  }
}

.navbar {
  height: 52px;
  overflow: hidden;
  position: relative;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid #E5E9F5;
  box-shadow: none;
  display: flex;
  align-items: center;
  padding-right: 16px;
  box-sizing: border-box;

  .hamburger-container {
    line-height: 52px;
    height: 100%;
    cursor: pointer;
    transition: background 0.2s;
    -webkit-tap-highlight-color: transparent;
    display: flex;
    align-items: center;
    flex-shrink: 0;
    margin-right: 8px;

    &:hover {
      background: #F4F5FF;
    }
  }

  .breadcrumb-container {
    flex-shrink: 0;
  }

  .topmenu-container {
    position: absolute;
    left: 50px;
  }

  .topbar-container {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    overflow: hidden;
    margin-left: 8px;
  }

  .right-menu {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    margin-left: auto;

    &:focus {
      outline: none;
    }

    .right-menu-item {
      display: inline-flex;
      align-items: center;
      padding: 0 6px;
      height: 36px;
      font-size: 18px;
      color: #475569;

      &.hover-effect {
        cursor: pointer;
        border-radius: 10px;
        transition: background 0.15s ease, color 0.15s ease;

        &:hover {
          background: #F4F5FF;
          color: #635BFF;
        }
      }
    }

    .navbar-refresh-btn {
      margin-left: 2px;
      width: 32px;
      height: 32px;
      border: none;
      background: transparent;
      border-radius: 9px;
      box-shadow: none;
      &:hover {
        background: #F1F3FA;
        color: #635BFF;
      }
    }

    .avatar-container {
      padding: 0;

      .ks-account-chip {
        height: 34px;
        padding: 0 8px 0 4px;
        border-radius: 10px;
        border: none;
        background: transparent;
        color: #131B2E;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        transition: background-color 0.15s ease;

        &:hover {
          background: rgba(19, 27, 46, 0.05);
        }

        .user-avatar {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          object-fit: cover;
        }

        .user-avatar-fallback {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background: linear-gradient(135deg, #635BFF 0%, #7928CA 100%);
          color: #FFFFFF;
          font-size: 12px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .user-nickname {
          font-size: 12.5px;
          font-weight: 700;
          color: #131B2E;
          max-width: 110px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ks-admin-badge {
          font-size: 10px;
          font-weight: 800;
          padding: 2px 6px;
          border-radius: 999px;
          background: linear-gradient(135deg, #1E1B4B 0%, #4338CA 100%);
          color: #FDE68A;
          letter-spacing: 0.03em;
        }
      }
    }
  }
}
</style>
