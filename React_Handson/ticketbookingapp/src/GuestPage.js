import React, { Component } from 'react';

class GuestPage extends Component {
    render() {
        return (
            <div>
                <h2>Welcome, Guest!</h2>
                <p>You are browsing as a guest. Please login to book tickets.</p>
                <h3>Available Flights</h3>
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Flight No</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Date</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>AI-101</td>
                            <td>Chennai</td>
                            <td>Mumbai</td>
                            <td>20-Jul-2025</td>
                            <td>Rs. 3500</td>
                        </tr>
                        <tr>
                            <td>AI-202</td>
                            <td>Delhi</td>
                            <td>Bangalore</td>
                            <td>21-Jul-2025</td>
                            <td>Rs. 4200</td>
                        </tr>
                        <tr>
                            <td>AI-303</td>
                            <td>Kolkata</td>
                            <td>Hyderabad</td>
                            <td>22-Jul-2025</td>
                            <td>Rs. 3800</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        );
    }
}

export default GuestPage;
