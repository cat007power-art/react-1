import React from "react";
import type { CourseModel } from "../models/CourseModel";
import "./CourseComponent.css";

interface Props {
    course: CourseModel;
}

const CourseComponent: React.FC<Props> = ({ course }) => {
    return (
        <div className="course-card">
            <h2>{course.title}</h2>
            <p>Місяців: {course.monthDuration}</p>
            <p>Годин: {course.hourDuration}</p>
            <ul>
                {course.modules.map((m, i) => (
                    <li key={i}>{m}</li>
                ))}
            </ul>
        </div>
    );
};

export default CourseComponent;
