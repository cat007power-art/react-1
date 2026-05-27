
import './CoursesComponent.css';
import {coursesAndDurationArray} from "../../../arrays-2.ts";
import {CourseModel} from "../../Models/courseModel.ts";
import {CourseComponent} from from "../course-component/courseComponent.tsx";

export const CoursesComponent = () => {
    return (
        <div>
            {
                coursesAndDurationArray. map((course: CourseModel, index: number) => {
                    return <CourseComponent course={course}  key={index}/>;
                })
            }
        </div>
    );
};