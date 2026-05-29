import React from "react";
import { coursesArray } from "../data/courses";
import CourseComponent from "./CourseComponent";

const CourseList: React.FC = () => {
    return (
        <div>
            {coursesArray.map((course, index) => (
                <CourseComponent key={index} course={course} />
            ))}
        </div>
    );
};

export default CourseList;
