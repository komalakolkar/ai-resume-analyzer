import StatCard from "../components/dashboard/StatCard";
import {
  Award,
  FileText,
  Target,
  History
} from "lucide-react";


const stats = [
  {
    id :1,
    title : "ATS Score",
    value : "85%",
    icon : Award,
    color: "green"
  },
  {
    id :2,
    title  :"Resume Uploads",
    value : "12",
    icon : FileText,
    color: "blue"
  },
  {
    id :3,
    title: "Job Matches" ,
    value :"18",
    icon: Target,
    color: "orange"
  },
  {
    id :4,
    title : "Analysis History",
    value :"45",
    icon : History,
    color : "red" 
  }
]

const Dashboard = () => {
  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Welcome to the AI Resume Analyzer</h2>
      <div className="dashboard-grid">
      {
        stats.map((stat:any) => (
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