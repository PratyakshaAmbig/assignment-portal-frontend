import React from 'react'
import Login from './pages/Login'
import AssignmentForm from './components/AssignmentForm'
import { useSelector } from 'react-redux'
import TeacherDashboard from './pages/TeacherDashboard'
import StudentDashboard from './pages/StudentDashboard'

const App = () => {
  const {role} = useSelector((state)=>state.auth);
 if (!role) return <Login />;
  return role === "teacher" ? <TeacherDashboard /> : <StudentDashboard />;
}

export default App