import {
  Award,
  FileText,
  Target,
  History
} from "lucide-react";

export interface DashboardStat {
  id : number;
  title : string;
  value : number|string;
  icon? : React.ElementType;
  color?:"green" | "red" | "orange" | "blue";
}


export const getDashboardStats = async (): Promise<DashboardStat[]> => {
  await new Promise((resolve) => setTimeout(resolve,2000));

  return [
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
}