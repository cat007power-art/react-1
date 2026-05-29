import React from "react";
import CourseList from "./components/CourseList";
import "./App.css";

const App: React.FC = () => {
    return (
        <div className="container">
            <h1>Список курсів</h1>
            <CourseList />
        </div>
    );
};

export default App;
