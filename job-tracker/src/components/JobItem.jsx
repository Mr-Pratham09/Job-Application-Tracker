import React from 'react'
import StatusBadge from './StatusBadge'
import { Button } from "@/components/ui/button"

const JobItem = ({ job, onDeleteJob, handleEdit }) => {
    return (

        <div className="bg-white p-5 rounded-2xl shadow-md flex justify-between items-center gap-4 hover:shadow-xl transition duration-200">

            <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold text-gray-800">{job.company}</h3>
                <p className="text-sm text-gray-500">{job.role}</p>
                <div className="mt-1">
                    <StatusBadge status={job.status} />
                </div>
            </div>

            <div className="flex gap-3">
                <Button variant="secondary" onClick={() => handleEdit(job)}>
                    Edit
                </Button>

                <Button variant="destructive" onClick={() => onDeleteJob(job.id)}>
                    Delete
                </Button>
            </div>

        </div>
    )
}

export default JobItem