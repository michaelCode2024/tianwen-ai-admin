<template>
    <div :class="['sidebar-theme-wrapper', {'has-logo':showLogo}, settings.sideTheme]" :style="{ backgroundColor: settings.sideTheme === 'theme-dark' ? variables.menuBackground : variables.menuLightBackground }">
        <logo v-if="showLogo" :collapse="isCollapse" />
        <el-scrollbar :class="settings.sideTheme" wrap-class="scrollbar-wrapper">
            <el-menu
                :default-active="activeMenu"
                :collapse="isCollapse"
                :background-color="settings.sideTheme === 'theme-dark' ? variables.menuBackground : variables.menuLightBackground"
                :text-color="settings.sideTheme === 'theme-dark' ? variables.menuColor : variables.menuLightColor"
                :unique-opened="true"
                :active-text-color="settings.theme"
                :collapse-transition="false"
                mode="vertical"
            >
                <sidebar-item
                    v-for="(route, index) in sidebarRouters"
                    :key="route.path  + index"
                    :item="route"
                    :base-path="route.path"
                />
            </el-menu>
        </el-scrollbar>
        <div class="sidebar-collapse-footer">
            <el-tooltip :content="isCollapse ? '展开侧栏' : '收起侧栏'" :disabled="!isCollapse" placement="right">
                <button
                    type="button"
                    class="sidebar-collapse-btn"
                    :aria-label="isCollapse ? '展开侧栏' : '收起侧栏'"
                    @click="toggleSideBar"
                >
                    <svg class="sidebar-collapse-ico" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="16" rx="3.2" stroke="currentColor" stroke-width="1.75" />
                        <rect x="4.5" y="5.5" width="5" height="13" rx="1.8" fill="currentColor" fill-opacity="0.14" />
                        <line x1="9.5" y1="4.5" x2="9.5" y2="19.5" stroke="currentColor" stroke-width="1.75" />
                        <path v-if="isCollapse" d="M13.2 9.5L15.7 12L13.2 14.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
                        <path v-else d="M15.7 9.5L13.2 12L15.7 14.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <span v-show="!isCollapse" class="sidebar-collapse-text">收起侧栏</span>
                </button>
            </el-tooltip>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapState } from "vuex"
import Logo from "./Logo"
import SidebarItem from "./SidebarItem"
import variables from "@/assets/styles/variables.scss"

export default {
    components: { SidebarItem, Logo },
    computed: {
        ...mapState(["settings"]),
        ...mapGetters(["sidebarRouters", "sidebar"]),
        activeMenu() {
            const route = this.$route
            const { meta, path } = route
            // if set path, the sidebar will highlight the path you set
            if (meta.activeMenu) {
                return meta.activeMenu
            }
            return path
        },
        showLogo() {
            return this.$store.state.settings.sidebarLogo
        },
        variables() {
            return variables
        },
        isCollapse() {
            return !this.sidebar.opened
        }
    },
    methods: {
        /** 切换左侧导航栏折叠与展开状态。 */
        toggleSideBar() {
            this.$store.dispatch("app/toggleSideBar")
        }
    }
}
</script>

<style lang="scss" scoped>
.sidebar-theme-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.sidebar-collapse-footer {
  flex-shrink: 0;
  padding: 10px 10px 12px;
  border-top: 1px solid #E2E7FF;
}

.sidebar-collapse-btn {
  width: 100%;
  height: 36px;
  padding: 0 11px;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: #64748B;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease, transform 0.12s ease;
  user-select: none;

  &:hover {
    background: rgba(19, 27, 46, 0.055);
    color: #131B2E;
  }

  &:active {
    transform: scale(0.985);
  }
}

.sidebar-collapse-ico {
  flex-shrink: 0;
  display: block;
}

.sidebar-collapse-text {
  white-space: nowrap;
}
</style>
