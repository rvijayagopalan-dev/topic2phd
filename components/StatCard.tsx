
export default function StatCard({title,value}:{title:string,value:string}){
 return (
  <div className="stat-card">
   <div className="stat-card-title">{title}</div>
   <div className="stat-card-value">{value}</div>
  </div>
 )
}
