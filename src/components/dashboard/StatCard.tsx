interface StatCardProps{
  title : string,
  value  :string,
  icon? : React.ReactNode
}

const StatCard = ({title,value} : StatCardProps ) => {
  return (
    <div>
      <h2>{title}</h2>
      <p>{value}</p>
    </div>
  )
}

export default StatCard;