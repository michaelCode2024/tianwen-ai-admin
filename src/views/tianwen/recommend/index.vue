<template>
  <div class="app-container">
    <el-form :inline="true" :model="q" size="small" class="query-form">
      <el-form-item label="关键词"><el-input v-model="q.q" placeholder="联赛/球队/方向/ID" clearable /></el-form-item>
      <el-form-item label="比赛ID"><el-input v-model="q.match_id" clearable /></el-form-item>
      <el-form-item label="模型">
        <el-select v-model="q.model" clearable><el-option label="捷报" value="jiebao"/><el-option label="纳米" value="nami"/></el-select>
      </el-form-item>
      <el-form-item label="玩法">
        <el-select v-model="q.market" clearable><el-option label="欧赔" value="欧赔"/><el-option label="亚盘" value="亚盘"/><el-option label="大小球" value="大小球"/></el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-select v-model="q.status" clearable><el-option label="待结算" value="pending"/><el-option label="命中" value="hit"/><el-option label="未中" value="lost"/><el-option label="走水" value="push"/><el-option label="已结束" value="finished"/><el-option label="作废" value="obsolete"/></el-select>
      </el-form-item>
      <el-form-item label="推荐度"><el-input-number v-model="q.min_rate" :min="0" :max="100" :controls="false" style="width:90px"/> - <el-input-number v-model="q.max_rate" :min="0" :max="100" :controls="false" style="width:90px"/></el-form-item>
      <el-form-item><el-button type="primary" icon="el-icon-search" @click="search">搜索</el-button><el-button @click="resetQuery">重置</el-button></el-form-item>
    </el-form>

    <el-row :gutter="12" class="stats-row">
      <el-col :span="5"><el-card shadow="never">推荐总数 <b>{{ total }}</b></el-card></el-col>
      <el-col :span="5"><el-card shadow="never">待结算 <b>{{ counts.pending||0 }}</b></el-card></el-col>
      <el-col :span="5"><el-card shadow="never">命中 <b>{{ counts.hit||0 }}</b></el-card></el-col>
      <el-col :span="5"><el-card shadow="never">已结束 <b>{{ counts.finished||0 }}</b></el-card></el-col>
      <el-col :span="4"><el-card shadow="never">命中率 <b>{{ hitRate }}%</b></el-card></el-col>
    </el-row>

    <el-table v-loading="loading" :data="list" border stripe>
      <el-table-column label="ID" min-width="90"><template slot-scope="s"><b>{{ recId(s.row) }}</b><div class="muted">match {{ s.row.match_id||'-' }}</div></template></el-table-column>
      <el-table-column label="赛事" min-width="160"><template slot-scope="s">{{ s.row.league_name||'-' }}<div class="muted">{{ s.row.match_time||'-' }}</div></template></el-table-column>
      <el-table-column label="对阵" min-width="220"><template slot-scope="s"><b>{{ s.row.home_team||'-' }} vs {{ s.row.guest_team||'-' }}</b><div class="muted">{{ s.row.stage||'-' }} · {{ roleName(s.row.recommend_role) }}</div></template></el-table-column>
      <el-table-column label="推荐" min-width="180"><template slot-scope="s">{{ s.row.market||'-' }} · {{ s.row.direction||'-' }}<div class="muted">盘口 {{ displayHandicap(s.row) }} / 赔率 {{ valueOrDash(s.row.odds) }}</div></template></el-table-column>
      <el-table-column label="结果" width="110"><template slot-scope="s"><el-tag :type="tagType(s.row)">{{ (s.row.result&&s.row.result.label)||'待结算' }}</el-tag></template></el-table-column>
      <el-table-column label="推荐度" width="105"><template slot-scope="s"><b>{{ s.row.rate||'-' }}分</b></template></el-table-column>
      <el-table-column label="AI解读" width="105">
        <template slot-scope="s">
          <el-tag v-if="s.row.aiAnalysis && s.row.aiAnalysis.manualLocked" type="warning" size="mini">人工精修</el-tag>
          <el-tag v-else-if="s.row.aiAnalysis" type="success" size="mini">已生成</el-tag>
          <span v-else class="muted">待生成</span>
        </template>
      </el-table-column>
      <el-table-column label="覆盖" width="100"><template slot-scope="s"><el-tag v-if="s.row.overrideApplied" size="mini">已修改</el-tag><span v-else class="muted">原始</span></template></el-table-column>
      <el-table-column label="开赛 / 更新时间" width="170">
        <template slot-scope="s">
          <div style="font-size:12px;color:#334155;">开赛：{{ s.row.match_time || '-' }}</div>
          <div class="muted">更新：{{ s.row.updated_at || s.row.updatedAt || s.row.created_at || '-' }}</div>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="205" fixed="right"><template slot-scope="s"><el-button v-hasPermi="['tianwen:recommend:edit']" type="text" @click="editAi(s.row)">AI解读</el-button><el-button v-hasPermi="['tianwen:recommend:edit']" type="text" @click="edit(s.row)">修改</el-button><el-button v-hasPermi="['tianwen:recommend:reset']" type="text" class="danger" @click="restore(s.row)">恢复</el-button></template></el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="q.page" :limit.sync="q.page_size" @pagination="getList" />

    <el-dialog title="修改推荐" :visible.sync="dialog" width="760px" append-to-body>
      <el-form :model="form" label-width="95px">
        <el-row :gutter="14">
          <el-col :span="8"><el-form-item label="联赛"><el-input v-model="form.league_name"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="主队"><el-input v-model="form.home_team"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="客队"><el-input v-model="form.guest_team"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="玩法"><el-input v-model="form.market"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="方向"><el-input v-model="form.direction"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="阶段"><el-input v-model="form.stage"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="盘口"><el-input v-model="form.handicap"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="显示盘口"><el-input v-model="form.display_handicap"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="赔率"><el-input v-model="form.odds"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="推荐度"><el-input v-model="form.rate"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="综合分"><el-input v-model="form.final_score"/></el-form-item></el-col>
          <el-col :span="8"><el-form-item label="结果状态"><el-select v-model="form.result_status"><el-option label="待结算" value="0"/><el-option label="命中" value="1"/><el-option label="未中" value="2"/><el-option label="走水" value="3"/><el-option label="半赢" value="4"/><el-option label="半输" value="5"/><el-option label="作废" value="9"/></el-select></el-form-item></el-col>
          <el-col :span="24"><el-form-item label="参考比分"><el-input v-model="form['script.score_range']" placeholder="2-1/1-0/2-0"/></el-form-item></el-col>
        </el-row>
      </el-form>
      <div slot="footer"><el-button @click="dialog=false">取消</el-button><el-button type="primary" @click="save">保存</el-button></div>
    </el-dialog>

    <el-dialog title="编辑 AI 深度解读（保存后将锁定，批量任务不覆盖）" :visible.sync="aiDialog" width="760px" append-to-body>
      <el-form :model="aiForm" label-width="110px" size="small">
        <el-form-item label="锁前看点（中文）"><el-input v-model="aiForm.teaserZh" type="textarea" :rows="2" placeholder="严禁包含推荐方向与具体比分"/></el-form-item>
        <el-form-item label="锁前看点（英文）"><el-input v-model="aiForm.teaserEn" type="textarea" :rows="2"/></el-form-item>
        <el-form-item label="核心结论（中文）"><el-input v-model="aiForm.headlineZh"/></el-form-item>
        <el-form-item label="核心逻辑（中文）"><el-input v-model="aiForm.summaryZh" type="textarea" :rows="3"/></el-form-item>
        <el-form-item label="风险边界（中文）"><el-input v-model="aiForm.riskNoteZh" type="textarea" :rows="2"/></el-form-item>
        <el-form-item label="赛后复盘（中文）"><el-input v-model="aiForm.postMatchReviewZh" type="textarea" :rows="2"/></el-form-item>
      </el-form>
      <div slot="footer"><el-button @click="aiDialog=false">取消</el-button><el-button type="primary" @click="saveAi">保存 AI 解读</el-button></div>
    </el-dialog>
  </div>
