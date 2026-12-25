<template>
  <div class="app-container community-page">
    <!-- 顶部 5 项总览指标卡 -->
    <el-row :gutter="12" class="stats-row">
      <el-col :xs="12" :sm="8" :md="5">
        <el-card shadow="never" class="kpi-card">
          <div class="kpi-inner">
            <div>
              <div class="kpi-label">动态总数</div>
              <div class="kpi-val">{{ overview.totalPosts }}</div>
            </div>
            <span class="tray-ic ico-indigo" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" fill="rgba(255,255,255,0.24)" /></svg>
            </span>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="8" :md="5">
        <el-card shadow="never" class="kpi-card">
          <div class="kpi-inner">
            <div>
              <div class="kpi-label">官方战报</div>
              <div class="kpi-val purple">{{ overview.officialPosts }}</div>
            </div>
            <span class="tray-ic ico-purple" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 14.8 8.7 21 9.6 16.5 14 17.6 20.2 12 17.3 6.4 20.2 7.5 14 3 9.6 9.2 8.7" fill="rgba(255,255,255,0.28)" /></svg>
            </span>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="8" :md="5">
        <el-card shadow="never" class="kpi-card">
          <div class="kpi-inner">
            <div>
              <div class="kpi-label">待审核动态</div>
              <div class="kpi-val amber">{{ overview.pendingPosts }}</div>
            </div>
            <span class="tray-ic ico-amber" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="rgba(255,255,255,0.2)" /><polyline points="12 7 12 12 15.5 14" /></svg>
            </span>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="8" :md="5">
        <el-card shadow="never" class="kpi-card">
          <div class="kpi-inner">
            <div>
              <div class="kpi-label">评论总数</div>
              <div class="kpi-val green">{{ overview.totalComments }}</div>
            </div>
            <span class="tray-ic ico-green" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4H5a2 2 0 0 0-2 2v8l3-2h7a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" fill="rgba(255,255,255,0.28)" /><path d="M17 8h2a2 2 0 0 1 2 2v6l-3-2h-5a2 2 0 0 1-2-2v-1" /></svg>
            </span>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="12" :sm="8" :md="4">
        <el-card shadow="never" class="kpi-card">
          <div class="kpi-inner">
            <div>
              <div class="kpi-label">阵营投票</div>
              <div class="kpi-val indigo">{{ overview.totalVotes }}</div>
            </div>
            <span class="tray-ic ico-teal" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="4" height="9" rx="1.2" fill="rgba(255,255,255,0.28)" /><rect x="10" y="5" width="4" height="15" rx="1.2" fill="rgba(255,255,255,0.28)" /><rect x="16" y="8" width="4" height="12" rx="1.2" fill="rgba(255,255,255,0.28)" /></svg>
            </span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 功能开关与每日官方战报触发面板 -->
    <el-card shadow="never" class="panel-card">
      <div slot="header" class="panel-head">
        <div class="panel-title-wrap">
          <span class="tray-ic ico-indigo" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" fill="rgba(255,255,255,0.35)" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
          </span>
          <div>
            <div class="panel-title">观赛圈功能开关与官方战报调度</div>
            <div class="panel-sub">实时控制前台社区功能模块；官方战报仅基于真实赛事推荐与完场命中记录生成</div>
          </div>
        </div>
        <el-button icon="el-icon-refresh" size="small" :loading="refreshing" @click="refreshAll">刷新全部</el-button>
      </div>

      <el-row :gutter="12">
        <el-col v-for="item in switchSpecs" :key="item.key" :xs="24" :sm="12" :md="8" class="switch-col">
          <div class="switch-box">
            <div>
              <div class="switch-title">{{ item.label }}</div>
              <div class="switch-hint">{{ item.hint }}</div>
            </div>
            <el-switch v-model="configForm[item.key]" active-color="#635BFF" inactive-color="#CBD5E1" />
          </div>
        </el-col>
      </el-row>

      <div class="config-footer">
        <el-button v-hasPermi="['tianwen:community:edit']" type="primary" size="small" :loading="savingConfig" @click="handleSaveConfig">保存配置</el-button>
        <div class="official-trigger">
          <el-select v-model="reportType" size="small" style="width: 210px;">
            <el-option label="全部（赛前预告 + 完场复盘）" value="both" />
            <el-option label="仅生成赛前焦点预告" value="preview" />
            <el-option label="仅生成完场真实复盘" value="recap" />
          </el-select>
          <el-button v-hasPermi="['tianwen:community:edit']" type="warning" plain size="small" :loading="generating" @click="handleGenerateOfficial">立即生成今日官方战报</el-button>
        </div>
      </div>
    </el-card>

    <!-- 动态审核与评论审核双标签工作区 -->
    <el-card shadow="never" class="panel-card">
      <el-tabs v-model="activeTab" @tab-click="handleTabChange">
        <el-tab-pane label="观赛圈动态审核" name="posts">
          <el-form :inline="true" :model="postQuery" size="small" class="query-form">
            <el-form-item label="关键词">
              <el-input v-model="postQuery.q" placeholder="作者 / 正文 / 赛事ID" clearable @keyup.enter.native="searchPosts" />
            </el-form-item>
            <el-form-item label="状态">
              <el-select v-model="postQuery.status" clearable placeholder="全部状态" style="width: 120px;">
                <el-option label="已通过" value="APPROVED" />
                <el-option label="待审核" value="PENDING" />
                <el-option label="已隐藏" value="HIDDEN" />
                <el-option label="已删除" value="DELETED" />
              </el-select>
            </el-form-item>
            <el-form-item label="来源">
              <el-select v-model="postQuery.authorType" style="width: 130px;">
                <el-option label="全部来源" value="all" />
                <el-option label="仅真实用户" value="real" />
                <el-option label="仅官方战报" value="official" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="el-icon-search" @click="searchPosts">搜索</el-button>
              <el-button @click="resetPosts">重置</el-button>
            </el-form-item>
          </el-form>

          <el-table v-loading="postsLoading" :data="postList" border stripe>
            <el-table-column label="ID / 类型" width="130">
              <template slot-scope="s">
                <b>#{{ s.row.id }}</b>
                <div class="muted">{{ postTypeLabel(s.row.postType || s.row.post_type) }}</div>
              </template>
            </el-table-column>
            <el-table-column label="作者与身份" min-width="200">
              <template slot-scope="s">
                <div><b>{{ s.row.authorName || s.row.author_name || '匿名球友' }}</b></div>
                <div class="tag-group">
                  <el-tag v-if="isOfficialPost(s.row)" type="danger" size="mini">官方战报 · AI观察员</el-tag>
                  <el-tag v-else-if="(s.row.authorBadge || s.row.author_badge) === 'VERIFIED_USER'" type="primary" size="mini">认证球友</el-tag>
                  <el-tag v-if="isRealUserFlag(s.row)" type="success" size="mini">真实用户</el-tag>
                  <el-tag v-if="isPinnedPost(s.row)" type="warning" size="mini">已置顶</el-tag>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="动态内容与关联赛事" min-width="300">
              <template slot-scope="s">
                <div class="content-cell">{{ s.row.content }}</div>
                <div v-if="matchCardOf(s.row) || s.row.matchId || s.row.match_id" class="match-box">
                  <template v-if="matchCardOf(s.row)">
                    <b>{{ matchCardOf(s.row).leagueName }}</b> · {{ matchCardOf(s.row).homeTeam }} vs {{ matchCardOf(s.row).guestTeam }}
                    <span v-if="matchCardOf(s.row).actualScore">({{ matchCardOf(s.row).actualScore }})</span>
                  </template>
                  <template v-else>
                    关联赛事 ID：{{ s.row.matchId || s.row.match_id }}
                  </template>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="互动 / 状态" width="145">
              <template slot-scope="s">
                <el-tag :type="statusTagType(s.row.status)" size="mini">{{ statusLabel(s.row.status) }}</el-tag>
                <div class="muted">{{ Number(s.row.likeCount || s.row.like_count || 0) }} 赞 · {{ Number(s.row.commentCount || s.row.comment_count || 0) }} 评</div>
              </template>
            </el-table-column>
            <el-table-column label="发布时间" width="165">
              <template slot-scope="s">
                <span style="font-size: 12px; color: #475569;">{{ s.row.createdAt || s.row.created_at || '-' }}</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="250" fixed="right">
              <template slot-scope="s">
                <el-button v-if="upperStatus(s.row.status) !== 'APPROVED'" v-hasPermi="['tianwen:community:edit']" type="text" size="small" @click="handleModeratePost(s.row, 'APPROVE')">审核通过</el-button>
                <el-button v-if="upperStatus(s.row.status) !== 'HIDDEN'" v-hasPermi="['tianwen:community:edit']" type="text" size="small" @click="handleModeratePost(s.row, 'HIDE')">隐藏</el-button>
                <el-button v-hasPermi="['tianwen:community:edit']" type="text" size="small" @click="handleModeratePost(s.row, isPinnedPost(s.row) ? 'UNPIN' : 'PIN')">{{ isPinnedPost(s.row) ? '取消置顶' : '置顶' }}</el-button>
                <el-button v-hasPermi="['tianwen:community:edit']" type="text" size="small" @click="openBadgeDialog(s.row)">打标</el-button>
                <el-button v-if="upperStatus(s.row.status) !== 'DELETED'" v-hasPermi="['tianwen:community:edit']" type="text" size="small" class="danger" @click="handleModeratePost(s.row, 'DELETE')">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <pagination v-show="postTotal > 0" :total="postTotal" :page.sync="postQuery.page" :limit.sync="postQuery.pageSize" @pagination="loadPosts" />
        </el-tab-pane>

        <el-tab-pane label="评论与赛事讨论审核" name="comments">
          <el-form :inline="true" :model="commentQuery" size="small" class="query-form">
            <el-form-item label="关键词">
              <el-input v-model="commentQuery.q" placeholder="评论正文 / 昵称 / 赛事ID" clearable @keyup.enter.native="searchComments" />
            </el-form-item>
            <el-form-item label="状态">
              <el-select v-model="commentQuery.status" clearable placeholder="全部状态" style="width: 120px;">
                <el-option label="已通过" value="APPROVED" />
                <el-option label="已隐藏" value="HIDDEN" />
                <el-option label="已删除" value="DELETED" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" icon="el-icon-search" @click="searchComments">搜索</el-button>
              <el-button @click="resetComments">重置</el-button>
            </el-form-item>
          </el-form>

          <el-table v-loading="commentsLoading" :data="commentList" border stripe>
            <el-table-column label="ID / 场景" width="150">
              <template slot-scope="s">
                <b>#{{ s.row.id }}</b>
                <div class="muted">{{ commentTargetLabel(s.row) }}</div>
              </template>
            </el-table-column>
            <el-table-column label="评论者" width="160">
              <template slot-scope="s">
                <div><b>{{ s.row.authorName || s.row.author_name || '匿名球友' }}</b></div>
                <el-tag :type="isRealUserFlag(s.row, true) ? 'success' : 'danger'" size="mini">{{ isRealUserFlag(s.row, true) ? '真实用户' : '官方号' }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="评论内容" min-width="300">
              <template slot-scope="s">
                <div v-if="s.row.replyToName || s.row.reply_to_name" class="muted">回复 @{{ s.row.replyToName || s.row.reply_to_name }}</div>
                <div class="content-cell">{{ s.row.content }}</div>
              </template>
            </el-table-column>
            <el-table-column label="状态 / 时间" width="165">
              <template slot-scope="s">
                <el-tag :type="statusTagType(s.row.status)" size="mini">{{ statusLabel(s.row.status) }}</el-tag>
                <div class="muted">{{ Number(s.row.likeCount || s.row.like_count || 0) }} 赞</div>
                <div class="muted">{{ s.row.createdAt || s.row.created_at || '-' }}</div>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="180" fixed="right">
              <template slot-scope="s">
                <el-button v-if="upperStatus(s.row.status) !== 'APPROVED'" v-hasPermi="['tianwen:community:edit']" type="text" size="small" @click="handleModerateComment(s.row, 'APPROVE')">通过</el-button>
                <el-button v-if="upperStatus(s.row.status) !== 'HIDDEN'" v-hasPermi="['tianwen:community:edit']" type="text" size="small" @click="handleModerateComment(s.row, 'HIDE')">隐藏</el-button>
                <el-button v-if="upperStatus(s.row.status) !== 'DELETED'" v-hasPermi="['tianwen:community:edit']" type="text" size="small" class="danger" @click="handleModerateComment(s.row, 'DELETE')">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

          <pagination v-show="commentTotal > 0" :total="commentTotal" :page.sync="commentQuery.page" :limit.sync="commentQuery.pageSize" @pagination="loadComments" />
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 作者身份与真实用户打标弹窗 -->
    <el-dialog title="作者身份与真实用户打标" :visible.sync="badgeDialog" width="460px" append-to-body>
      <el-form :model="badgeForm" label-width="100px" size="small">
        <el-form-item label="作者昵称">
          <span>{{ badgeForm.authorName || '-' }}</span>
        </el-form-item>
        <el-form-item label="身份徽章">
          <el-select v-model="badgeForm.authorBadge" style="width: 100%;">
            <el-option label="USER · 普通球友（真实用户）" value="USER" />
            <el-option label="VERIFIED_USER · 认证球友" value="VERIFIED_USER" />
            <el-option label="OFFICIAL_AI · 官方战报 / AI观察员" value="OFFICIAL_AI" />
          </el-select>
        </el-form-item>
        <el-form-item label="真实用户">
          <el-switch v-model="badgeForm.isRealUser" active-color="#635BFF" inactive-color="#CBD5E1" />
        </el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="badgeDialog = false">取消</el-button>
        <el-button type="primary" :loading="badgeSaving" @click="saveBadge">保存打标</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  getCommunityOverview,
  listCommunityPosts,
  moderateCommunityPost,
  updateCommunityPostBadge,
  listCommunityComments,
  moderateCommunityComment,
  getCommunityConfig,
  saveCommunityConfig,
  generateOfficialReports
} from '@/api/tianwen/community'

