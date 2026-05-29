import React from "react";
import type { CourseModel } from "../models/CourseModel";
import "./CourseComponent.css";

interface Props {
    course: CourseModel;
}

const CourseComponent: React.FC<Props> = ({ course }) => {
    return (
        <div className="course-component">
            <h2>{course.title}</h2>
            <p>Тривалість: {course.monthDuration} місяців</p>
        </div>
    );
};

export default CourseComponent