</template>

<script>
import { listTianwenRecommendations, updateTianwenRecommendation, resetTianwenRecommendation, saveTianwenRecommendationAiAnalysis } from '@/api/tianwen/recommend'
export default {
  name:'TianwenRecommend',
  data(){ return { loading:false,list:[],total:0,counts:{},dialog:false,aiDialog:false,currentId:'',q:{q:'',match_id:'',model:'',market:'',status:'',min_rate:90,max_rate:undefined,page:1,page_size:20},form:{},aiForm:{} } },
  computed:{ hitRate(){ const f=Number(this.counts.finished||0); return f?((Number(this.counts.hit||0)/f)*100).toFixed(2):'0.00' } },
  created(){ this.getList() },
  methods:{
    recId(r){ return String(r.id||r.match_id||'') },
    valueOrDash(v){ return v === null || v === undefined || v === '' ? '-' : v },
    displayHandicap(r){ return this.valueOrDash(r.display_handicap !== null && r.display_handicap !== undefined && r.display_handicap !== '' ? r.display_handicap : r.handicap) },
    roleName(v){ return ({primary:'主推',ou_ref:'大小球参考',asia_ref:'亚盘参考',euro_ref:'欧赔参考',ref:'参考'})[v]||v||'-' },
    tagType(r){ const c=r.result&&r.result.className; return c==='win'?'success':c==='lost'?'danger':c==='obsolete'?'info':c==='push'?'warning':'' },
    async getList(){ this.loading=true; try{ const p={...this.q}; if(p.max_rate===undefined) delete p.max_rate; const r=await listTianwenRecommendations(p); this.list=r.items||[]; this.total=(r.pagination&&r.pagination.total)||0; this.counts=r.counts||{} }finally{this.loading=false} },
    search(){this.q.page=1;this.getList()}, resetQuery(){this.q={q:'',match_id:'',model:'',market:'',status:'',min_rate:90,max_rate:undefined,page:1,page_size:20};this.getList()},
    edit(r){ this.currentId=this.recId(r); const s=r.script||{}; this.form={league_name:r.league_name,home_team:r.home_team,guest_team:r.guest_team,market:r.market,direction:r.direction,stage:r.stage,handicap:r.handicap,display_handicap:r.display_handicap,odds:r.odds,rate:r.rate,final_score:r.final_score,result_status:String(r.result_status == null ? 0 : r.result_status),'script.score_range':Array.isArray(s.score_range)?s.score_range.join('/'):(s.score_range||'')};this.dialog=true },
    async save(){ await updateTianwenRecommendation({recommendationId:this.currentId,fields:this.form});this.$modal.msgSuccess('保存成功');this.dialog=false;this.getList() },
    editAi(r){ this.currentId=this.recId(r); const ai=r.aiAnalysis||{}; this.aiForm={teaserZh:ai.teaserZh||'',teaserEn:ai.teaserEn||'',headlineZh:ai.headlineZh||'',summaryZh:ai.summaryZh||'',riskNoteZh:ai.riskNoteZh||'',postMatchReviewZh:ai.postMatchReviewZh||''}; this.aiDialog=true },
    async saveAi(){ await saveTianwenRecommendationAiAnalysis({recommendationId:this.currentId,fields:this.aiForm}); this.$modal.msgSuccess('AI 解读已保存'); this.aiDialog=false; this.getList() },
    restore(r){ this.$modal.confirm('确认恢复上游原始推荐？').then(()=>resetTianwenRecommendation(this.recId(r))).then(()=>{this.$modal.msgSuccess('已恢复');this.getList()}).catch(()=>{}) }
  }
}
</script>
<style scoped>
.stats-row{margin-bottom:14px}.stats-row b{float:right;font-size:20px;color:#13b965}.muted{margin-top:4px;color:#909399;font-size:12px}.danger{color:#f56c6c}.query-form .el-select{width:120px}
</style>
