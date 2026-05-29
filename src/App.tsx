import React from "react";
import { coursesAndDurationArray } from "./data/courses";
import CourseComponent from "./Components/courseComponent";
import "./App.css";

const App: React.FC = () => {
    return (
        <div className="container">
            <h1>Список курсів</h1>
            {coursesAndDurationArray.map((course, index) => (
                <CourseComponent key={index} course={course} />
            ))}
        </div>
    );
};

export default App;