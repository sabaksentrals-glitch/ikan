// @ts-nocheck
import {useIkanin,stockOf} from './store.js';
export function registerShopTools(){
  const context=document.modelContext;if(!context?.registerTool)return ()=>{};
  const controller=new AbortController();
  const tools=[{name:'read_fish_stock',title:'Lihat stok ikan',description:'Read current fish stock, grouped by product. Does not create or change sales.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:{readOnlyHint:true},async execute(){const state=useIkanin.getState();if(!state.session)throw new Error('Masuk terlebih dahulu.');await state.refresh();const shop=useIkanin.getState().shop;return shop.products.map(p=>({id:p.id,name:p.name,grams:stockOf(shop,p.id),active:p.active}));}},
    {name:'start_stock_receipt',title:'Buka stok masuk',description:'Open the stock receipt form for the admin to review and complete. Does not save a batch.',inputSchema:{type:'object',properties:{productId:{type:'string'}},additionalProperties:false},annotations:{readOnlyHint:false},execute(input){const state=useIkanin.getState();if(state.session?.role!=='admin')throw new Error('Hanya admin.');if(input?.productId&&!state.shop.products.some(p=>p.id===input.productId&&p.active))throw new Error('Ikan aktif tidak ditemukan.');state.openModal({kind:'batch-form',productId:input?.productId});return {opened:true,saved:false};}}];
  for(const tool of tools)Promise.resolve(context.registerTool(tool,{signal:controller.signal})).catch(()=>{});
  return ()=>controller.abort();
}