/**
 * 将后端响应对象中的 data 包装层展开为扁平对象，兼容直接返回或嵌套 data 的结构。
 * @param {Object} res 接口响应对象
 * @returns {Object} 展开后的字段集合
 */
function unwrapRes(res) {
  if (!res || typeof res !== 'object') return {}
  if (res.data && typeof res.data === 'object' && !Array.isArray(res.data)) {
    return { ...res, ...res.data }
  }
  return res
}

/**
 * 将布尔值或字符串配置项归一化为布尔值。
 * @param {boolean|string|number|undefined} val 原始值
 * @param {boolean} fallback 默认兜底值
 * @returns {boolean} 归一化后的布尔值
 */
function toBoolFlag(val, fallback) {
  if (val === undefined || val === null || val === '') return fallback
  if (typeof val === 'boolean') return val
  const s = String(val).trim().toLowerCase()
  if (s === 'true' || s === '1' || s === 'yes' || s === 'on') return true
  if (s === 'false' || s === '0' || s === 'no' || s === 'off') return false
  return fallback
}

export default {
  name: 'TianwenCommunity',
  data() {
    return {
      refreshing: false,
      savingConfig: false,
      generating: false,
      activeTab: 'posts',
      reportType: 'both',
      overview: {
        totalPosts: 0,
        officialPosts: 0,
        pendingPosts: 0,
        totalComments: 0,
        totalVotes: 0
      },
      configForm: {
        communityEnabled: true,
        postingEnabled: true,
        commentEnabled: true,
        pollEnabled: true,
        autoReportEnabled: true,
        requireAudit: false,
        tgNotifyEnabled: true
      },
      switchSpecs: [
        { key: 'communityEnabled', label: '观赛圈总开关', hint: '控制前台观赛圈页面与入口展示' },
        { key: 'postingEnabled', label: '用户发帖开关', hint: '允许已登录球友发布观赛动态' },
        { key: 'commentEnabled', label: '评论讨论开关', hint: '允许动态评论及赛事详情讨论区' },
        { key: 'pollEnabled', label: '阵营投票开关', hint: '允许赛事详情主胜/平/客胜投票' },
        { key: 'autoReportEnabled', label: '自动战报开关', hint: '每日 10:15/18:15 预告与 11:30 复盘' },
        { key: 'requireAudit', label: '先审后发（需审核）', hint: '开启后新发动态进入待审核队列' },
        { key: 'tgNotifyEnabled', label: 'Telegram 推送开关', hint: '区分推送真实用户互动与官方战报' }
      ],
      postsLoading: false,
      postList: [],
      postTotal: 0,
      postQuery: { q: '', status: '', authorType: 'all', page: 1, pageSize: 20 },
      commentsLoading: false,
      commentList: [],
      commentTotal: 0,
      commentQuery: { q: '', status: '', page: 1, pageSize: 20 },
      badgeDialog: false,
      badgeSaving: false,
      badgeForm: { id: null, authorName: '', authorBadge: 'USER', isRealUser: true }
    }
  },
  created() {
    this.refreshAll()
  },
  methods: {
    /**
     * 刷新总览指标、开关配置以及当前动态与评论列表。
     * @returns {Promise<void>} 异步任务
     */
    async refreshAll() {
      this.refreshing = true
      try {
        await Promise.all([this.loadOverviewAndConfig(), this.loadPosts(), this.loadComments()])
      } finally {
        this.refreshing = false
      }
    },

    /**
     * 拉取观赛圈统计概览与 7 项开关配置。
     * @returns {Promise<void>} 异步任务
     */
    async loadOverviewAndConfig() {
      const [ovRaw, cfgRaw] = await Promise.all([
        getCommunityOverview(),
        getCommunityConfig().catch(() => null)
      ])
      const ov = unwrapRes(ovRaw)
      this.overview = {
        totalPosts: Number(ov.totalPosts ?? ov.postCount ?? ov.postsTotal ?? 0),
        officialPosts: Number(ov.officialPosts ?? ov.officialCount ?? ov.officialReportCount ?? 0),
        pendingPosts: Number(ov.pendingPosts ?? ov.pendingCount ?? 0),
        totalComments: Number(ov.totalComments ?? ov.commentCount ?? ov.commentsTotal ?? 0),
        totalVotes: Number(ov.totalVotes ?? ov.pollVotes ?? ov.voteCount ?? ov.votesTotal ?? 0)
      }
      const cfgSource = unwrapRes(cfgRaw || ov.config || ov)
      const rawCfg = cfgSource.config || cfgSource
      this.configForm = {
        communityEnabled: toBoolFlag(rawCfg.communityEnabled, true),
        postingEnabled: toBoolFlag(rawCfg.postingEnabled, true),
        commentEnabled: toBoolFlag(rawCfg.commentEnabled, true),
        pollEnabled: toBoolFlag(rawCfg.pollEnabled, true),
        autoReportEnabled: toBoolFlag(rawCfg.autoReportEnabled, true),
        requireAudit: toBoolFlag(rawCfg.requireAudit, false),
        tgNotifyEnabled: toBoolFlag(rawCfg.tgNotifyEnabled, true)
      }
    },

    /**
     * 分页拉取观赛圈动态列表。
     * @returns {Promise<void>} 异步任务
     */
    async loadPosts() {
      this.postsLoading = true
      try {
        const res = unwrapRes(await listCommunityPosts(this.postQuery))
        this.postList = Array.isArray(res.items) ? res.items : (Array.isArray(res.rows) ? res.rows : [])
        this.postTotal = Number(res.total ?? (res.pagination && res.pagination.total) ?? this.postList.length)
      } finally {
        this.postsLoading = false
      }
    },

    /**
     * 分页拉取观赛圈与赛事讨论区评论列表。
     * @returns {Promise<void>} 异步任务
     */
    async loadComments() {
      this.commentsLoading = true
      try {
        const res = unwrapRes(await listCommunityComments(this.commentQuery))
        this.commentList = Array.isArray(res.items) ? res.items : (Array.isArray(res.rows) ? res.rows : [])
        this.commentTotal = Number(res.total ?? (res.pagination && res.pagination.total) ?? this.commentList.length)
      } finally {
        this.commentsLoading = false
      }
    },

    /**
     * 保存观赛圈功能开关配置。
     * @returns {Promise<void>} 异步任务
     */
    async handleSaveConfig() {
      this.savingConfig = true
      try {
        await saveCommunityConfig({ ...this.configForm })
        this.$modal.msgSuccess('观赛圈配置已保存')
        await this.loadOverviewAndConfig()
      } finally {
        this.savingConfig = false
      }
    },

    /**
     * 手动触发生成今日官方战报（赛前预告 / 完场复盘 / 全部）。
     * @returns {Promise<void>} 异步任务
     */
    async handleGenerateOfficial() {
      this.generating = true
      try {
        const res = unwrapRes(await generateOfficialReports({ type: this.reportType }))
        const created = Number(res.createdCount ?? 0)
        const skipped = Number(res.skippedCount ?? 0)
        this.$modal.msgSuccess(`官方战报已生成：新增 ${created} 条，跳过已存在 ${skipped} 条`)
        await Promise.all([this.loadOverviewAndConfig(), this.loadPosts()])
      } finally {
        this.generating = false
      }
    },

    /**
     * 执行观赛圈动态审核或置顶操作（APPROVE / HIDE / DELETE / PIN / UNPIN）。
     * @param {Object} row 动态行对象
     * @param {'APPROVE'|'HIDE'|'DELETE'|'PIN'|'UNPIN'} action 目标操作编码
     * @returns {Promise<void>} 异步任务
     */
    async handleModeratePost(row, action) {
      if (action === 'DELETE') {
        try {
          await this.$modal.confirm(`确认删除动态 #${row.id}？`)
        } catch (e) {
          return
        }
      }
      await moderateCommunityPost(row.id, { action })
      const msgMap = { APPROVE: '已审核通过', HIDE: '已隐藏', DELETE: '已删除', PIN: '已置顶', UNPIN: '已取消置顶' }
      this.$modal.msgSuccess(msgMap[action] || '操作成功')
      await Promise.all([this.loadOverviewAndConfig(), this.loadPosts()])
    },

    /**
     * 打开动态作者身份打标弹窗。
     * @param {Object} row 动态行对象
     */
    openBadgeDialog(row) {
      const badge = String(row.authorBadge || row.author_badge || 'USER')
      this.badgeForm = {
        id: row.id,
        authorName: row.authorName || row.author_name || '匿名球友',
        authorBadge: badge,
        isRealUser: this.isRealUserFlag(row)
      }
      this.badgeDialog = true
    },

    /**
     * 提交动态作者身份徽章与真实用户标记。
     * @returns {Promise<void>} 异步任务
     */
    async saveBadge() {
      this.badgeSaving = true
      try {
        await updateCommunityPostBadge(this.badgeForm.id, {
          authorBadge: this.badgeForm.authorBadge,
          isRealUser: Boolean(this.badgeForm.isRealUser)
        })
        this.$modal.msgSuccess('身份打标已更新')
        this.badgeDialog = false
        await this.loadPosts()
      } finally {
        this.badgeSaving = false
      }
    },

    /**
     * 执行评论审核操作（APPROVE / HIDE / DELETE）。
     * @param {Object} row 评论行对象
     * @param {'APPROVE'|'HIDE'|'DELETE'} action 目标操作编码
     * @returns {Promise<void>} 异步任务
     */
    async handleModerateComment(row, action) {
      if (action === 'DELETE') {
        try {
          await this.$modal.confirm(`确认删除评论 #${row.id}？`)
        } catch (e) {
          return
        }
      }
      await moderateCommunityComment(row.id, { action })
      const msgMap = { APPROVE: '评论已通过', HIDE: '评论已隐藏', DELETE: '评论已删除' }
      this.$modal.msgSuccess(msgMap[action] || '操作成功')
      await Promise.all([this.loadOverviewAndConfig(), this.loadComments()])
    },

    /** 重置动态列表页码并执行筛选查询。 */
    searchPosts() {
      this.postQuery.page = 1
      this.loadPosts()
    },

    /** 重置动态筛选条件并刷新列表。 */
    resetPosts() {
      this.postQuery = { q: '', status: '', authorType: 'all', page: 1, pageSize: 20 }
      this.loadPosts()
    },

    /** 重置评论列表页码并执行筛选查询。 */
    searchComments() {
      this.commentQuery.page = 1
      this.loadComments()
    },

    /** 重置评论筛选条件并刷新列表。 */
    resetComments() {
      this.commentQuery = { q: '', status: '', page: 1, pageSize: 20 }
      this.loadComments()
    },

    /** 切换动态与评论标签页时按需刷新当前列表。 */
    handleTabChange() {
      if (this.activeTab === 'posts') {
        this.loadPosts()
      } else {
        this.loadComments()
      }
    },

    /** 判断动态是否属于官方 AI 战报。 */
    isOfficialPost(row) {
      const badge = String(row.authorBadge || row.author_badge || '')
      return Boolean(row.isOfficial ?? row.is_official ?? (badge === 'OFFICIAL_AI'))
    },

    /** 判断动态或评论是否属于真实用户。 */
    isRealUserFlag(row, defaultVal) {
      if (row.isRealUser !== undefined) return Boolean(row.isRealUser)
      if (row.is_real_user !== undefined) return Boolean(row.is_real_user)
      if (defaultVal !== undefined) return defaultVal
      return !this.isOfficialPost(row)
    },

    /** 判断动态是否处于置顶状态。 */
    isPinnedPost(row) {
      return Boolean(row.isPinned ?? row.is_pinned)
    },

    /** 读取动态关联的赛事快照卡片对象。 */
    matchCardOf(row) {
      return row.matchCard || row.match_card || null
    },

    /** 统一格式化状态字符串为大写。 */
    upperStatus(status) {
      return String(status || 'APPROVED').toUpperCase()
    },

    /** 返回动态类型的中文标签。 */
    postTypeLabel(postType) {
      const t = String(postType || 'USER_POST').toUpperCase()
      if (t === 'MATCH_PREVIEW') return '赛前焦点预告'
      if (t === 'MATCH_RECAP') return '完场真实复盘'
      return '球友动态'
    },

    /** 返回评论关联目标的中文描述。 */
    commentTargetLabel(row) {
      const targetType = String(row.targetType || row.target_type || 'POST').toUpperCase()
      if (targetType === 'MATCH') return `赛事 ${row.matchId || row.match_id || '-'}`
      return `动态 #${row.postId || row.post_id || '-'}`
    },

    /** 将审核状态映射为中文文本。 */
    statusLabel(status) {
      const s = this.upperStatus(status)
      if (s === 'PENDING') return '待审核'
      if (s === 'HIDDEN') return '已隐藏'
      if (s === 'DELETED') return '已删除'
      return '已通过'
    },

    /** 将审核状态映射为 Element UI 标签样式类型。 */
    statusTagType(status) {
      const s = this.upperStatus(status)
      if (s === 'PENDING') return 'warning'
      if (s === 'HIDDEN') return 'info'
      if (s === 'DELETED') return 'danger'
      return 'success'
    }
  }
}
</script>

