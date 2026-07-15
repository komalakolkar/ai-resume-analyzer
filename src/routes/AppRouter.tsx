import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { Dashboard , Login , NotFound, Settings, UploadResume , History} from "../pages";



const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={ <Login/> }/>
        <Route element={<MainLayout />}>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/upload" element={<UploadResume/>}/>
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings/>}/>
        </Route>

        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
  ) 
}

export default AppRouter;
