import './CourseComponent.css'
import {FC} from "react";
import {CourseModel} from "./CourseModel.ts"

type PropsType = {
    course: CourseModel
}

export const CourseComponent: FC<PropsType> = ({course}) => {
    return (
        <li>{course.title} {course.monthDuration}</li>
    );
};