<style scoped>
.community-page { background: #FAF8FF; min-height: 100%; }
.stats-row { margin-bottom: 14px; }
.kpi-card { border-radius: 14px; border: 1px solid #E2E7FF; }
.kpi-inner { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.kpi-label { font-size: 12.5px; color: #64748B; font-weight: 600; }
.kpi-val { font-size: 24px; font-weight: 800; color: #131B2E; margin-top: 4px; }
.kpi-val.purple { color: #7928CA; }
.kpi-val.amber { color: #D97706; }
.kpi-val.green { color: #059669; }
.kpi-val.indigo { color: #635BFF; }
.tray-ic {
  width: 32px;
  height: 32px;
  border-radius: 9px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.58), 0 6px 12px -5px rgba(19, 27, 46, 0.32);
}
.tray-ic svg { width: 16px; height: 16px; display: block; }
.ico-indigo { background: linear-gradient(145deg, #7C74FF 0%, #5347EE 100%); }
.ico-purple { background: linear-gradient(145deg, #A855F7 0%, #7928CA 100%); }
.ico-amber { background: linear-gradient(145deg, #FBBF24 0%, #D97706 100%); }
.ico-green { background: linear-gradient(145deg, #34D399 0%, #059669 100%); }
.ico-teal { background: linear-gradient(145deg, #38BDF8 0%, #0284C7 100%); }
.panel-card { border-radius: 16px; border: 1px solid #E2E7FF; margin-bottom: 14px; }
.panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.panel-title-wrap { display: flex; align-items: center; gap: 10px; }
.panel-title { font-size: 15px; font-weight: 700; color: #131B2E; }
.panel-sub { font-size: 12px; color: #64748B; margin-top: 2px; }
.switch-col { margin-bottom: 10px; }
.switch-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 12px;
  background: #F7F8FD;
  border: 1px solid #E2E7FF;
}
.switch-title { font-size: 13px; font-weight: 700; color: #131B2E; }
.switch-hint { font-size: 11.5px; color: #64748B; margin-top: 2px; }
.config-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 8px;
  padding-top: 12px;
  border-top: 1px solid #EEF0FF;
}
.official-trigger { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.tag-group { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 5px; }
.content-cell { white-space: normal; word-break: break-word; line-height: 1.5; color: #131B2E; }
.match-box {
  margin-top: 6px;
  padding: 5px 8px;
  border-radius: 8px;
  background: #FAF8FF;
  border: 1px solid #E2E7FF;
  font-size: 12px;
  color: #475569;
}
.muted { margin-top: 3px; color: #909399; font-size: 12px; }
.danger { color: #F56C6C; }
</style>
