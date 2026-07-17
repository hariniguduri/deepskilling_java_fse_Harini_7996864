import React, { Component } from 'react';
import styles from './CohortDetails.module.css';

class CohortDetails extends Component {
    render() {
        const { cohort } = this.props;

        const titleStyle = {
            color: cohort.status === 'Ongoing' ? 'green' : 'blue'
        };

        return (
            <div className={styles.box}>
                <h3 style={titleStyle}>{cohort.id} -{cohort.name}</h3>
                <dl>
                    <dt>Started On</dt>
                    <dd>{cohort.startedOn}</dd>
                    <dt>Current Status</dt>
                    <dd>{cohort.status}</dd>
                    <dt>Coach</dt>
                    <dd>{cohort.coach}</dd>
                    <dt>Trainer</dt>
                    <dd>{cohort.trainer}</dd>
                </dl>
            </div>
        );
    }
}

export default CohortDetails;
