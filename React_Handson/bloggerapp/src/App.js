import React, { Component } from 'react';
import './App.css';
import { books, blogs, courses } from './data';

class App extends Component {

    render() {

        // Element variable - if/else conditional rendering
        const bookdet = (
            <ul>
                {books.map((book) =>
                    <div key={book.id}>
                        <h3>{book.bname}</h3>
                        <h4>{book.price}</h4>
                    </div>
                )}
            </ul>
        );

        // && operator conditional rendering
        const content = blogs && blogs.map((blog) =>
            <div key={blog.id}>
                <h2>{blog.title}</h2>
                <h4>{blog.author}</h4>
                <p>{blog.content}</p>
            </div>
        );

        // Ternary operator conditional rendering
        const coursedet = courses.length > 0 ? (
            courses.map((course) =>
                <div key={course.id}>
                    <h2>{course.cname}</h2>
                    <p>{course.date}</p>
                </div>
            )
        ) : (
            <p>No courses available.</p>
        );

        return (
            <div className="container">
                <div className="mystyle1">
                    <h1>Course Details</h1>
                    {coursedet}
                </div>
                <div className="st2">
                    <h1>Book Details</h1>
                    {bookdet}
                </div>
                <div className="v1">
                    <h1>Blog Details</h1>
                    {content}
                </div>
            </div>
        );
    }
}

export default App;
