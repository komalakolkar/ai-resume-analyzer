import StatCard from "../components/dashboard/StatCard";

import { useDashboard } from "../hooks/useDashboard";



const Dashboard = () => {
  const {data,isLoading,error} = useDashboard();
  if(isLoading){
    return <h2>Loading Dashboard</h2>
  }
  if(error)
  {
    return <h2>Something went wrong</h2>
  }
  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Welcome to the AI Resume Analyzer</h2>
      <div className="dashboard-grid">
      {
        data?.map((stat) => (
          <StatCard
            key = {stat.id}
            title = {stat.title}
            value = {stat.value}
            icon = {stat.icon}
            color = {stat.color}
          />
        ))
      }
      </div>
     
    </div>
    

  )
}
 export default Dashboard;