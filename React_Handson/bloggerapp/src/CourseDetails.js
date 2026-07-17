import React from 'react';

function CourseDetails(props) {

    // Conditional rendering using ternary operator
    const coursedet = props.courses.length > 0 ? (
        props.courses.map((course) =>
            <div key={course.id}>
                <h2>{course.cname}</h2>
                <p>{course.date}</p>
            </div>
        )
    ) : (
        <p>No courses available.</p>
    );

    return (
        <div>
            {coursedet}
        </div>
    );
}

export default CourseDetails;
