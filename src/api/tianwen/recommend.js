import request from '@/utils/request'

export function listTianwenRecommendations(params) {
  return request({ url: '/tianwen/recommendations', method: 'get', params })
}
export function updateTianwenRecommendation(data) {
  return request({ url: '/tianwen/recommendations/update', method: 'post', data })
}
export function resetTianwenRecommendation(recommendationId) {
  return request({ url: '/tianwen/recommendations/reset', method: 'post', data: { recommendationId } })
}
export function saveTianwenRecommendationAiAnalysis(data) {
  return request({ url: '/tianwen/recommendations/ai-analysis', method: 'post', data })
}
