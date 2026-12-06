import request from '@/utils/request'

/**
 * 查询观赛圈管理后台总览统计数据（动态数、官方战报、待审核、评论数、投票数）。
 * @returns {Promise<Object>} 总览统计与配置响应对象
 */
export function getCommunityOverview() {
  return request({ url: '/tianwen/community/overview', method: 'get' })
}

/**
 * 分页查询观赛圈动态列表，支持状态、作者来源与关键词筛选。
 * @param {Object} params 查询参数（status、authorType、q、page、pageSize）
 * @returns {Promise<Object>} 分页动态列表响应
 */
export function listCommunityPosts(params) {
  return request({ url: '/tianwen/community/posts', method: 'get', params })
}

/**
 * 对指定观赛圈动态执行审核或置顶操作。
 * @param {number|string} postId 动态主键 ID
 * @param {{ action: 'APPROVE'|'HIDE'|'DELETE'|'PIN'|'UNPIN' }} data 审核动作载荷
 * @returns {Promise<Object>} 操作结果响应
 */
export function moderateCommunityPost(postId, data) {
  return request({ url: `/tianwen/community/posts/${postId}/moderate`, method: 'post', data })
}

/**
 * 更新指定动态的作者身份徽章与真实用户标记。
 * @param {number|string} postId 动态主键 ID
 * @param {{ isRealUser?: boolean, authorBadge?: 'USER'|'OFFICIAL_AI'|'VERIFIED_USER' }} data 身份打标载荷
 * @returns {Promise<Object>} 更新结果响应
 */
export function updateCommunityPostBadge(postId, data) {
  return request({ url: `/tianwen/community/posts/${postId}/badge`, method: 'post', data })
}

/**
 * 分页查询观赛圈与赛事讨论区评论列表。
 * @param {Object} params 查询参数（status、q、page、pageSize）
 * @returns {Promise<Object>} 分页评论列表响应
 */
export function listCommunityComments(params) {
  return request({ url: '/tianwen/community/comments', method: 'get', params })
}

/**
 * 对指定评论执行通过、隐藏或删除操作。
 * @param {number|string} commentId 评论主键 ID
 * @param {{ action: 'APPROVE'|'HIDE'|'DELETE' }} data 审核动作载荷
 * @returns {Promise<Object>} 操作结果响应
 */
export function moderateCommunityComment(commentId, data) {
  return request({ url: `/tianwen/community/comments/${commentId}/moderate`, method: 'post', data })
}

/**
 * 获取观赛圈功能开关配置。
 * @returns {Promise<Object>} 开关配置响应
 */
export function getCommunityConfig() {
  return request({ url: '/tianwen/community/config', method: 'get' })
}

/**
 * 保存观赛圈 7 项功能开关配置。
 * @param {Object} data 开关配置对象
 * @returns {Promise<Object>} 保存结果响应
 */
export function saveCommunityConfig(data) {
  return request({ url: '/tianwen/community/config', method: 'post', data })
}

/**
 * 手动触发生成今日观赛圈官方战报动态。
 * @param {{ type: 'preview'|'recap'|'both' }} data 生成类型载荷
 * @returns {Promise<Object>} 包含 createdCount 与 skippedCount 的执行结果
 */
export function generateOfficialReports(data) {
  return request({ url: '/tianwen/community/generate-official', method: 'post', data })
}
