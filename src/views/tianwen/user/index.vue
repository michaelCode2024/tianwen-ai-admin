<template>
  <div class="app-container">
    <el-form :inline="true" :model="query" size="small">
      <el-form-item label="用户">
        <el-input v-model="query.q" placeholder="手机号 / 用户ID" clearable @keyup.enter.native="getList" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="el-icon-search" @click="search">搜索</el-button>
        <el-button icon="el-icon-refresh" @click="reset">重置</el-button>
      </el-form-item>
    </el-form>

    <el-row :gutter="16" class="stats-row">
      <el-col :span="6"><el-card shadow="never"><div class="stat-title">用户总数</div><div class="stat-value">{{ total }}</div></el-card></el-col>
      <el-col :span="6"><el-card shadow="never"><div class="stat-title">本页余额</div><div class="stat-value">{{ pageBalance }}</div></el-card></el-col>
      <el-col :span="6"><el-card shadow="never"><div class="stat-title">本页免费次数</div><div class="stat-value">{{ pageFree }}</div></el-card></el-col>
      <el-col :span="6"><el-card shadow="never"><div class="stat-title">本页解锁数</div><div class="stat-value">{{ pageUnlock }}</div></el-card></el-col>
    </el-row>

    <el-table v-loading="loading" :data="list" border stripe>
      <el-table-column label="ID" prop="id" width="80" />
      <el-table-column label="手机号" prop="phone" min-width="150" />
      <el-table-column label="余额" width="140"><template slot-scope="s">{{ money(s.row.balance) }} USDT</template></el-table-column>
      <el-table-column label="免费次数" prop="free_views_remaining" width="100" />
      <el-table-column label="解锁数" prop="unlock_count" width="90" />
      <el-table-column label="签到" min-width="150">
        <template slot-scope="s">{{ s.row.last_checkin_date || '-' }} / 连续 {{ s.row.checkin_streak || 0 }} 天</template>
      </el-table-column>
      <el-table-column label="注册时间" prop="created_at" min-width="165" />
      <el-table-column label="操作" width="130" fixed="right">
        <template slot-scope="s">
          <el-button v-hasPermi="['tianwen:user:adjust']" type="text" size="small" @click="openAdjust(s.row)">加钱/加次数</el-button>
        </template>
      </el-table-column>
    </el-table>

    <pagination v-show="total>0" :total="total" :page.sync="query.page" :limit.sync="query.page_size" @pagination="getList" />

    <el-dialog title="调整用户资产" :visible.sync="dialog" width="520px" append-to-body>
      <el-alert v-if="current" :title="`用户 ${current.phone}，余额 ${money(current.balance)} USDT，免费次数 ${current.free_views_remaining}`" type="info" :closable="false" />
      <el-form ref="form" :model="form" label-width="110px" style="margin-top:18px">
        <el-form-item label="余额增减"><el-input-number v-model="form.balanceDelta" :precision="2" :step="100" /></el-form-item>
        <el-form-item label="免费次数增减"><el-input-number v-model="form.freeViewsDelta" :step="1" /></el-form-item>
        <el-form-item label="备注"><el-input v-model="form.remark" placeholder="人工充值 / 活动赠送" /></el-form-item>
      </el-form>
      <div slot="footer">
        <el-button @click="dialog=false">取消</el-button>
        <el-button type="primary" @click="saveAdjust">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { listTianwenUsers, adjustTianwenUser } from '@/api/tianwen/user'
export default {
  name: 'TianwenUser',
  data() { return { loading:false, list:[], total:0, query:{q:'',page:1,page_size:20}, dialog:false, current:null, form:{userId:null,balanceDelta:0,freeViewsDelta:0,remark:''} } },
  computed: {
    pageBalance() { return this.money(this.list.reduce((s,x)=>s+Number(x.balance||0),0)) },
    pageFree() { return this.list.reduce((s,x)=>s+Number(x.free_views_remaining||0),0) },
    pageUnlock() { return this.list.reduce((s,x)=>s+Number(x.unlock_count||0),0) }
  },
  created(){ this.getList() },
  methods:{
    money(v){ return Number(v||0).toFixed(2) },
    async getList(){ this.loading=true; try { const r=await listTianwenUsers(this.query); this.list=r.items||[]; this.total=(r.pagination&&r.pagination.total)||0 } finally { this.loading=false } },
    search(){ this.query.page=1; this.getList() },
    reset(){ this.query={q:'',page:1,page_size:20}; this.getList() },
    openAdjust(row){ this.current=row; this.form={userId:row.id,balanceDelta:0,freeViewsDelta:0,remark:''}; this.dialog=true },
    async saveAdjust(){ await adjustTianwenUser(this.form); this.$modal.msgSuccess('调整成功'); this.dialog=false; this.getList() }
  }
}
</script>
<style scoped>
.stats-row{margin-bottom:16px}.stat-title{font-size:13px;color:#909399}.stat-value{margin-top:8px;font-size:26px;font-weight:700;color:#303133}
</style>
