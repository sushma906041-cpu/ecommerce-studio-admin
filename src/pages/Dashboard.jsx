import { useEffect, useState } from 'react';
import { ArrowUpRight, Boxes, CreditCard, FileCode2, Package, RefreshCw, Settings2, ShoppingBag, Star, Store, Tag, TrendingUp, Users, Megaphone, Truck, Sparkles, BarChart3, RotateCcw } from 'lucide-react';
import { orderApi, productApi, categoryApi, reviewApi } from '../api/storeAdminApi';
import { errorMessage } from '../api/client';
import { money, dateTime, unwrapList } from '../utils/format';
import { Button, Empty, ErrorState, Spinner, Status } from '../components/UI';
import { Link } from 'react-router-dom';

const liveFeatures = [
  { title:'Products', description:'Create, edit, price and manage product visibility.', icon:Package, to:'/admin/products' },
  { title:'Categories', description:'Organise the catalogue and manage category details.', icon:Tag, to:'/admin/categories' },
  { title:'Inventory', description:'View stock and record inventory adjustments.', icon:Boxes, to:'/admin/inventory' },
  { title:'Orders', description:'Review orders, update status and collect COD payments.', icon:ShoppingBag, to:'/admin/orders' },
  { title:'Customer reviews', description:'Review feedback and manage moderation status.', icon:Star, to:'/admin/reviews' },
  { title:'Store settings', description:'View and update the current store configuration.', icon:Store, to:'/admin/settings' },
  { title:'API management', description:'Explore the connected Store Admin API endpoints.', icon:FileCode2, to:'/admin/api' },
];
const plannedFeatures = [
  { title:'Customer management', description:'Customer directory, profiles, addresses and order history.', icon:Users, to:'/admin/customers' },
  { title:'Payments & refunds', description:'Transactions, payment gateway details, refunds and settlements.', icon:CreditCard, to:'/admin/payments' },
  { title:'Shipping & returns', description:'Shipment tracking, delivery workflows and return requests.', icon:Truck },
  { title:'Sales analytics', description:'Revenue trends, product performance and custom reports.', icon:BarChart3, to:'/admin/analytics' },
  { title:'Marketing & promotions', description:'Coupons, discounts, abandoned carts and campaign automation.', icon:Megaphone, to:'/admin/marketing' },
  { title:'AI store assistant', description:'AI-assisted product content, support and store insights.', icon:Sparkles },
  { title:'Loyalty & retention', description:'Rewards, referrals and customer retention workflows.', icon:RotateCcw },
  { title:'Automation centre', description:'Configure event-based workflows and notifications.', icon:Settings2 },
];
export default function Dashboard(){
 const [state,setState]=useState({loading:true,error:'',summary:null,products:[],categories:[],reviews:[],orders:[]});
 const load=async()=>{setState(s=>({...s,loading:true,error:''}));try{const results=await Promise.allSettled([orderApi.summary(),productApi.list(),categoryApi.list(),reviewApi.list({page:0,size:5,sort:'createdAt,desc'}),orderApi.list({page:0,size:5,sort:'createdAt,desc'})]);const [summary,products,categories,reviews,orders]=results;const failed=results.find(x=>x.status==='rejected');setState({loading:false,error:failed?errorMessage(failed.reason):'',summary:summary.status==='fulfilled'?summary.value.data:null,products:products.status==='fulfilled'?unwrapList(products.value.data):[],categories:categories.status==='fulfilled'?unwrapList(categories.value.data):[],reviews:reviews.status==='fulfilled'?unwrapList(reviews.value.data):[],orders:orders.status==='fulfilled'?unwrapList(orders.value.data):[]});}catch(e){setState(s=>({...s,loading:false,error:errorMessage(e)}))}};
 useEffect(()=>{load()},[]);const {summary,products,categories,orders}=state;
 return <>
  <div className="page-heading"><div><div className="eyebrow">STORE COMMAND CENTRE</div><h1>Your store, at a glance.</h1><p>Monitor the essentials, manage daily operations and see what is planned next.</p></div><Button variant="secondary" onClick={load}><RefreshCw size={15}/> Refresh data</Button></div>
  {state.error&&<ErrorState message={state.error} onRetry={load}/>}
  {state.loading?<Spinner label="Loading your store overview…"/>:<>
   <div className="kpi-grid"><Kpi icon={ShoppingBag} label="Total orders" value={summary?.totalOrders??'—'} hint={`${summary?.pendingOrders??0} pending orders`} tone="violet"/><Kpi icon={TrendingUp} label="Delivered orders" value={summary?.deliveredOrders??'—'} hint="Live backend order summary" tone="green"/><Kpi icon={Package} label="Products" value={products.length} hint="Records returned by API" tone="orange"/><Kpi icon={Boxes} label="Categories" value={categories.length} hint="Store catalogue groups" tone="violet"/></div>
   <div className="dashboard-grid"><section className="panel chart-panel"><div className="panel-head"><div><h3>Sales & order analytics</h3><p>Advanced trends are planned; daily analytics API is not yet supplied.</p></div><span className="soft-tag">Planned</span></div><div className="chart-placeholder"><div className="chart-empty"><TrendingUp size={24}/><b>Deeper insights are on the roadmap</b><span>The order summary below is live. Daily sales charts will be connected when analytics endpoints are available.</span></div></div></section>
   <section className="panel status-panel"><div className="panel-head"><div><h3>Order status</h3><p>Live summary from your backend</p></div><Link to="/admin/orders">View all</Link></div>{summary?<div className="status-list">{[['Pending',summary.pendingOrders],['Confirmed',summary.confirmedOrders],['Processing',summary.processingOrders],['Shipped',summary.shippedOrders],['Delivered',summary.deliveredOrders],['Cancelled',summary.cancelledOrders]].map(([label,value])=><div className="status-line" key={label}><span>{label}</span><b>{value??0}</b><div className="mini-track"><i style={{width:`${summary.totalOrders?Math.max(2,(value||0)/summary.totalOrders*100):0}%`}}/></div></div>)}</div>:<Empty title="Summary unavailable" description="The order summary endpoint did not return data."/>}</section></div>
   <div className="panel table-panel"><div className="panel-head"><div><h3>Recent orders</h3><p>Latest orders returned by the Store Admin API</p></div><Link to="/admin/orders">All orders <ArrowUpRight size={14}/></Link></div>{orders.length?<div className="table-wrap"><table><thead><tr><th>Order</th><th>Order status</th><th>Payment</th><th>Items</th><th>Total</th><th>Placed</th></tr></thead><tbody>{orders.slice(0,5).map(o=><tr key={o.id}><td><b>{o.orderNumber||`#${o.id}`}</b></td><td><Status value={o.orderStatus}/></td><td><Status value={o.paymentStatus}/></td><td>{o.totalItems??'—'}</td><td className="amount">{money(o.totalAmount)}</td><td>{dateTime(o.createdAt)}</td></tr>)}</tbody></table></div>:<Empty title="No recent orders" description="Orders will appear here when the backend returns them."/>}</div>
   <section className="dashboard-section"><div className="section-intro"><div><h3>Available now</h3><p>These areas are connected to the Store Admin API documented for this project.</p></div><span className="section-count">{liveFeatures.length} active modules</span></div><div className="capability-grid">{liveFeatures.map(({title,description,icon:Icon,to})=><Link className="capability-card linked" to={to} key={title}><div className="capability-icon"><Icon size={17}/></div><div className="capability-copy"><b>{title}</b><p>{description}</p><div className="capability-meta"><span className="capability-state live">API connected</span></div></div><ArrowUpRight className="capability-arrow" size={14}/></Link>)}</div></section>
   <section className="dashboard-section"><div className="section-intro"><div><h3>Coming in future updates</h3><p>Planned capabilities. These are not represented as live backend features yet.</p></div><span className="section-count">{plannedFeatures.length} roadmap items</span></div><div className="capability-grid">{plannedFeatures.map(({title,description,icon:Icon,to})=>{const Card=to?Link:'div';return <Card className="capability-card planned" {...(to ? {to} : {})} key={title}><div className="capability-icon"><Icon size={17}/></div><div className="capability-copy"><b>{title}</b><p>{description}</p><div className="capability-meta"><span className="capability-state roadmap">Coming soon · API pending</span></div></div>{to&&<ArrowUpRight className="capability-arrow" size={14}/>}</Card>})}</div><div className="roadmap-note"><b>Integration note:</b> The future modules are shown as a roadmap only. Customer, payment/refund, shipping/returns, advanced analytics, marketing and AI actions will require their corresponding backend APIs before they can be activated.</div></section>
  </>}
 </>;
}
function Kpi({icon:Icon,label,value,hint,tone}){return <div className="kpi-card"><div className={`kpi-icon ${tone}`}><Icon size={19}/></div><span>{label}</span><strong>{value}</strong><small>{hint}</small></div>}
