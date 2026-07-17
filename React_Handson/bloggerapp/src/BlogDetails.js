import React from 'react';

function BlogDetails(props) {

    // Conditional rendering using && operator
    const content = props.blogs && props.blogs.map((blog) =>
        <div key={blog.id}>
            <h2>{blog.title}</h2>
            <h4>{blog.author}</h4>
            <p>{blog.content}</p>
        </div>
    );

    return (
        <div>
            {content}
        </div>
    );
}

export default BlogDetails;
