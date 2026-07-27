import StatCard from "../components/dashboard/StatCard"

const stats = [
  {
    id :1,
    title : "ATS Score",
    value : "85%"
  },
  {
    id :2,
    title  :"Resume Uploads",
    value : "12"
  },
  {
    id :3,
    title: "Job Matches" ,
    value :"18"
  },
  {
    id :4,
    title : "Analysis History",
    value :"45" 
  }
]

const Dashboard = () => {
  return (
    <div>
      <h2>Welcome to the AI Resume Analyzer</h2>
      {
        stats.map((stat) => (
          <StatCard
            key = {stat.id}
            title = {stat.title}
            value = {stat.value}

          />
        ))
      }
    </div>
    

  )
}
 export default Dashboard;