import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './routes/PrivateRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard.tsx';
import AdminLayout from './layouts/AdminLayout';

// Import CRUD pages
import BoardsList from './pages/Boards/BoardsList';
import BoardForm from './pages/Boards/BoardForm';
import ClassesList from './pages/Classes/ClassesList';
import ClassForm from './pages/Classes/ClassForm';
import ExamsList from './pages/Exams/ExamsList.tsx';
import ExamForm from './pages/Exams/ExamForm.tsx';
import SubjectsList from './pages/Subjects/SubjectsList';
import SubjectForm from './pages/Subjects/SubjectForm';
import ChaptersList from './pages/Chapters/ChaptersList';
import ChapterForm from './pages/Chapters/ChapterForm';
import QuestionList from './pages/Questions/QuestionList';
import QuestionForm from './pages/Questions/QuestionForm';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<PrivateRoute />}>
        <Route path="/" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          
          <Route path="boards" element={<BoardsList />} />
          <Route path="boards/new" element={<BoardForm />} />
          <Route path="boards/edit/:id" element={<BoardForm />} />

          <Route path="classes" element={<ClassesList />} />
          <Route path="classes/new" element={<ClassForm />} />
          <Route path="classes/edit/:id" element={<ClassForm />} />

          <Route path="exams" element={<ExamsList />} />
          <Route path="exams/new" element={<ExamForm />} />
          <Route path="exams/edit/:id" element={<ExamForm />} />

          <Route path="subjects" element={<SubjectsList />} />
          <Route path="subjects/new" element={<SubjectForm />} />
          <Route path="subjects/edit/:id" element={<SubjectForm />} />

          <Route path="chapters" element={<ChaptersList />} />
          <Route path="chapters/new" element={<ChapterForm />} />
          <Route path="chapters/edit/:id" element={<ChapterForm />} />

          <Route path="questions" element={<QuestionList />} />
          <Route path="questions/new" element={<QuestionForm />} />
          <Route path="questions/edit/:id" element={<QuestionForm />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
