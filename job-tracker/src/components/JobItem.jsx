import React from 'react'
import StatusBadge from './StatusBadge'
import { Button } from "@/components/ui/button"

const JobItem = ({ job, onDeleteJob, handleEdit }) => {
    return (

        <div className="bg-white p-4 rounded-xl shadow flex justify-between items-center hover:shadow-lg hover:scale-[1.01] transition duration-200">

            <div>
                <h3 className="text-lg font-semibold">{job.company}</h3>
                <p className="text-gray-600">{job.role}</p>

                <StatusBadge status={job.status} />
            </div>

            <div className="flex gap-2">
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