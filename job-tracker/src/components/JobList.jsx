import React from 'react'
import JobItem from './jobItem'

const JobList = ({ jobs, onDeleteJob, handleEdit }) => {
    if (jobs.length === 0) {
        return (
            <div className="text-center text-gray-500 py-10">
                <p className="text-lg">No jobs added yet</p>
                <p className="text-sm">Start by adding your first job</p>
            </div>
        );
    }
    return (
        <div className="flex flex-col gap-4">
            {
                jobs.map((job) => {
                    return (
                        <JobItem
                            key={job.id}
                            job={job}
                            onDeleteJob={onDeleteJob}
                            handleEdit={handleEdit}
                        />
                    )
                })
            }

        </div>
    )
}

export default JobList