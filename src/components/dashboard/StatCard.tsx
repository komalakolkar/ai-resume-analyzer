import "./StatCard.css"

interface StatCardProps{
  title : string;
  value  :string | number;
  icon? : React.ElementType;
  color?:"green" | "red" | "orange" | "blue";
  subtitle? : string;
  className? : string;
  onClick? : () => void;
}


const StatCard = ({title,value,icon,color} : StatCardProps ) => {
  const Icon = icon;
  return (
   
     <div className="stat-card">
     <h2><span>{Icon && <Icon size = {28}/>}</span>{title}</h2>
      <p>{value}</p>
      
      <h4>{color}</h4>
     </div>
      
     
   
  )
}

export default StatCard;